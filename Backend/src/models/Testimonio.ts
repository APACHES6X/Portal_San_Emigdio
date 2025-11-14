// 📄 models/Testimonio.ts
import { pool } from '../database';

// Obtener todos los testimonios APROBADOS (para mostrar en la página)
export const getPublicTestimonios = async () => {
  const result = await pool.query(
    `SELECT * FROM testimonios 
     WHERE aprobado = TRUE 
     ORDER BY fecha DESC`
  );
  return result.rows;
};

// Obtener todos los testimonios (ADMIN: incluye no aprobados)
export const getAllTestimonios = async () => {
  const result = await pool.query(
    `SELECT * FROM testimonios 
     ORDER BY fecha DESC`
  );
  return result.rows;
};

// Crear un nuevo testimonio
export const createTestimonio = async (data: any) => {
  const { nombre, correo, mensaje } = data;

  const result = await pool.query(
    `INSERT INTO testimonios 
      (nombre, correo, mensaje)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [nombre, correo || null, mensaje]
  );

  return result.rows[0];
};

// Aprobar un testimonio
export const approveTestimonio = async (id: number) => {
  const result = await pool.query(
    `UPDATE testimonios
     SET aprobado = TRUE
     WHERE id = $1
     RETURNING *`,
    [id]
  );

  return result.rows[0];
};

// Eliminar testimonio
export const deleteTestimonio = async (id: number) => {
  const result = await pool.query(
    `DELETE FROM testimonios 
     WHERE id = $1`,
    [id]
  );

  return result.rowCount > 0;
};
