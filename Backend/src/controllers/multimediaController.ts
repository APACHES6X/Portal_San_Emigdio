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

// ----------------------- GET MULTIPLE ------------------------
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

    res.json({ status: 'success', data: multimedia });
    

  } catch (error: any) {
    console.error('Error al obtener contenido multimedia:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error al obtener contenido multimedia'
    });
  }
};

// ----------------------- GET ONE ------------------------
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

    res.json({ status: 'success', data: item });

  } catch (error: any) {
    console.error('Error al obtener contenido multimedia:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error al obtener contenido multimedia'
    });
  }
};

// ----------------------- CREATE ------------------------
export const createMultimediaItem = async (req: Request, res: Response) => {
  try {
    const { title, description, userId, featured, type } = req.body;

    // Validación de campos obligatorios
    if (!title) {
      return res.status(400).json({ status: 'error', message: 'El título es obligatorio' });
    }

    if (!req.file) {
      return res.status(400).json({ status: 'error', message: 'El archivo es obligatorio' });
    }

    // Construir URL completa del archivo según la estructura de carpetas
    const fileType = req.file.mimetype;
    let folder = 'multimedia'; // Carpeta por defecto
    
    // Determinar subcarpeta según el tipo de archivo
    if (fileType.startsWith('video/')) {
      folder = 'multimedia/videos';
    } else if (fileType.startsWith('image/')) {
      folder = 'multimedia/imagenes';
    } else if (fileType.startsWith('audio/')) {
      folder = 'multimedia/audios';
    }

    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${folder}/${req.file.filename}`;

    console.log('Creando multimedia:', { title, fileType, fileUrl });

    const newItem = await createMultimedia({
      userId: userId ? parseInt(userId) : null,
      title,
      description: description || null,
      fileType,
      fileUrl,
      featured: featured === 'true' || featured === true
    });

    res.status(201).json({ 
      status: 'success', 
      message: 'Contenido multimedia creado exitosamente',
      data: newItem 
    });

  } catch (error: any) {
    console.error('Error al crear contenido multimedia:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error al crear contenido multimedia'
    });
  }
};

// ----------------------- UPDATE ------------------------
export const updateMultimediaItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates: any = { ...req.body };

    // Si hay un nuevo archivo, actualizar la URL
    if (req.file) {
      const fileType = req.file.mimetype;
      let folder = 'multimedia';
      
      // Determinar subcarpeta según el tipo de archivo
      if (fileType.startsWith('video/')) {
        folder = 'multimedia/videos';
      } else if (fileType.startsWith('image/')) {
        folder = 'multimedia/imagenes';
      } else if (fileType.startsWith('audio/')) {
        folder = 'multimedia/audios';
      }

      updates.fileType = fileType;
      updates.fileUrl = `${req.protocol}://${req.get('host')}/uploads/${folder}/${req.file.filename}`;
    }

    if (updates.featured !== undefined) {
      updates.featured = updates.featured === 'true' || updates.featured === true;
    }

    const updatedItem = await updateMultimedia(parseInt(id), updates);

    if (!updatedItem) {
      return res.status(404).json({
        status: 'error',
        message: 'Contenido multimedia no encontrado'
      });
    }

    res.json({ 
      status: 'success',
      message: 'Contenido multimedia actualizado exitosamente', 
      data: updatedItem 
    });

  } catch (error: any) {
    console.error('Error al actualizar contenido multimedia:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error al actualizar contenido multimedia'
    });
  }
};

// ----------------------- DELETE ------------------------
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

  } catch (error: any) {
    console.error('Error al eliminar contenido multimedia:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error al eliminar contenido multimedia'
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
