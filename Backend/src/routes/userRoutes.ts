import { Router } from 'express';
import { 
  getAllUsers, 
  getUserById, 
  updateUserById, 
  deleteUserById,
  getUsersByTipo,
  getUsersPaginated,
  getUserStats
} from '../controllers/userController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

// ========================================
// 🔹 RUTAS DE GESTIÓN DE USUARIOS
// ========================================

/**
 * Estadísticas de usuarios
 * GET /api/users/stats
 * Acceso: Requiere autenticación
 */
router.get('/stats', authMiddleware, getUserStats);

/**
 * Usuarios paginados
 * GET /api/users/paginated?page=1&limit=10
 * Acceso: Requiere autenticación
 */
router.get('/paginated', authMiddleware, getUsersPaginated);

/**
 * Usuarios por tipo
 * GET /api/users/tipo/:tipoid
 * Acceso: Requiere autenticación
 */
router.get('/tipo/:tipoid', authMiddleware, getUsersByTipo);

/**
 * Obtener todos los usuarios
 * GET /api/users
 * Acceso: Requiere autenticación
 */
router.get('/', authMiddleware, getAllUsers);

/**
 * Obtener usuario por ID
 * GET /api/users/:id
 * Acceso: Requiere autenticación
 */
router.get('/:id', authMiddleware, getUserById);

/**
 * Actualizar usuario por ID
 * PUT /api/users/:id
 * Body: { email?, password?, tipousuarioid? }
 * Acceso: Requiere autenticación
 */
router.put('/:id', authMiddleware, updateUserById);

/**
 * Eliminar usuario por ID
 * DELETE /api/users/:id
 * Acceso: Requiere autenticación
 */
router.delete('/:id', authMiddleware, deleteUserById);

export default router;
