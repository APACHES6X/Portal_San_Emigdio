import { Request, Response } from 'express';
import { pool } from '../database';
import { QueryResult } from 'pg';

export class ReferenceDataController {
    // Obtener todos los conjuntos de datos de referencia en una sola llamada
    public async getAll(req: Request, res: Response): Promise<Response> {
        try {
            const [paisesRes, departamentosRes, epsRes, tiposSangreRes, generosRes, tiposDocumentoRes] = await Promise.all([
                // ✅ Solo campos que existen en la base de datos (con alias que el frontend espera)
                pool.query('SELECT paisid AS id, nombrepais AS nombre, prefijo_telefono AS codigo_telefono FROM pais ORDER BY nombrepais').catch(() => ({ rows: [] })),
                pool.query('SELECT departamentoid AS id, nombre, paisid FROM departamento ORDER BY nombre').catch(() => ({ rows: [] })),
                pool.query('SELECT epsid AS id, nombreeps AS nombre, estado FROM eps ORDER BY nombreeps').catch(() => ({ rows: [] })),
                // Tabla tipos_sangre: id, tipo (SIN ALIAS - enviamos como viene de la BD)
                pool.query('SELECT id, tipo FROM tipos_sangre ORDER BY tipo').catch(() => ({ rows: [] })),
                pool.query('SELECT generoid AS id, nombregenero AS nombre FROM genero ORDER BY nombregenero').catch(() => ({ rows: [] })),
                // Tabla tipos_documento con columnas correctas (id, nombre, codigo)
                pool.query('SELECT id, nombre, codigo FROM tipos_documento ORDER BY nombre').catch(() => ({ rows: [] }))
            ]);

            // intentamos cargar ciudades por departamento: si no hay departamentos, devolvemos objeto vacío
            const departamentosRows = departamentosRes.rows || [];
            const ciudadesPorDepartamento: Record<number, any[]> = {};

            await Promise.all(departamentosRows.map(async (d: any) => {
                const resp = await pool.query('SELECT ciudadid AS id, nombreciudad AS nombre, departamentoid FROM ciudad WHERE departamentoid = $1 ORDER BY nombreciudad', [d.id]).catch(() => ({ rows: [] }));
                ciudadesPorDepartamento[d.id] = resp.rows || [];
            }));

            const paises = paisesRes.rows || [];
            const departamentos = departamentosRows;
            const eps = epsRes.rows || [];
            const tiposSangre = tiposSangreRes.rows || [];
            const generos = generosRes.rows || [];
            const tiposDocumento = tiposDocumentoRes.rows || [];

            // Devolver los datos tal como vienen desde la base de datos (posiblemente vacíos)
            return res.status(200).json({
                paises,
                departamentos,
                ciudadesPorDepartamento,
                eps,
                tiposSangre,
                generos,
                tiposDocumento
            });
        } catch (error) {
            // Si ocurre un error al consultar la BD, lo registramos y devolvemos 500.
            console.error('Error al obtener datos de referencia (getAll):', error);
            return res.status(500).json({ message: 'Error interno del servidor' });
        }
    }
    // Obtener todos los países
    public async getPaises(req: Request, res: Response): Promise<Response> {
        try {
            // Solo campos que existen: paisid, nombrepais, prefijo_telefono
            // Alias: codigo_telefono es lo que espera el frontend
            const response: QueryResult = await pool.query('SELECT paisid AS id, nombrepais AS nombre, prefijo_telefono AS codigo_telefono FROM pais ORDER BY nombrepais');
            return res.status(200).json(response.rows);
        } catch (error) {
            console.error('Error al obtener países:', error);
            return res.status(500).json({ message: 'Error interno del servidor' });
        }
    }

    // Obtener todos los departamentos
    public async getDepartamentos(req: Request, res: Response): Promise<Response> {
        try {
            // Solo campos que existen: departamentoid, nombre, paisid
            const response: QueryResult = await pool.query('SELECT departamentoid AS id, nombre, paisid FROM departamento ORDER BY nombre');
            return res.status(200).json(response.rows);
        } catch (error) {
            console.error('Error al obtener departamentos:', error);
            return res.status(500).json({ message: 'Error interno del servidor' });
        }
    }

