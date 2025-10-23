import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import {
  getAllMultimedia,
  getMultimediaItem,
  createMultimediaItem,
  updateMultimediaItem,
  deleteMultimediaItem
} from '../controllers/multimediaController';

const router = Router();

// GET /api/multimedia - obtener todo el contenido multimedia
// Query params: ?type=video|image|audio&userId=123
router.get('/', getAllMultimedia);

// GET /api/multimedia/:id - obtener un elemento multimedia específico
router.get('/:id', getMultimediaItem);

// POST /api/multimedia - subir nuevo contenido multimedia (requiere auth)
router.post('/', authMiddleware, createMultimediaItem);

// PUT /api/multimedia/:id - actualizar contenido multimedia (requiere auth)
router.put('/:id', authMiddleware, updateMultimediaItem);

// DELETE /api/multimedia/:id - eliminar contenido multimedia (requiere auth)
router.delete('/:id', authMiddleware, deleteMultimediaItem);

export default router;