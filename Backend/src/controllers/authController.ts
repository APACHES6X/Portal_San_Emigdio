import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, LoginCredentials, RegisterData } from '../types';
import { query } from '../database';
import { bloodTypeToId, getBloodTypeErrorMessage } from '../utils/bloodTypeMapper';

export const login = async (req: Request<{}, {}, LoginCredentials>, res: Response) => {
  try {
    const { email, password } = req.body;

    // Validar que email y password estén presentes
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email y contraseña son requeridos'
      });
    }
    
    // Buscar usuario en la base de datos
    const userQuery = `
      SELECT u.usuarioid, u.email, u.password, u.personaid, u.tipousuarioid,
            t.nombretipo as usertype, p.nombres, p.apellidos
      FROM usuario u
      LEFT JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      LEFT JOIN persona p ON u.personaid = p.personaid
      WHERE u.email = $1
    `;

    
    const userResult = await query(userQuery, [email]);
    
    if (userResult.rows.length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
    }

    const user = userResult.rows[0];

    // Verificar contraseña
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        status: 'error',
        message: 'Contraseña incorrecta'
      });
    }

    // Generar token
    console.log("JWT_SECRET:", process.env.JWT_SECRET);

    const token = jwt.sign(
      { 
        id: user.usuarioid, 
        email: user.email, 
        usertype: user.usertype || 'visitante'
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    // Configurar cookie HTTP-only
    res.cookie('authToken', token, {
      httpOnly: true,           // No accesible via JavaScript
      secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
      sameSite: 'lax',         // Protección CSRF
      maxAge: 24 * 60 * 60 * 1000, // 24 horas en milisegundos
      path: '/'                // Cookie disponible en toda la app
    });

    // NO enviar token en el body, solo datos del usuario
    res.json({
      status: 'success',
      data: { 
        user: { 
          id: user.usuarioid,
          name: `${user.nombres} ${user.apellidos}`.trim(),
          email: user.email,
          usertype: user.usertype || 'visitante'
        } 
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

export const register = async (req: Request<{}, {}, RegisterData>, res: Response) => {
  try {
    const {
  nombres,
  apellidos,
  fechanacimiento,
  tiposangre,
  eps,
  generoid,
  tipodocumentoid,
  numerodocumento,
  ciudadid,
  empresaid,
  email,
  password,
  tipousuarioid // en tu DB es integer
} = req.body;

    // Validar que los campos requeridos estén presentes
    if (!nombres || !apellidos || !fechanacimiento || !tiposangre || !generoid || !tipodocumentoid || !numerodocumento || !ciudadid || !email || !password || !tipousuarioid) {
      return res.status(400).json({
        status: 'error',
        message: 'Todos los campos obligatorios deben estar presentes'
      });
    }

    // Verificar si el usuario ya existe
    const existingUserQuery = `
      SELECT usuarioid FROM usuario WHERE email = $1
    `;
    
    const existingUserResult = await query(existingUserQuery, [email]);
    if (existingUserResult.rows.length > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'El usuario ya existe'
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Convertir campos numéricos
    const generoidInt = parseInt(generoid as any);
    const tipodocumentoidInt = parseInt(tipodocumentoid as any);
    const ciudadidInt = parseInt(ciudadid as any);
    const epsInt = eps ? parseInt(eps as any) : null;
    const empresaidInt = empresaid ? parseInt(empresaid as any) : null;
    const tipousuarioidInt = parseInt(tipousuarioid as any);

    // Validar campos numéricos básicos
    if ([generoidInt, tipodocumentoidInt, ciudadidInt, tipousuarioidInt].some(isNaN)) {
      return res.status(400).json({ status: 'error', message: 'Campos numéricos inválidos' });
    }

    // Convertir tipo de sangre usando el helper
    const tiposangreInt = bloodTypeToId(tiposangre);
    
    if (tiposangreInt === null) {
      return res.status(400).json({
        status: 'error',
        message: getBloodTypeErrorMessage(tiposangre)
      });
    }

    // Crear nueva persona
    const personaInsert = `
      INSERT INTO persona
        (nombres, apellidos, fechanacimiento, tiposangre, eps, generoid, tipodocumentoid, numerodocumento, ciudadid, empresaid)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING personaid
    `;
        
    const personaResult = await query(personaInsert, [
      nombres,
      apellidos,
      fechanacimiento,
      tiposangreInt, // Ahora usa el ID numérico
      epsInt,
      generoidInt,
      tipodocumentoidInt,
      numerodocumento,
      ciudadidInt,
      empresaidInt
    ]);

    const personaId = personaResult.rows[0].personaid;

    // Crear nuevo usuario
    const userInsert = `
      INSERT INTO usuario (personaid, tipousuarioid, email, password, fecharegistro)
      VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
      RETURNING usuarioid, email
    `;
    
    const userResult = await query(userInsert, [personaId, tipousuarioidInt, email, hashedPassword]);
    const newUser = userResult.rows[0];

    // Generar token
    const token = jwt.sign(
      { 
        id: newUser.usuarioid, 
        email: newUser.email, 
        usertype: tipousuarioidInt
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    // Configurar cookie HTTP-only
    res.cookie('authToken', token, {
      httpOnly: true,           // No accesible via JavaScript
      secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
      sameSite: 'lax',         // Protección CSRF
      maxAge: 24 * 60 * 60 * 1000, // 24 horas en milisegundos
      path: '/'                // Cookie disponible en toda la app
    });

    // NO enviar token en el body, solo datos del usuario
    res.status(201).json({
      status: 'success',
      data: { 
        user: { 
          id: newUser.usuarioid,
          name: nombres + ' ' + apellidos,
          email: newUser.email,
          usertype: tipousuarioidInt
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

export const logout = async (req: Request, res: Response) => {
  try {
    // Limpiar cookie de autenticación
    res.clearCookie('authToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/'
    });

    res.json({
      status: 'success',
      message: 'Sesión cerrada correctamente'
    });
  } catch (error) {
    console.error('Error en logout:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al cerrar sesión'
    });
  }
};

export const checkAuth = async (req: Request & { user?: any }, res: Response) => {
  try {
    // El middleware authMiddleware ya validó el token
    // Buscar información completa del usuario
    const userQuery = `
      SELECT u.usuarioid, u.email, u.personaid, u.tipousuarioid,
            t.nombretipo as usertype, p.nombres, p.apellidos
      FROM usuario u
      LEFT JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      LEFT JOIN persona p ON u.personaid = p.personaid
      WHERE u.usuarioid = $1
    `;

    const userResult = await query(userQuery, [req.user?.id]);

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
    }

    const user = userResult.rows[0];

    res.json({
      status: 'success',
      data: {
        user: {
          id: user.usuarioid,
          name: `${user.nombres} ${user.apellidos}`.trim(),
          email: user.email,
          usertype: user.usertype || 'visitante'
        }
      }
    });
  } catch (error) {
    console.error('Error en checkAuth:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error al verificar autenticación'
    });
  }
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
