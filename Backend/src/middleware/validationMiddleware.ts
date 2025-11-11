import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';

export const validateLogin = [
  body('email').isEmail().withMessage('Email inválido'),
  body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        errors: errors.array()
      });
    }
    next();
  }
];

export const validateRegister = [
  body('nombres').isLength({ min: 3 }).withMessage('El nombre debe tener al menos 3 caracteres'),
  body('apellidos').isLength({ min: 3 }).withMessage('Los apellidos deben tener al menos 3 caracteres'),
  body('fechanacimiento').isDate().withMessage('Fecha de nacimiento inválida'),
  body('tiposangre').notEmpty().withMessage('Tipo de sangre requerido'),
  body('generoid').isInt().withMessage('Género inválido'),
  body('tipodocumentoid').isInt().withMessage('Tipo de documento inválido'),
  body('numerodocumento').notEmpty().withMessage('Número de documento requerido'),
  body('ciudadid').isInt().withMessage('Ciudad inválida'),
  body('email').isEmail().withMessage('Email inválido'),
  body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  body('tipousuarioid').isInt().withMessage('Tipo de usuario inválido'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        errors: errors.array()
      });
    }
    next();
  }
];

