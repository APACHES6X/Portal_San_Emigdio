import { QueryResult } from 'pg';
import { pool } from '../database';

// ====== INTERFAZ ======
export interface Noticia {
  noticiaid: number;
  titulo: string;
  descripcion: string;
  fechapublicacion?: Date | null;
  usuarioid?: number | null;
  estado: boolean;
  destacada: boolean;
}

// ====== OBTENER TODAS ======
export const getNoticias = async (): Promise<Noticia[]> => {
  const res: QueryResult = await pool.query(
    'SELECT * FROM noticia WHERE estado = true ORDER BY fechapublicacion DESC'
  );
  return res.rows;
};

// ====== OBTENER POR ID ======
export const getNoticiaById = async (id: number): Promise<Noticia | null> => {
  const res: QueryResult = await pool.query(
    'SELECT * FROM noticia WHERE noticiaid = $1 AND estado = true',
    [id]
  );
  return res.rowCount > 0 ? res.rows[0] : null;
};

export const getNoticiaDestacada = async () => {
  const result = await pool.query(
    `SELECT * FROM noticia WHERE estado = true AND destacada = true ORDER BY fechapublicacion DESC LIMIT 1`
  );
  return result.rows[0];
}

// ====== CREAR ======
export const createNoticia = async (data: Omit<Noticia, 'noticiaid'>): Promise<Noticia> => {
  const { titulo, descripcion, fechapublicacion, usuarioid } = data;
  const res: QueryResult = await pool.query(
    `INSERT INTO noticia (titulo, descripcion, fechapublicacion, usuarioid)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [titulo, descripcion, fechapublicacion || new Date(), usuarioid || null]
  );
  return res.rows[0];
};

// ====== ACTUALIZAR ======
export const updateNoticia = async (id: number, data: Partial<Noticia>): Promise<Noticia | null> => {
  const fields: string[] = [];
  const values: any[] = [];
  let index = 1;

  if (data.titulo !== undefined) {
    fields.push(`titulo = $${index++}`);
    values.push(data.titulo);
  }
  if (data.descripcion !== undefined) {
    fields.push(`descripcion = $${index++}`);
    values.push(data.descripcion);
  }
  if (data.fechapublicacion !== undefined) {
    fields.push(`fechapublicacion = $${index++}`);
    values.push(data.fechapublicacion);
  }
  if (data.usuarioid !== undefined) {
    fields.push(`usuarioid = $${index++}`);
    values.push(data.usuarioid);
  }
  if (data.estado !== undefined) {
    fields.push(`estado = $${index++}`);
    values.push(data.estado);
  }

  if (fields.length === 0) return getNoticiaById(id);

  const sql = `UPDATE noticia SET ${fields.join(', ')} WHERE noticiaid = $${index} RETURNING *`;
  values.push(id);
  const res: QueryResult = await pool.query(sql, values);
  return res.rowCount > 0 ? res.rows[0] : null;
};

// ====== ELIMINAR (DESACTIVAR) ======
export const deleteNoticia = async (id: number): Promise<boolean> => {
  const res: QueryResult = await pool.query(
    'UPDATE noticia SET estado = false WHERE noticiaid = $1',
    [id]
  );
  return res.rowCount > 0;
};

// ====== EXPORTAR ======
export default {
  getNoticias,
  getNoticiaById,
  createNoticia,
  updateNoticia,
  deleteNoticia,
};
