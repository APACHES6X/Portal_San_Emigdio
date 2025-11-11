import { Router } from 'express';
import {upload} from '../middleware/upload';
import { authMiddleware } from '../middleware/authMiddleware';
import {
  // ===== ACTIVIDADES =====
  getAllActivities,
  getActivity,
  createNewActivity,
  updateActivityById,
  deleteActivityById,
  

  // ===== MATERIALES =====
  getAllMaterials,
  getMaterial,
  createNewMaterial,
  updateMaterialById
, deleteMaterialById,

  // ===== ARTÍCULOS =====
  getAllArticles,
  getArticle,
  createNewArticle,
  updateExistingArticle,
  deleteExistingArticle,

  // ===== CAPACITACIONES =====
  getAllTrainings,
  getTraining,
  createNewTraining,
  
} from '../controllers/educationController';

const router = Router();

/* =====================================================
   =============== RUTAS DE ACTIVIDADES =================
   ===================================================== */

router.get('/activities', getAllActivities);
router.get('/activities/:id', getActivity);
router.post('/activities', authMiddleware, createNewActivity);
router.put('/activities/:id', authMiddleware, updateActivityById);
router.delete('/activities/:id', authMiddleware, deleteActivityById);



/* =====================================================
   ================ RUTAS DE MATERIALES =================
   ===================================================== */

router.get('/materials', getAllMaterials);
router.get('/materials/:id', getMaterial);
router.post('/materials', authMiddleware, upload.single('file'), createNewMaterial);
router.put('/materials/:id', authMiddleware, upload.single('file'), updateMaterialById);
router.delete('/materials/:id', authMiddleware, deleteMaterialById);


/* =====================================================
   ================= RUTAS DE ARTÍCULOS =================
   ===================================================== */

router.get('/articles', getAllArticles);
router.get('/articles/:id', getArticle);
router.post('/articles', authMiddleware, upload.single('file'),createNewArticle);
router.put('/articles/:id',authMiddleware, upload.single('file'),updateExistingArticle);
router.delete('/articles/:id',authMiddleware,deleteExistingArticle);


/* =====================================================
   ================ RUTAS DE CAPACITACIONES =============
   ===================================================== */

router.get('/trainings', getAllTrainings);
router.get('/trainings/:id', getTraining);
router.post('/trainings', authMiddleware, createNewTraining);

export default router;
