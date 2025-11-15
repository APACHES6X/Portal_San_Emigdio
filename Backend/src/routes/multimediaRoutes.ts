import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { upload } from '../middleware/upload'; 
import {
  getAllMultimedia,
  getMultimediaItem,
  createMultimediaItem,
  updateMultimediaItem,
  deleteMultimediaItem
} from '../controllers/multimediaController';

const router = Router();

// GET /api/multimedia
router.get('/', getAllMultimedia);

// GET /api/multimedia/:id
router.get('/:id', getMultimediaItem);

// POST /api/multimedia  (SUBIDA DE ARCHIVO)
router.post(
  '/',
  authMiddleware,
  upload.single('file'),   // <-- AQUÍ SE SUBE EL ARCHIVO
  createMultimediaItem
);

// PUT /api/multimedia/:id  (ACTUALIZA Y PUEDE CAMBIAR ARCHIVO)
router.put(
  '/:id',
  authMiddleware,
  upload.single('file'),
  updateMultimediaItem
);

// DELETE /api/multimedia/:id
router.delete('/:id', authMiddleware, deleteMultimediaItem);

export default router;
