import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { 
  getActivities, 
  getActivityById, 
  createActivity, 
  updateActivity, 
  deleteActivity 
} from '../models/Activity';
import { 
  getMaterials, 
  getMaterialById, 
  createMaterial, 
  updateMaterial, 
  deleteMaterial 
} from '../models/Material';
// 📄 controllers/article.controller.ts
import {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
  searchArticles,
  getArticlesByYear,
} from '../models/Article';
import { 
  getTrainings, 
  getTrainingById, 
  getTrainingsByType, 
  getTrainingsByInstructor, 
  searchTrainings, 
  createTraining, 
  updateTraining, 
  deleteTraining 
} from '../models/Training';

// ===== ACTIVIDADES =====

export const getAllActivities = async (_req: Request, res: Response) => {
  try {
    const activities = await getActivities(); // ✅ AWAIT
    res.json({
      status: 'success',
      data: activities
    });
  } catch (error) {
    console.error('Error al obtener actividades:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener actividades'
    });
  }
};

export const getActivity = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const activity = await getActivityById(parseInt(id)); // ✅ AWAIT
    
    if (!activity) {
      return res.status(404).json({
        status: 'error',
        message: 'Actividad no encontrada'
      });
    }

    res.json({
      status: 'success',
      data: activity
    });
  } catch (error) {
    console.error('Error al obtener actividad:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener actividad'
    });
  }
};

export const createNewActivity = async (req: Request, res: Response) => {
  try {
    const activityData = req.body;
    const newActivity = await createActivity(activityData); // ✅ AWAIT
    
    res.status(201).json({
      status: 'success',
      data: newActivity
    });
  } catch (error) {
    console.error('Error al crear actividad:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al crear actividad'
    });
  }
};

export const updateActivityById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedActivity = await updateActivity(parseInt(id), updates); // ✅ AWAIT
    
    if (!updatedActivity) {
      return res.status(404).json({
        status: 'error',
        message: 'Actividad no encontrada'
      });
    }

    res.json({
      status: 'success',
      data: updatedActivity
    });
  } catch (error) {
    console.error('Error al actualizar actividad:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al actualizar actividad'
    });
  }
};

export const deleteActivityById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const success = await deleteActivity(parseInt(id)); // ✅ AWAIT
    
    if (!success) {
      return res.status(404).json({
        status: 'error',
        message: 'Actividad no encontrada'
      });
    }

    res.json({
      status: 'success',
      message: 'Actividad eliminada correctamente'
    });
  } catch (error) {
    console.error('Error al eliminar actividad:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al eliminar actividad'
    });
  }
};


// =======================
// ===== MATERIALES =====
// =======================

export const getAllMaterials = async (req: Request, res: Response) => {
  try {
    const materials = await getMaterials();
    res.json({ status: 'success', data: materials });
  } catch (error) {
    console.error('Error al obtener materiales:', error);
    res.status(500).json({ status: 'error', message: 'Error al obtener materiales' });
  }
};



export const getMaterial = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const material = await getMaterialById(id);
    if (!material) return res.status(404).json({ status: 'error', message: 'Material no encontrado' });
    res.json({ status: 'success', data: material });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al obtener material' });
  }
};

export const createNewMaterial = async (req: Request, res: Response) => {
  try {
    const materialData: any = { ...req.body };

    // Si hay archivo, agregar la ruta
    if (req.file) {
      materialData.urlarchivo = `${req.protocol}://${req.get('host')}/uploads/materials/${req.file.filename}`;
      materialData.tipoarchivo = req.file.mimetype;
    }

    console.log('Datos a guardar:', materialData);

    const newMaterial = await createMaterial(materialData);

    res.status(201).json({
      status: 'success',
      message: 'Material creado exitosamente',
      data: newMaterial,
    });
  } catch (error: any) {
    console.error('Error al crear material:', error);
    res.status(500).json({ 
      status: 'error', 
      message: error.message || 'Error al crear material' 
    });
  }
};


export const updateMaterialById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const materialData: any = { ...req.body };

    // Si hay archivo nuevo, actualizar la ruta
    if (req.file) {
      materialData.urlarchivo = `${req.protocol}://${req.get('host')}/uploads/materials/${req.file.filename}`;
      materialData.tipoarchivo = req.file.mimetype;
    }

    const updated = await updateMaterial(id, materialData);
    if (!updated) return res.status(404).json({ status: 'error', message: 'Material no encontrado' });
    
    res.json({ status: 'success', data: updated });
  } catch (error: any) {
    console.error('Error al actualizar material:', error);
    res.status(500).json({ status: 'error', message: error.message || 'Error al actualizar material' });
  }
};

export const deleteMaterialById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = await deleteMaterial(id);
    if (!deleted) return res.status(404).json({ status: 'error', message: 'Material no encontrado' });
    res.json({ status: 'success', message: 'Material eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al eliminar material' });
  }
};

// ===== ARTÍCULOS =====

