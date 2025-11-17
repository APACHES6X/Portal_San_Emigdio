import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';

export const validateLogin = [
  body('document').notEmpty().withMessage('Documento es requerido'),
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
  // Middleware para normalizar campos (camelCase → snake_case)
  (req: Request, res: Response, next: NextFunction) => {
    const body = req.body;
    
    // Mapear name → nombres/apellidos si no existen
    if (body.name && !body.nombres && !body.apellidos) {
      const parts = body.name.trim().split(/\s+/);
      body.nombres = parts[0];
      body.apellidos = parts.slice(1).join(' ');
    }
    
    // Mapear campos camelCase a snake_case
    if (body.tipo_sangre && !body.tiposangre) body.tiposangre = body.tipo_sangre;
    if (body.genero && !body.generoid) body.generoid = body.genero;
    if (body.tipo_documento && !body.tipodocumentoid) body.tipodocumentoid = body.tipo_documento;
    if (body.numero_documento && !body.numerodocumento) body.numerodocumento = body.numero_documento;
    if (body.fecha_nacimiento && !body.fechanacimiento) body.fechanacimiento = body.fecha_nacimiento;
    if (body.ciudad_id && !body.ciudadid) body.ciudadid = body.ciudad_id;
    if (body.eps_id && !body.eps) body.eps = body.eps_id;
    if (body.userType && !body.tipousuarioid) body.tipousuarioid = body.userType;
    
    next();
  },
  
  // Nombres y apellidos - aceptar ambos formatos
  body('nombres').if(() => true).isLength({ min: 1 }).withMessage('El nombre es requerido'),
  body('apellidos').if(() => true).isLength({ min: 1 }).withMessage('Los apellidos son requeridos'),
  
  // Fecha de nacimiento - aceptar múltiples formatos
  body('fechanacimiento')
    .if(() => true)
    .custom((value) => {
      if (!value) throw new Error('Fecha de nacimiento requerida');
      const date = new Date(value);
      if (isNaN(date.getTime())) throw new Error('Fecha de nacimiento inválida');
      return true;
    }),
  
  // Tipo de sangre - puede ser string o number
  body('tiposangre').if(() => true).notEmpty().withMessage('Tipo de sangre requerido'),
  
  // Género - puede ser string o number
  body('generoid').if(() => true).notEmpty().withMessage('Género requerido'),
  
  // Tipo de documento - puede ser string o number
  body('tipodocumentoid').if(() => true).notEmpty().withMessage('Tipo de documento requerido'),
  
  // Número de documento
  body('numerodocumento').if(() => true).notEmpty().withMessage('Número de documento requerido'),
  
  // Ciudad - puede ser string o number
  body('ciudadid').if(() => true).notEmpty().withMessage('Ciudad requerida'),
  
  // Email
  body('email').isEmail().withMessage('Email inválido'),
  
  // Password
  body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  
  // Tipo de usuario - puede ser string o number
  body('tipousuarioid').if(() => true).notEmpty().withMessage('Tipo de usuario requerido'),
  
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

