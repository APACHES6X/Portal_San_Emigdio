import { Request, Response } from 'express';
import {
  getNoticias,
  getNoticiaById,
  createNoticia,
  updateNoticia,
  deleteNoticia
} from '../models/Noticia';

export const getAllNoticias = async (_req: Request, res: Response) => {
  try {
    const noticias = await getNoticias();
    res.json({ status: 'success', data: noticias });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al obtener noticias' });
  }
};

export const getNoticia = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const noticia = await getNoticiaById(parseInt(id));
    if (!noticia) return res.status(404).json({ status: 'error', message: 'Noticia no encontrada' });
    res.json({ status: 'success', data: noticia });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al obtener noticia' });
  }
};

export const createNewNoticia = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const nueva = await createNoticia(data);
    res.status(201).json({ status: 'success', data: nueva });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al crear noticia' });
  }
};

export const updateNoticiaById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updated = await updateNoticia(parseInt(id), updates);
    if (!updated) return res.status(404).json({ status: 'error', message: 'Noticia no encontrada' });
    res.json({ status: 'success', data: updated });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al actualizar noticia' });
  }
};

export const deleteNoticiaById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const ok = await deleteNoticia(parseInt(id));
    if (!ok) return res.status(404).json({ status: 'error', message: 'Noticia no encontrada' });
    res.json({ status: 'success', message: 'Noticia eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al eliminar noticia' });
  }
};

export default {
  getAllNoticias,
  getNoticia,
  createNewNoticia,
  updateNoticiaById,
  deleteNoticiaById
};
