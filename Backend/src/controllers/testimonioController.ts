// ===== TESTIMONIOS =====

import { Request, Response } from 'express';
import { 
  getPublicTestimonios,
  getAllTestimonios,
  createTestimonio,
  approveTestimonio,
  deleteTestimonio
} from '../models/Testimonio';


// Obtener testimonios públicos (solo aprobados)
export const getApprovedTestimoniosController = async (_req: Request, res: Response) => {
  try {
    const testimonios = await getPublicTestimonios();
    res.json({ status: 'success', data: testimonios });
  } catch (error) {
    console.error('Error al obtener testimonios:', error);
    res.status(500).json({ status: 'error', message: 'Error al obtener testimonios' });
  }
};


// Obtener TODOS los testimonios (admin)
export const getAllTestimoniosController = async (_req: Request, res: Response) => {
  try {
    const testimonios = await getAllTestimonios();
    res.json({ status: 'success', data: testimonios });
  } catch (error) {
    console.error('Error al obtener testimonios:', error);
    res.status(500).json({ status: 'error', message: 'Error al obtener testimonios' });
  }
};


// Crear un testimonio (público)
export const createNewTestimonioController = async (req: Request, res: Response) => {
  try {
    const testimonioData = req.body;

    const newTestimonio = await createTestimonio(testimonioData);

    res.status(201).json({
      status: 'success',
      message: 'Testimonio enviado y pendiente de aprobación',
      data: newTestimonio
    });
  } catch (error) {
    console.error('Error al crear testimonio:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al crear testimonio'
    });
  }
};


// Aprobar un testimonio (ADMIN)
export const approveTestimonioController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    const updated = await approveTestimonio(id);

    if (!updated) {
      return res.status(404).json({
        status: 'error',
        message: 'Testimonio no encontrado'
      });
    }

    res.json({
      status: 'success',
      message: 'Testimonio aprobado correctamente',
      data: updated
    });
  } catch (error) {
    console.error('Error al aprobar testimonio:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al aprobar testimonio'
    });
  }
};


// Eliminar un testimonio
export const deleteTestimonioController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    const deleted = await deleteTestimonio(id);

    if (!deleted) {
      return res.status(404).json({
        status: 'error',
        message: 'Testimonio no encontrado'
      });
    }

    res.json({
      status: 'success',
      message: 'Testimonio eliminado correctamente'
    });
  } catch (error) {
    console.error('Error al eliminar testimonio:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al eliminar testimonio'
    });
  }
};

export default {
  getApprovedTestimoniosController,
  getAllTestimoniosController,
  createNewTestimonioController,
  approveTestimonioController,
  deleteTestimonioController
};