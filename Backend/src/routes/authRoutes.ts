import { Router } from 'express';
import { validateLogin, validateRegister } from '../middleware/validationMiddleware';
import { login, register, verifyEmail, forgotPassword, resetPassword } from '../controllers/authController';

const router = Router();

console.log('[ROUTES] authRoutes module loaded');

// Log each request that reaches this router (debug)
router.use((req, _res, next) => {
	console.log(`[ROUTES][auth] ${req.method} ${req.originalUrl}`);
	next();
});

// Rutas de autenticación
router.post('/login', validateLogin, login);
router.post('/register', validateRegister, register);
router.post('/verify-email', verifyEmail);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

export default router;
