import { QueryResult } from 'pg';
import { query } from '../database';

export interface Multimedia {
  id: number;
  userId?: number | null;
  title: string;
  description?: string | null;
  fileType: string;
  fileUrl: string;
  uploadDate: Date;
  featured?: boolean; // destacada (true/false)
}

// Convertir fila SQL → objeto TS
function rowToMultimedia(row: any): Multimedia {
  return {
    id: row.multimediaid,
    userId: row.usuarioid,
    title: row.titulo,
    description: row.descripcion,
    fileType: row.tipoarchivo,
    fileUrl: row.urlarchivo,
    uploadDate: new Date(row.fechasubida),
    featured: row.destacada
  };
}

// Obtener todos
export const getMultimedia = async (): Promise<Multimedia[]> => {
  const res = await query(`
    SELECT * FROM multimedia ORDER BY fechasubida DESC
  `);
  return res.rows.map(rowToMultimedia);
};

// Obtener por ID
export const getMultimediaById = async (id: number) => {
  const res = await query(`
    SELECT * FROM multimedia WHERE multimediaid = $1
  `, [id]);

  if (res.rowCount === 0) return undefined;
  return rowToMultimedia(res.rows[0]);
};

// Obtener por usuario
export const getMultimediaByUser = async (userId: number) => {
  const res = await query(`
    SELECT * FROM multimedia WHERE usuarioid = $1 ORDER BY fechasubida DESC
  `, [userId]);
  return res.rows.map(rowToMultimedia);
};

// Obtener por tipo
export const getMultimediaByType = async (fileType: string) => {
  const res = await query(`
    SELECT * FROM multimedia WHERE tipoarchivo = $1 ORDER BY fechasubida DESC
  `, [fileType]);
  return res.rows.map(rowToMultimedia);
};

// Obtener destacada
export const getMultimediaDestacada = async (fileType: string) => {
  const res = await query(`
    SELECT * FROM multimedia
    WHERE destacada = true AND tipoarchivo = $1
    ORDER BY fechasubida DESC
  `, [fileType]);
  return res.rows.map(rowToMultimedia);
};

// Crear registro
export const createMultimedia = async (
  data: Omit<Multimedia, 'id' | 'uploadDate'>
): Promise<Multimedia> => {

  const sql = `
    INSERT INTO multimedia (usuarioid, titulo, descripcion, tipoarchivo, urlarchivo, destacada)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `;

  const params = [
    data.userId || null,
    data.title,
    data.description || null,
    data.fileType,
    data.fileUrl,
    data.featured || false
  ];

  const res = await query(sql, params);
  return rowToMultimedia(res.rows[0]);
};

// Actualizar
export const updateMultimedia = async (
  id: number,
  updates: Partial<Omit<Multimedia, 'id' | 'uploadDate'>>
) => {
  const fields = [];
  const params: any[] = [];
  let i = 1;

  if (updates.userId !== undefined) {
    fields.push(`usuarioid = $${i++}`);
    params.push(updates.userId);
  }
  if (updates.title !== undefined) {
    fields.push(`titulo = $${i++}`);
    params.push(updates.title);
  }
  if (updates.description !== undefined) {
    fields.push(`descripcion = $${i++}`);
    params.push(updates.description);
  }
  if (updates.fileType !== undefined) {
    fields.push(`tipoarchivo = $${i++}`);
    params.push(updates.fileType);
  }
  if (updates.fileUrl !== undefined) {
    fields.push(`urlarchivo = $${i++}`);
    params.push(updates.fileUrl);
  }
  if (updates.featured !== undefined) {
    fields.push(`destacada = $${i++}`);
    params.push(updates.featured);
  }

  if (fields.length === 0) {
    return getMultimediaById(id);
  }

  params.push(id);

  const sql = `
    UPDATE multimedia
    SET ${fields.join(', ')}
    WHERE multimediaid = $${i}
    RETURNING *
  `;

  const res = await query(sql, params);
  if (res.rowCount === 0) return null;

  return rowToMultimedia(res.rows[0]);
};

// Eliminar
export const deleteMultimedia = async (id: number): Promise<boolean> => {
  const res = await query(`
    DELETE FROM multimedia WHERE multimediaid = $1
  `, [id]);
  return res.rowCount > 0;
};

export default {
  getMultimedia,
  getMultimediaById,
  getMultimediaByUser,
  getMultimediaByType,
  getMultimediaDestacada,
  createMultimedia,
  updateMultimedia,
  deleteMultimedia
};
