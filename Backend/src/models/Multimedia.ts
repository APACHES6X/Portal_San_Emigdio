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
}

// No necesitamos ensureTable porque la tabla ya existe en la BD

function rowToMultimedia(row: any): Multimedia {
  return {
    id: row.multimediaid,
    userId: row.usuarioid,
    title: row.titulo,
    description: row.descripcion,
    fileType: row.tipoarchivo,
    fileUrl: row.urlarchivo,
    uploadDate: new Date(row.fechasubida)
  };
}

export const getMultimedia = async (): Promise<Multimedia[]> => {
  const res: QueryResult = await query(
    'SELECT * FROM multimedia ORDER BY fechasubida DESC'
  );
  return res.rows.map(rowToMultimedia);
};

export const getMultimediaById = async (id: number): Promise<Multimedia | undefined> => {
  const res: QueryResult = await query(
    'SELECT * FROM multimedia WHERE multimediaid = $1',
    [id]
  );
  if (res.rowCount === 0) return undefined;
  return rowToMultimedia(res.rows[0]);
};

export const getMultimediaByUser = async (userId: number): Promise<Multimedia[]> => {
  const res: QueryResult = await query(
    'SELECT * FROM multimedia WHERE usuarioid = $1 ORDER BY fechasubida DESC',
    [userId]
  );
  return res.rows.map(rowToMultimedia);
};

export const getMultimediaByType = async (fileType: string): Promise<Multimedia[]> => {
  const res: QueryResult = await query(
    'SELECT * FROM multimedia WHERE tipoarchivo = $1 ORDER BY fechasubida DESC',
    [fileType]
  );
  return res.rows.map(rowToMultimedia);
};

export const createMultimedia = async (data: Omit<Multimedia, 'id' | 'uploadDate'>): Promise<Multimedia> => {
  const sql = `
    INSERT INTO multimedia (usuarioid, titulo, descripcion, tipoarchivo, urlarchivo)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;
  const params = [
    data.userId || null,
    data.title,
    data.description || null,
    data.fileType,
    data.fileUrl
  ];
  const res: QueryResult = await query(sql, params);
  return rowToMultimedia(res.rows[0]);
};

export const updateMultimedia = async (
  id: number,
  updates: Partial<Omit<Multimedia, 'id' | 'uploadDate'>>
): Promise<Multimedia | null> => {
  const fields: string[] = [];
  const params: any[] = [];
  let paramIndex = 1;

  if (updates.userId !== undefined) {
    fields.push(`usuarioid = $${paramIndex++}`);
    params.push(updates.userId);
  }
  if (updates.title !== undefined) {
    fields.push(`titulo = $${paramIndex++}`);
    params.push(updates.title);
  }
  if (updates.description !== undefined) {
    fields.push(`descripcion = $${paramIndex++}`);
    params.push(updates.description);
  }
  if (updates.fileType !== undefined) {
    fields.push(`tipoarchivo = $${paramIndex++}`);
    params.push(updates.fileType);
  }
  if (updates.fileUrl !== undefined) {
    fields.push(`urlarchivo = $${paramIndex++}`);
    params.push(updates.fileUrl);
  }

  if (fields.length === 0) {
    return getMultimediaById(id);
  }

  params.push(id);
  const sql = `
    UPDATE multimedia
    SET ${fields.join(', ')}
    WHERE multimediaid = $${paramIndex}
    RETURNING *
  `;

  const res: QueryResult = await query(sql, params);
  if (res.rowCount === 0) return null;
  return rowToMultimedia(res.rows[0]);
};

export const deleteMultimedia = async (id: number): Promise<boolean> => {
  const res: QueryResult = await query(
    'DELETE FROM multimedia WHERE multimediaid = $1',
    [id]
  );
  return res.rowCount > 0;
};

export default {
  getMultimedia,
  getMultimediaById,
  getMultimediaByUser,
  getMultimediaByType,
  createMultimedia,
  updateMultimedia,
  deleteMultimedia
};