// Obtener todos los artículos
export const getAllArticles = async (req: Request, res: Response) => {
  try {
    const data = await getArticles();
    res.json({ status: 'success', data });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// Obtener artículo por ID
export const getArticle = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await getArticleById(id);
    if (!data) return res.status(404).json({ status: 'error', message: 'Artículo no encontrado' });
    res.json({ status: 'success', data });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// Crear nuevo artículo
export const createNewArticle = async (req: Request, res: Response) => {
  try {
    const articleData = { ...req.body };
    
    if (req.file) {
      // Guardamos la ruta relativa al archivo
      articleData.urlarchivo = `/uploads/articles/${req.file.filename}`;
      articleData.tipoarchivo = 'application/pdf';
    }

    // Asegurarnos de que las palabras clave sean un string
    if (Array.isArray(articleData.palabrasclave)) {
      articleData.palabrasclave = articleData.palabrasclave.join(', ');
    }

    // Establecer estado por defecto si no viene
    if (!articleData.estado) {
      articleData.estado = 'Pendiente';
    }

    const data = await createArticle(articleData);
    
    // Devolver la URL completa en la respuesta
    const fullUrl = `${req.protocol}://${req.get('host')}${data.urlarchivo}`;
    data.urlarchivo = fullUrl;

    res.status(201).json({ 
      status: 'success', 
      data,
      message: 'Artículo creado exitosamente'
    });
  } catch (error: any) {
    console.error('Error al crear artículo:', error);
    res.status(500).json({ 
      status: 'error', 
      message: error.message || 'Error al crear el artículo'
    });
  }
};

// Actualizar artículo
export const updateExistingArticle = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const existingArticle = await getArticleById(id);

    if (!existingArticle) {
      return res.status(404).json({ status: 'error', message: 'Artículo no encontrado' });
    }

    // Si viene un nuevo archivo
    let newFileUrl = existingArticle.urlarchivo;
    if (req.file) {
      // Eliminar archivo anterior (opcional)
      if (existingArticle.urlarchivo) {
        const oldPath = path.join(__dirname, '../../uploads/articles', path.basename(existingArticle.urlarchivo));
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      // Guardar nuevo PDF
      newFileUrl = `/uploads/articles/${req.file.filename}`;
    }

    // Actualizar con los nuevos datos
    const updatedData = await updateArticle(id, {
      ...req.body,
      urlarchivo: newFileUrl,
    });

    res.json({
      status: 'success',
      message: 'Artículo actualizado correctamente',
      data: updatedData,
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// Eliminar artículo
export const deleteExistingArticle = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    // 1️⃣ Verificar si el artículo existe
    const existingArticle = await getArticleById(id);
    if (!existingArticle) {
      return res.status(404).json({ status: 'error', message: 'Artículo no encontrado' });
    }

    // 2️⃣ Si tiene PDF asociado, eliminarlo del servidor
    if (existingArticle.urlarchivo) {
      const pdfPath = path.join(__dirname, '../../uploads/articles', path.basename(existingArticle.urlarchivo));
      if (fs.existsSync(pdfPath)) {
        fs.unlinkSync(pdfPath);
      }
    }

    // 3️⃣ Eliminar el registro en la base de datos
    await deleteArticle(id);

    res.json({ status: 'success', message: 'Artículo y archivo PDF eliminados correctamente' });

  } catch (error: any) {
    console.error('Error al eliminar artículo:', error);
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// Buscar artículos (por título o palabra clave)
export const searchArticleText = async (req: Request, res: Response) => {
  try {
    const { q } = req.query;
    const data = await searchArticles(q as string);
    res.json({ status: 'success', data });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// Buscar artículos por año
export const getArticlesByYearController = async (req: Request, res: Response) => {
  try {
    const year = parseInt(req.params.year);
    const data = await getArticlesByYear(year);
    res.json({ status: 'success', data });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// ===== CAPACITACIONES =====

export const getAllTrainings = async (req: Request, res: Response) => {
  try {
    const { type, instructor, search } = req.query;
    let trainings;
    
    if (search) {
      trainings = searchTrainings(search as string);
    } else if (type) {
      trainings = getTrainingsByType(type as any);
    } else if (instructor) {
      trainings = getTrainingsByInstructor(instructor as string);
    } else {
      trainings = getTrainings();
    }
    
    res.json({
      status: 'success',
      data: trainings
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener capacitaciones'
    });
  }
};

export const getTraining = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const training = getTrainingById(parseInt(id));
    
    if (!training) {
      return res.status(404).json({
        status: 'error',
        message: 'Capacitación no encontrada'
      });
    }

    res.json({
      status: 'success',
      data: training
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener capacitación'
    });
  }
};

export const createNewTraining = async (req: Request, res: Response) => {
  try {
    const trainingData = req.body;
    const newTraining = createTraining(trainingData);
    
    res.status(201).json({
      status: 'success',
      data: newTraining
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al crear capacitación'
    });
  }
};

export const updateTrainingById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedTraining = updateTraining(parseInt(id), updates);
    
    if (!updatedTraining) {
      return res.status(404).json({
        status: 'error',
        message: 'Capacitación no encontrada'
      });
    }

    res.json({
      status: 'success',
      data: updatedTraining
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al actualizar capacitación'
    });
  }
};

export const deleteTrainingById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const success = deleteTraining(parseInt(id));
    
    if (!success) {
      return res.status(404).json({
        status: 'error',
        message: 'Capacitación no encontrada'
      });
    }

    res.json({
      status: 'success',
      message: 'Capacitación eliminada correctamente'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al eliminar capacitación'
    });
  }
};
