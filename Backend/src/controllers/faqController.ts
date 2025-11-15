import { Request, Response } from 'express';
import { query } from '../database';
import { FAQCreate, FAQUpdate } from '../types/faq';

// Obtener todos
export const getFAQs = async (req: Request, res: Response) => {
  try {
    const result = await query('SELECT * FROM faq ORDER BY id ASC');
   res.json({ status: 'success', data: result.rows });
  } catch (error) {
    console.error("Error al obtener FAQs:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Obtener uno por ID
export const getFAQById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await query('SELECT * FROM faq WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Pregunta no encontrada" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error al obtener FAQ:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Crear
export const createFAQ = async (req: Request<{}, {}, FAQCreate>, res: Response) => {
  try {
    const { pregunta, respuesta } = req.body;

    const result = await query(
      'INSERT INTO faq (pregunta, respuesta) VALUES ($1, $2) RETURNING *',
      [pregunta, respuesta]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error al crear FAQ:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Actualizar
export const updateFAQ = async (req: Request<{ id: string }, {}, FAQUpdate>, res: Response) => {
  try {
    const { id } = req.params;
    const { pregunta, respuesta } = req.body;

    const result = await query(
      `
      UPDATE faq SET 
      pregunta = COALESCE($1, pregunta),
      respuesta = COALESCE($2, respuesta)
      WHERE id = $3
      RETURNING *;
      `,
      [pregunta, respuesta, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Pregunta no encontrada" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error al actualizar FAQ:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Eliminar
export const deleteFAQ = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await query('DELETE FROM faq WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Pregunta no encontrada" });
    }

    res.json({ message: "FAQ eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar FAQ:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
