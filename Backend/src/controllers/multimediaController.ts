import { Request, Response } from 'express';
import {
  getMultimedia,
  getMultimediaById,
  getMultimediaByUser,
  getMultimediaByType,
  createMultimedia,
  updateMultimedia,
  deleteMultimedia
} from '../models/Multimedia';

export const getAllMultimedia = async (req: Request, res: Response) => {
  try {
    const { type, userId } = req.query;
    let multimedia;

    if (type) {
      multimedia = await getMultimediaByType(type as string);
    } else if (userId) {
      multimedia = await getMultimediaByUser(parseInt(userId as string));
    } else {
      multimedia = await getMultimedia();
    }

    res.json({
      status: 'success',
      data: multimedia
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener contenido multimedia'
    });
  }
};

export const getMultimediaItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const item = await getMultimediaById(parseInt(id));

    if (!item) {
      return res.status(404).json({
        status: 'error',
        message: 'Contenido multimedia no encontrado'
      });
    }

    res.json({
      status: 'success',
      data: item
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener contenido multimedia'
    });
  }
};

export const createMultimediaItem = async (req: Request, res: Response) => {
  try {
    const multimediaData = {
      ...req.body,
    };

    const newItem = await createMultimedia(multimediaData);
    res.status(201).json({
      status: 'success',
      data: newItem
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al crear contenido multimedia'
    });
  }
};

export const updateMultimediaItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedItem = await updateMultimedia(parseInt(id), updates);

    if (!updatedItem) {
      return res.status(404).json({
        status: 'error',
        message: 'Contenido multimedia no encontrado'
      });
    }

    res.json({
      status: 'success',
      data: updatedItem
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al actualizar contenido multimedia'
    });
  }
};

export const deleteMultimediaItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const success = await deleteMultimedia(parseInt(id));

    if (!success) {
      return res.status(404).json({
        status: 'error',
        message: 'Contenido multimedia no encontrado'
      });
    }

    res.json({
      status: 'success',
      message: 'Contenido multimedia eliminado correctamente'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al eliminar contenido multimedia'
    });
  }
};

export default {
  getAllMultimedia,
  getMultimediaItem,
  createMultimediaItem,
  updateMultimediaItem,
  deleteMultimediaItem
};