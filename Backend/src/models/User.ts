import { pool } from '../database';
import { QueryResult } from 'pg';

// ========================================
// 🔹 INTERFACES Y TIPOS
// ========================================

export interface Usuario {
  usuarioid: number;
  personaid: number;
  tipousuarioid: number;
  email: string;
  password: string;
  fecharegistro: Date;
}

export interface UsuarioCompleto extends Usuario {
  // Datos de persona
  nombres: string;
  apellidos: string;
  fechanacimiento: Date;
  tiposangre?: number;
  eps?: number;
  generoid: number;
  tipodocumentoid: number;
  numerodocumento: string;
  ciudadid: number;
  empresaid?: number;
  telefono?: string;
  direccion?: string;
  // Tipo de usuario
  nombretipo: string;
}

export interface UsuarioSinPassword extends Omit<Usuario, 'password'> {
  nombres?: string;
  apellidos?: string;
  nombretipo?: string;
}

export interface CreateUsuarioData {
  personaid: number;
  tipousuarioid: number;
  email: string;
  password: string;
}

export interface UpdateUsuarioData {
  email?: string;
  password?: string;
  tipousuarioid?: number;
}

// ========================================
// 🔹 MODELO DE USUARIO
// ========================================

export class UserModel {
  /**
   * Obtener todos los usuarios con información completa
   * @returns Array de usuarios sin contraseña
   */
  static async findAll(): Promise<UsuarioCompleto[]> {
    const query = `
      SELECT 
        u.usuarioid,
        u.personaid,
        u.tipousuarioid,
        u.email,
        u.fecharegistro,
        p.nombres,
        p.apellidos,
        p.fechanacimiento,
        p.tiposangre,
        p.eps,
        p.generoid,
        p.tipodocumentoid,
        p.numerodocumento,
        p.ciudadid,
        p.empresaid,
        p.telefono,
        p.direccion,
        t.nombretipo
      FROM usuario u
      INNER JOIN persona p ON u.personaid = p.personaid
      INNER JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      ORDER BY u.fecharegistro DESC
    `;
    
    const result: QueryResult<UsuarioCompleto> = await pool.query(query);
    return result.rows;
  }

  /**
   * Obtener usuario por ID con información completa
   * @param usuarioid - ID del usuario
   * @returns Usuario completo o null
   */
  static async findById(usuarioid: number): Promise<UsuarioCompleto | null> {
    const query = `
      SELECT 
        u.usuarioid,
        u.personaid,
        u.tipousuarioid,
        u.email,
        u.fecharegistro,
        p.nombres,
        p.apellidos,
        p.fechanacimiento,
        p.tiposangre,
        p.eps,
        p.generoid,
        p.tipodocumentoid,
        p.numerodocumento,
        p.ciudadid,
        p.empresaid,
        p.telefono,
        p.direccion,
        t.nombretipo
      FROM usuario u
      INNER JOIN persona p ON u.personaid = p.personaid
      INNER JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      WHERE u.usuarioid = $1
    `;
    
    const result: QueryResult<UsuarioCompleto> = await pool.query(query, [usuarioid]);
    return result.rows[0] || null;
  }

  /**
   * Buscar usuario por email (para autenticación)
   * @param email - Email del usuario
   * @returns Usuario con contraseña o null
   */
  static async findByEmail(email: string): Promise<Usuario | null> {
    const query = `
      SELECT 
        usuarioid,
        personaid,
        tipousuarioid,
        email,
        password,
        fecharegistro
      FROM usuario
      WHERE email = $1
    `;
    
    const result: QueryResult<Usuario> = await pool.query(query, [email]);
    return result.rows[0] || null;
  }

  /**
   * Crear nuevo usuario
   * @param data - Datos del usuario
   * @returns Usuario creado sin contraseña
   */
  static async create(data: CreateUsuarioData): Promise<UsuarioSinPassword> {
    const { personaid, tipousuarioid, email, password } = data;
    
    const query = `
      INSERT INTO usuario (personaid, tipousuarioid, email, password, fecharegistro)
      VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
      RETURNING usuarioid, personaid, tipousuarioid, email, fecharegistro
    `;
    
    const result: QueryResult<UsuarioSinPassword> = await pool.query(query, [
      personaid,
      tipousuarioid,
      email,
      password
    ]);
    
    return result.rows[0];
  }

  /**
   * Actualizar usuario
   * @param usuarioid - ID del usuario
   * @param data - Datos a actualizar
   * @returns Usuario actualizado sin contraseña
   */
  static async update(usuarioid: number, data: UpdateUsuarioData): Promise<UsuarioSinPassword | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCounter = 1;

