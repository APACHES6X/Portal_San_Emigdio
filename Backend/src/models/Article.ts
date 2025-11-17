// 📄 models/Article.ts
import { pool } from '../database'; // o '../database.js' según el nombre real de tu conexión

// Obtener todos los artículos científicos
export const getArticles = async () => {
  const result = await pool.query('SELECT * FROM articulo_cientifico ORDER BY articuloid ASC');
  return result.rows;
};

// Obtener un artículo por ID
export const getArticleById = async (id: number) => {
  const result = await pool.query('SELECT * FROM articulo_cientifico WHERE articuloid = $1', [id]);
  return result.rows[0];
};

export const getArticleDestacado = async () => {
  const result = await pool.query(
    `SELECT * FROM articulo_cientifico WHERE destacada = true ORDER BY articuloid ASC`
  );
  return result.rows;
}

// Crear un nuevo artículo
export const createArticle = async (data: any) => {
  const { titulo, resumen, palabrasclave, revista, urlarchivo, tipoarchivo, estado } = data;
  const result = await pool.query(
    `INSERT INTO articulo_cientifico 
      (titulo, resumen, palabrasclave, revista, urlarchivo, tipoarchivo, estado)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [titulo, resumen, palabrasclave, revista, urlarchivo, tipoarchivo, estado || 'Pendiente']
  );
  return result.rows[0];
};

// Actualizar artículo por ID
export const updateArticle = async (id: number, data: any) => {
  const { titulo, resumen, palabrasclave, revista, urlarchivo, tipoarchivo, estado } = data;
  const result = await pool.query(
    `UPDATE articulo_cientifico
     SET titulo = $1, resumen = $2, palabrasclave = $3, revista = $4,
         urlarchivo = $5, tipoarchivo = $6, estado = $7
     WHERE articuloid = $8
     RETURNING *`,
    [titulo, resumen, palabrasclave, revista, urlarchivo, tipoarchivo, estado, id]
  );
  return result.rows[0];
};

// Eliminar artículo por ID
export const deleteArticle = async (id: number) => {
  const result = await pool.query('DELETE FROM articulo_cientifico WHERE articuloid = $1', [id]);
  return result.rowCount > 0;
};

// Buscar por palabra clave o título
export const searchArticles = async (text: string) => {
  const result = await pool.query(
    `SELECT * FROM articulo_cientifico 
     WHERE titulo ILIKE $1 OR palabrasclave ILIKE $1`,
    [`%${text}%`]
  );
  return result.rows;
};

// Buscar artículos por año (basado en fechasubida)
export const getArticlesByYear = async (year: number) => {
  const result = await pool.query(
    `SELECT * FROM articulo_cientifico 
     WHERE EXTRACT(YEAR FROM fechasubida) = $1`,
    [year]
  );
  return result.rows;
};

// Placeholder (tu tabla no tiene autor, pero si en el futuro lo agregas)
export const getArticlesByAuthor = async (_author: string) => {
  return [];
};
