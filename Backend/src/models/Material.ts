import { pool } from '../database';

// ====== OBTENER TODOS LOS MATERIALES ======
export const getMaterials = async () => {
  const result = await pool.query('SELECT * FROM material_educativo ORDER BY materialid ASC');
  return result.rows;
};

// ====== OBTENER MATERIAL POR ID ======
export const getMaterialById = async (id: number) => {
  const result = await pool.query('SELECT * FROM material_educativo WHERE materialid = $1', [id]);
  return result.rows[0];
};

export const getMaterialDestacado = async () => {
  const result = await pool.query(
    `SELECT * FROM material_educativo WHERE destacada = true ORDER BY materialid ASC`
  );
  return result.rows;
}

// ====== CREAR NUEVO MATERIAL ======
export const createMaterial = async (data: any) => {
  const { usuarioid, titulo, descripcion, tipo, urlarchivo } = data;

  const result = await pool.query(
    `INSERT INTO material_educativo (usuarioid, titulo, descripcion, tipo, urlarchivo)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [usuarioid || null, titulo, descripcion || null, tipo || null, urlarchivo || null]
  );

  return result.rows[0];
};

// ====== ACTUALIZAR MATERIAL ======
export const updateMaterial = async (id: number, data: any) => {
  const { usuarioid, titulo, descripcion, tipo, urlarchivo } = data;

  const result = await pool.query(
    `UPDATE material_educativo
     SET usuarioid = COALESCE($1, usuarioid),
         titulo = COALESCE($2, titulo),
         descripcion = COALESCE($3, descripcion),
         tipo = COALESCE($4, tipo),
         urlarchivo = COALESCE($5, urlarchivo)
     WHERE materialid = $6
     RETURNING *`,
    [usuarioid, titulo, descripcion, tipo, urlarchivo, id]
  );

  return result.rows[0];
};

// ====== ELIMINAR MATERIAL ======
export const deleteMaterial = async (id: number) => {
  const result = await pool.query('DELETE FROM material_educativo WHERE materialid = $1 RETURNING *', [id]);
  return result.rowCount > 0;
};

// ====== OBTENER MATERIALES POR TIPO (opcional) ======
export const getMaterialsByType = async (tipo: string) => {
  const result = await pool.query('SELECT * FROM material_educativo WHERE tipo = $1', [tipo]);
  return result.rows;
};