    if (data.email !== undefined) {
      fields.push(`email = $${paramCounter}`);
      values.push(data.email);
      paramCounter++;
    }

    if (data.password !== undefined) {
      fields.push(`password = $${paramCounter}`);
      values.push(data.password);
      paramCounter++;
    }

    if (data.tipousuarioid !== undefined) {
      fields.push(`tipousuarioid = $${paramCounter}`);
      values.push(data.tipousuarioid);
      paramCounter++;
    }

    if (fields.length === 0) {
      throw new Error('No hay campos para actualizar');
    }

    values.push(usuarioid);

    const query = `
      UPDATE usuario
      SET ${fields.join(', ')}
      WHERE usuarioid = $${paramCounter}
      RETURNING usuarioid, personaid, tipousuarioid, email, fecharegistro
    `;

    const result: QueryResult<UsuarioSinPassword> = await pool.query(query, values);
    return result.rows[0] || null;
  }

  /**
   * Eliminar usuario (soft delete recomendado en producción)
   * @param usuarioid - ID del usuario
   * @returns true si se eliminó correctamente
   */
  static async delete(usuarioid: number): Promise<boolean> {
    const query = `
      DELETE FROM usuario
      WHERE usuarioid = $1
      RETURNING usuarioid
    `;
    
    const result: QueryResult = await pool.query(query, [usuarioid]);
    return result.rowCount !== null && result.rowCount > 0;
  }

  /**
   * Verificar si un email ya está registrado
   * @param email - Email a verificar
   * @param excludeUsuarioId - ID de usuario a excluir (para actualizaciones)
   * @returns true si el email existe
   */
  static async emailExists(email: string, excludeUsuarioId?: number): Promise<boolean> {
    let query = 'SELECT usuarioid FROM usuario WHERE email = $1';
    const params: any[] = [email];

    if (excludeUsuarioId) {
      query += ' AND usuarioid != $2';
      params.push(excludeUsuarioId);
    }

    const result: QueryResult = await pool.query(query, params);
    return result.rows.length > 0;
  }

  /**
   * Obtener usuarios por tipo
   * @param tipousuarioid - ID del tipo de usuario
   * @returns Array de usuarios del tipo especificado
   */
  static async findByTipo(tipousuarioid: number): Promise<UsuarioCompleto[]> {
    const query = `
      SELECT 
        u.usuarioid,
        u.personaid,
        u.tipousuarioid,
        u.email,
        u.fecharegistro,
        p.nombres,
        p.apellidos,
        p.fechanacimiento,
        p.tiposangre,
        p.eps,
        p.generoid,
        p.tipodocumentoid,
        p.numerodocumento,
        p.ciudadid,
        p.empresaid,
        p.telefono,
        p.direccion,
        t.nombretipo
      FROM usuario u
      INNER JOIN persona p ON u.personaid = p.personaid
      INNER JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      WHERE u.tipousuarioid = $1
      ORDER BY u.fecharegistro DESC
    `;
    
    const result: QueryResult<UsuarioCompleto> = await pool.query(query, [tipousuarioid]);
    return result.rows;
  }

  /**
   * Contar total de usuarios
   * @returns Total de usuarios
   */
  static async count(): Promise<number> {
    const query = 'SELECT COUNT(*) as total FROM usuario';
    const result: QueryResult<{ total: string }> = await pool.query(query);
    return parseInt(result.rows[0].total, 10);
  }

  /**
   * Obtener usuarios con paginación
   * @param limit - Cantidad de registros
   * @param offset - Registro inicial
   * @returns Array de usuarios
   */
  static async findPaginated(limit: number, offset: number): Promise<UsuarioCompleto[]> {
    const query = `
      SELECT 
        u.usuarioid,
        u.personaid,
        u.tipousuarioid,
        u.email,
        u.fecharegistro,
        p.nombres,
        p.apellidos,
        p.fechanacimiento,
        p.tiposangre,
        p.eps,
        p.generoid,
        p.tipodocumentoid,
        p.numerodocumento,
        p.ciudadid,
        p.empresaid,
        p.telefono,
        p.direccion,
        t.nombretipo
      FROM usuario u
      INNER JOIN persona p ON u.personaid = p.personaid
      INNER JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      ORDER BY u.fecharegistro DESC
      LIMIT $1 OFFSET $2
    `;
    
    const result: QueryResult<UsuarioCompleto> = await pool.query(query, [limit, offset]);
    return result.rows;
  }
}

export default UserModel;
