// 📄 models/Activity.ts
import { pool } from '../database';

// Obtener todas las actividades
export const getActivities = async () => {
  const result = await pool.query('SELECT * FROM actividad ORDER BY actividadid ASC');
  return result.rows;
};

// Obtener una actividad por ID
export const getActivityById = async (id: number) => {
  const result = await pool.query('SELECT * FROM actividad WHERE actividadid = $1', [id]);
  return result.rows[0];
};

export const getActividadDestacada = async () => {
  const result = await pool.query(
    `SELECT * FROM actividad WHERE destacada = true ORDER BY actividadid ASC`
  );
  return result.rows;
};

// Crear una nueva actividad
export const createActivity = async (data: any) => {
  const { nombre, descripcion, fecha, hora, cupomaximo, estado } = data;

  const result = await pool.query(
    `INSERT INTO actividad 
      (nombre, descripcion, fecha, hora, cupomaximo, estado)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [nombre, descripcion, fecha, hora, cupomaximo, estado || 'Pendiente']
  );

  return result.rows[0];
};

// Actualizar actividad por ID
export const updateActivity = async (id: number, data: any) => {
  const { nombre, descripcion, fecha, hora, cupomaximo, estado } = data;
  const result = await pool.query(
    `UPDATE actividad
     SET nombre = $1,
         descripcion = $2,
         fecha = $3,
         hora = $4,
         cupomaximo = $5,
         estado = $6
     WHERE actividadid = $7
     RETURNING *`,
    [nombre, descripcion, fecha, hora, cupomaximo, estado, id]
  );
  return result.rows[0];
};


// Eliminar actividad por ID
export const deleteActivity = async (id: number) => {
  const result = await pool.query('DELETE FROM actividad WHERE actividadid = $1', [id]);
  return result.rowCount > 0;
};


// Placeholder (tu tabla no tiene autor, pero si en el futuro lo agregas)
export const getArticlesByAuthor = async (_author: string) => {
  return [];
};
