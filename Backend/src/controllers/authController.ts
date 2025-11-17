import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, LoginCredentials, RegisterData } from '../types';
import { query } from '../database';

// ============================================
// CONSTANTS
// ============================================

const BCRYPT_SALT_ROUNDS = 10;
const JWT_EXPIRATION = '24h';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// ============================================
// HELPERS
// ============================================

/**
 * Genera un token JWT
 * Ahora usa document en vez de email
 */
const generateToken = (id: number, document: string, usertype: string): string => {
  return jwt.sign(
    { id, document, usertype },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRATION }
  );
};

/**
 * Formatea la respuesta de usuario
 * Incluye document en vez de email
 */
const formatUserResponse = (user: any) => ({
  id: user.usuarioid,
  name: `${user.nombres} ${user.apellidos}`.trim(),
  nombres: user.nombres || '',
  apellidos: user.apellidos || '',
  email: user.email || '',
  document: user.numerodocumento || '',
  usertype: user.usertype || 'visitante'
});

// ============================================
// LOGIN CONTROLLER
// ============================================

export const login = async (req: Request<{}, {}, LoginCredentials>, res: Response) => {
  try {
    const { document, password } = req.body;

    // Validar entrada
    if (!document?.trim() || !password?.trim()) {
      return res.status(400).json({
        status: 'error',
        message: 'Documento y contraseña son requeridos'
      });
    }
    
    // Buscar usuario por documento (numero_documento en tabla persona)
    const userQuery = `
      SELECT u.usuarioid, u.email, u.password, u.personaid, u.tipousuarioid,
            t.nombretipo as usertype, p.nombres, p.apellidos, p.numerodocumento
      FROM usuario u
      LEFT JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      LEFT JOIN persona p ON u.personaid = p.personaid
      WHERE p.numerodocumento = $1
    `;

    const userResult = await query(userQuery, [document.trim()]);
    
    if (userResult.rows.length === 0) {
      return res.status(401).json({
        status: 'error',
        message: 'Credenciales inválidas'
      });
    }

    const user = userResult.rows[0];

    // Verificar contraseña
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: 'error',
        message: 'Credenciales inválidas'
      });
    }

    // Generar token
    const token = generateToken(user.usuarioid, user.numerodocumento, user.usertype);

    res.json({
      status: 'success',
      data: { 
        token, 
        user: formatUserResponse(user)
      }
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error en el servidor'
    });
  }
};

// ============================================
// REGISTER CONTROLLER
// ============================================

/**
 * Normaliza y extrae campos del payload del frontend
 */
const normalizeRegisterPayload = (body: any) => {
  // Extraer nombre completo o nombres/apellidos separados
  const nombres = body.nombres || (body.name ? body.name.split(' ')[0] : '').trim();
  const apellidos = body.apellidos || (body.name ? body.name.split(' ').slice(1).join(' ') : '').trim();
  
  return {
    nombres,
    apellidos,
    fechanacimiento: body.fechanacimiento || body.fecha_nacimiento,
    tiposangre: body.tiposangre || body.tipo_sangre,
    eps: body.eps || body.eps_id,
    generoid: body.generoid || body.genero,
    tipodocumentoid: body.tipodocumentoid || body.tipo_documento,
    numerodocumento: body.numerodocumento || body.numero_documento,
    ciudadid: body.ciudadid || body.ciudad_id,
    empresaid: body.empresaid || body.empresa_id,
    telefono: body.telefono,
    direccion: body.direccion,
    email: body.email?.trim(),
    password: body.password,
    tipousuarioid: body.tipousuarioid || body.userType || body.tipo_usuario_id
  };
};

/**
 * Valida que todos los campos requeridos estén presentes
 */
const validateRequiredFields = (payload: any) => {
  const required = ['nombres', 'apellidos', 'fechanacimiento', 'tiposangre', 'generoid', 'tipodocumentoid', 'numerodocumento', 'ciudadid', 'email', 'password', 'tipousuarioid'];
  const missing = required.filter(field => {
    const value = payload[field];
    // Considerar faltante si es null, undefined, o string vacío
    return value === null || value === undefined || (typeof value === 'string' && value.trim() === '');
  });
  
  if (missing.length > 0) {
    return {
      isValid: false,
      message: `Campos obligatorios faltantes: ${missing.join(', ')}`
    };
  }
  
  return { isValid: true };
};

/**
 * Convierte valores de string a IDs numéricos
 */
