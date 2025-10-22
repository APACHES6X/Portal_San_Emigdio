import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import {
  getAllNoticias,
  getNoticia,
  createNewNoticia,
  updateNoticiaById,
  deleteNoticiaById
} from '../controllers/newsController';

const router = Router();

// GET /api/news - listar noticias
router.get('/', getAllNoticias);

// GET /api/news/:id - obtener noticia
router.get('/:id', getNoticia);

// POST /api/news - crear noticia (requiere auth)
router.post('/', authMiddleware, createNewNoticia);

// PUT /api/news/:id - actualizar noticia (requiere auth)
router.put('/:id', authMiddleware, updateNoticiaById);

// DELETE /api/news/:id - eliminar noticia (requiere auth)
router.delete('/:id', authMiddleware, deleteNoticiaById);

export default router;