    // Obtener ciudades por departamento
    public async getCiudadesPorDepartamento(req: Request, res: Response): Promise<Response> {
        const departamentoId = parseInt(req.params.departamentoId);
        try {
            // Solo campos que existen: ciudadid, nombreciudad, departamentoid
            const response: QueryResult = await pool.query(
                'SELECT ciudadid AS id, nombreciudad AS nombre, departamentoid FROM ciudad WHERE departamentoid = $1 ORDER BY nombreciudad',
                [departamentoId]
            );
            return res.status(200).json(response.rows);
        } catch (error) {
            console.error('Error al obtener ciudades:', error);
            return res.status(500).json({ message: 'Error interno del servidor' });
        }
    }

    // Obtener todas las EPS activas
    public async getEPS(req: Request, res: Response): Promise<Response> {
        try {
            // Solo campos que existen: epsid, nombreeps, estado
            const response: QueryResult = await pool.query(
                'SELECT epsid AS id, nombreeps AS nombre, estado FROM eps ORDER BY nombreeps'
            );
            return res.status(200).json(response.rows);
        } catch (error) {
            console.error('Error al obtener EPS:', error);
            return res.status(500).json({ message: 'Error interno del servidor' });
        }
    }

    // Crear una nueva EPS (si no existe). Devuelve la EPS creada o existente.
    public async createEPS(req: Request, res: Response): Promise<Response> {
        const { nombre } = req.body;

        if (!nombre || String(nombre).trim() === '') {
            return res.status(400).json({ message: 'Nombre de EPS requerido' });
        }

        const nombreTrim = String(nombre).trim();

        try {
            // Buscar existente (case-insensitive)
            const existing = await pool.query(
                "SELECT epsid AS id, nombreeps AS nombre, true AS estado FROM eps WHERE LOWER(nombreeps) = LOWER($1) LIMIT 1",
                [nombreTrim]
            );

            if (existing.rows && existing.rows.length > 0) {
                return res.status(200).json(existing.rows[0]);
            }

            // Insertar nueva EPS
            const insert = await pool.query(
                'INSERT INTO eps (nombreeps) VALUES ($1) RETURNING epsid AS id, nombreeps AS nombre',
                [nombreTrim]
            );

            const row = insert.rows[0];
            // Normalizar forma de respuesta
            const result = { id: row.id, nombre: row.nombre, estado: true };

            return res.status(201).json(result);
        } catch (error) {
            console.error('Error al crear EPS:', error);
            return res.status(500).json({ message: 'Error interno del servidor' });
        }
    }

    // Obtener todos los tipos de sangre
    public async getTiposSangre(req: Request, res: Response): Promise<Response> {
        try {
            // Enviamos 'tipo' tal como está en la base de datos
            const response: QueryResult = await pool.query('SELECT id, tipo FROM tipos_sangre ORDER BY tipo').catch(() => ({ rows: [] }));
            return res.status(200).json(response.rows);
        } catch (error) {
            console.error('Error al obtener tipos de sangre:', error);
            return res.status(500).json({ message: 'Error interno del servidor' });
        }
    }

    // Obtener todos los géneros
    public async getGeneros(req: Request, res: Response): Promise<Response> {
        try {
            const response: QueryResult = await pool.query('SELECT generoid AS id, nombregenero AS nombre FROM genero ORDER BY nombregenero');
            return res.status(200).json(response.rows);
        } catch (error) {
            console.error('Error al obtener géneros:', error);
            return res.status(500).json({ message: 'Error interno del servidor' });
        }
    }

    // Obtener todos los tipos de documento
    public async getTiposDocumento(req: Request, res: Response): Promise<Response> {
        try {
            // tipos_documento may not exist; try to select and fall back to empty
            const response: QueryResult = await pool.query('SELECT id, nombre, codigo FROM tipos_documento ORDER BY nombre').catch(() => ({ rows: [] }));
            return res.status(200).json(response.rows);
        } catch (error) {
            console.error('Error al obtener tipos de documento:', error);
            return res.status(500).json({ message: 'Error interno del servidor' });
        }
    }
}