import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';

/* =====================================================
   =============== RUTAS DE TESTIMONIOS =================
   ===================================================== */

import {
  getApprovedTestimoniosController,
  getAllTestimoniosController,
  createNewTestimonioController,
  approveTestimonioController,
  deleteTestimonioController
} from '../controllers/testimonioController';

const router = Router();

router.get('/testimonios', getApprovedTestimoniosController); // público
router.get('/testimonios/admin', authMiddleware, getAllTestimoniosController); // admin
router.post('/testimonios', createNewTestimonioController); // público
router.put('/testimonios/:id/approve', authMiddleware, approveTestimonioController); // admin
router.delete('/testimonios/:id', authMiddleware, deleteTestimonioController); // admin



/* =====================================================
   =============== RUTAS DE PREGUNTAS FRECUENTES =========
   ===================================================== */

import {
    getFAQs,
    getFAQById,
    createFAQ,
    updateFAQ,
    deleteFAQ
} from '../controllers/faqController';

router.get('/faq', getFAQs);
router.get('/faq/:id', getFAQById);
router.post('/faq', authMiddleware, createFAQ);
router.put('/faq/:id', authMiddleware, updateFAQ);
router.delete('/faq/:id', authMiddleware, deleteFAQ);

export default router;