const convertToNumericIds = async (payload: any) => {
  // Género
  let generoidInt: number;
  if (typeof payload.generoid === 'string') {
    const generoMap: Record<string, number> = {
      'masculino': 1,
      'femenino': 2,
      'otro': 3,
    };
    generoidInt = generoMap[payload.generoid.toLowerCase()] || parseInt(payload.generoid);
  } else {
    generoidInt = parseInt(payload.generoid);
  }
  
  // Tipo de documento
  let tipodocumentoidInt: number;
  if (typeof payload.tipodocumentoid === 'string') {
    const tipoDocQuery = await query(
      'SELECT id FROM tipos_documento WHERE LOWER(codigo) = LOWER($1) OR LOWER(nombre) = LOWER($1)',
      [payload.tipodocumentoid]
    );
    tipodocumentoidInt = tipoDocQuery.rows.length > 0 
      ? tipoDocQuery.rows[0].id 
      : parseInt(payload.tipodocumentoid);
  } else {
    tipodocumentoidInt = parseInt(payload.tipodocumentoid);
  }
  
  // Tipo de sangre
  let tiposangreInt: number | null = null;
  if (payload.tiposangre) {
    if (typeof payload.tiposangre === 'string') {
      const tipoSangreQuery = await query(
        'SELECT id FROM tipos_sangre WHERE LOWER(tipo) = LOWER($1)',
        [payload.tiposangre]
      );
      tiposangreInt = tipoSangreQuery.rows.length > 0 
        ? tipoSangreQuery.rows[0].id 
        : parseInt(payload.tiposangre);
    } else {
      tiposangreInt = parseInt(payload.tiposangre);
    }
  }
  
  // EPS
  let epsInt: number | null = null;
  if (payload.eps) {
    if (typeof payload.eps === 'string') {
      const epsQuery = await query(
        'SELECT epsid FROM eps WHERE LOWER(nombreeps) = LOWER($1)',
        [payload.eps]
      );
      epsInt = epsQuery.rows.length > 0 
        ? epsQuery.rows[0].epsid 
        : parseInt(payload.eps);
    } else {
      epsInt = parseInt(payload.eps);
    }
  }
  
  // Tipo de usuario
  let tipousuarioidInt: number;
  if (typeof payload.tipousuarioid === 'string') {
    const tipoUsuarioMap: Record<string, number> = {
      'visitante': 1,
      'estudiante': 2,
      'docente': 3,
      'promotor': 4
    };
    tipousuarioidInt = tipoUsuarioMap[payload.tipousuarioid.toLowerCase()] || parseInt(payload.tipousuarioid);
  } else {
    tipousuarioidInt = parseInt(payload.tipousuarioid);
  }
  
  return {
    generoidInt,
    tipodocumentoidInt,
    tiposangreInt,
    epsInt,
    tipousuarioidInt,
    ciudadidInt: parseInt(payload.ciudadid),
    empresaidInt: payload.empresaid ? parseInt(payload.empresaid) : null
  };
};

export const register = async (req: Request<{}, {}, RegisterData>, res: Response) => {
  try {
    console.log('📥 Payload recibido del frontend:', JSON.stringify(req.body, null, 2));
    
    // Normalizar payload
    const payload = normalizeRegisterPayload(req.body);
    console.log('📦 Payload normalizado:', JSON.stringify(payload, null, 2));
    
    // Validar campos requeridos
    const validation = validateRequiredFields(payload);
    if (!validation.isValid) {
      console.error('❌ Validación fallida:', validation.message);
      return res.status(400).json({
        status: 'error',
        message: validation.message
      });
    }

    // Verificar si el usuario ya existe
    const existingUserQuery = `
      SELECT usuarioid FROM usuario WHERE LOWER(email) = LOWER($1)
    `;
    
    const existingUserResult = await query(existingUserQuery, [payload.email]);
    if (existingUserResult.rows.length > 0) {
      return res.status(409).json({
        status: 'error',
        message: 'El email ya está registrado'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(payload.password, BCRYPT_SALT_ROUNDS);

    // Convertir IDs numéricos
    const ids = await convertToNumericIds(payload);

    // Validar que todos los campos numéricos sean válidos
    if ([ids.generoidInt, ids.tipodocumentoidInt, ids.ciudadidInt, ids.tipousuarioidInt].some(isNaN)) {
      return res.status(400).json({ 
        status: 'error', 
        message: 'Campos numéricos inválidos'
      });
    }

    // ============================================
    // INSERTAR PERSONA
    // ============================================
    
    const personaInsert = `
      INSERT INTO persona
        (nombres, apellidos, fechanacimiento, tiposangre, eps, generoid, tipodocumentoid, numerodocumento, ciudadid, empresaid, telefono, direccion)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING personaid
    `;
        
    const personaResult = await query(personaInsert, [
      payload.nombres,
      payload.apellidos,
      payload.fechanacimiento,
      ids.tiposangreInt,
      ids.epsInt,
      ids.generoidInt,
      ids.tipodocumentoidInt,
      payload.numerodocumento,
      ids.ciudadidInt,
      ids.empresaidInt,
      payload.telefono || null,
      payload.direccion || null
    ]);

    const personaId = personaResult.rows[0].personaid;

    // ============================================
    // INSERTAR USUARIO
    // ============================================
    
    const userInsert = `
      INSERT INTO usuario (personaid, tipousuarioid, email, password, fecharegistro)
      VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
      RETURNING usuarioid, email
    `;
    
    const userResult = await query(userInsert, [personaId, ids.tipousuarioidInt, payload.email, hashedPassword]);
    const newUser = userResult.rows[0];

    // Generar token
    const token = generateToken(newUser.usuarioid, payload.numerodocumento, 'visitante');

    res.status(201).json({
      status: 'success',
      data: { 
        token, 
        user: {
          id: newUser.usuarioid,
          name: `${payload.nombres} ${payload.apellidos}`.trim(),
          nombres: payload.nombres || '',
          apellidos: payload.apellidos || '',
          document: payload.numerodocumento,
          usertype: 'visitante'
        }
      }
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error en el servidor'
    });
  }
};

export const verifyEmail = async (req: Request, res: Response) => {
  // Implementar verificación de email
  res.status(501).json({
    status: 'error',
    message: 'Not implemented'
  });
};

export const forgotPassword = async (req: Request, res: Response) => {
  // Implementar recuperación de contraseña
  res.status(501).json({
    status: 'error',
    message: 'Not implemented'
  });
};

export const resetPassword = async (req: Request, res: Response) => {
  // Implementar restablecimiento de contraseña
  res.status(501).json({
    status: 'error',
    message: 'Not implemented'
  });
};