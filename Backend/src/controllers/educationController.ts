import { Request, Response } from 'express';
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
    const newMaterial = await createMaterial(req.body);
    res.status(201).json({ status: 'success', data: newMaterial });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al crear material' });
  }
};

export const updateMaterialById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const updated = await updateMaterial(id, req.body);
    if (!updated) return res.status(404).json({ status: 'error', message: 'Material no encontrado' });
    res.json({ status: 'success', data: updated });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al actualizar material' });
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
    const data = await createArticle(req.body);
    res.status(201).json({ status: 'success', data });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// Actualizar artículo
export const updateExistingArticle = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await updateArticle(id, req.body);
    if (!data) return res.status(404).json({ status: 'error', message: 'Artículo no encontrado' });
    res.json({ status: 'success', data });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// Eliminar artículo
export const deleteExistingArticle = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = await deleteArticle(id);
    if (!deleted) return res.status(404).json({ status: 'error', message: 'Artículo no encontrado' });
    res.json({ status: 'success', message: 'Artículo eliminado correctamente' });
  } catch (error: any) {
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
