import { Router } from 'express';
import { validateLogin, validateRegister } from '../middleware/validationMiddleware';
import { login, register, logout, checkAuth, verifyEmail, forgotPassword, resetPassword } from '../controllers/authController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

// Rutas de autenticación
router.post('/login', validateLogin, login);
router.post('/register', validateRegister, register);
router.post('/logout', authMiddleware, logout); // Requiere autenticación
router.get('/me', authMiddleware, checkAuth); // Verificar estado de autenticación
router.post('/verify-email', verifyEmail);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

export default router;
