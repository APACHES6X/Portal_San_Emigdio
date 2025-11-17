/**
 * User Model - ELITE PRODUCTION VERSION 2025+
 * @module User
 * @version 2.0.0
 * @author Sistema CEA San Emigdio
 */

import { pool } from '../database';
import { QueryResult } from 'pg';

// ============================================
// TYPES
// ============================================

/**
 * Tipo de usuario en el sistema
 */
export type UserType = 'visitante' | 'estudiante' | 'docente' | 'promotor';

/**
 * Tipo de documento de identidad
 */
export type DocumentType = 'CC' | 'TI' | 'CE' | 'Pasaporte' | 'Otro';

/**
 * Género
 */
export type Gender = 'Masculino' | 'Femenino' | 'Otro' | 'No binario' | 'Prefiero no decir';

// ============================================
// INTERFACES
// ============================================

/**
 * Interface principal de Usuario (tabla usuario)
 */
export interface User {
  // IDs
  usuarioid: number;
  personaid: number;
  tipousuarioid: number;
  
  // Información de cuenta
  email: string;
  password?: string; // No debe exponerse en responses
  fecharegistro: Date;
  
  // Tipo de usuario
  usertype?: UserType;
}

/**
 * Interface de Persona (datos personales - tabla persona)
 */
export interface Persona {
  personaid: number;
  nombres: string;
  apellidos: string;
  fechanacimiento: Date;
  tiposangre?: number;
  eps?: number;
  generoid: number;
  tipodocumentoid: number;
  numerodocumento: string;
  ciudadid: number;
  empresaid?: number;
  telefono?: string;
  direccion?: string;
}

/**
 * Interface de Usuario con Persona (JOIN completo)
 */
export interface UserWithPersona extends User {
  // Datos de persona
  nombres: string;
  apellidos: string;
  fechanacimiento: Date;
  tiposangre?: string;
  tiposangreid?: number;
  eps?: string;
  epsid?: number;
  genero?: Gender;
  generoid: number;
  tipodocumento?: DocumentType;
  tipodocumentoid: number;
  numerodocumento: string;
  ciudad?: string;
  ciudadid: number;
  departamento?: string;
  departamentoid?: number;
  pais?: string;
  paisid?: number;
  empresa?: string;
  empresaid?: number;
  telefono?: string;
  direccion?: string;
  
  // Tipo de usuario
  nombretipo?: UserType;
}

/**
 * Alias para compatibilidad con código existente
 */
export interface UsuarioCompleto extends UserWithPersona {}

/**
 * Interface de Usuario para respuestas públicas (sin información sensible)
 */
export interface PublicUser {
  id: number;
  name: string;
  email: string;
  usertype: UserType;
  fecharegistro: Date;
  telefono?: string;
}

/**
 * Interface de Usuario sin contraseña
 */
export interface UsuarioSinPassword extends Omit<User, 'password'> {
  nombres?: string;
  apellidos?: string;
  nombretipo?: string;
}

/**
 * Interface de Usuario para autenticación
 */
export interface AuthUser extends PublicUser {
  token?: string;
}

/**
 * Interface para crear un nuevo usuario
 */
export interface CreateUserData {
  // Persona
  nombres: string;
  apellidos: string;
  fechanacimiento: string;
  tiposangre?: number | string;
  eps?: number | string;
  generoid: number | string;
  tipodocumentoid: number | string;
  numerodocumento: string;
  ciudadid: number | string;
  empresaid?: number | string;
  telefono?: string;
  direccion?: string;
  
  // Usuario
  email: string;
  password: string;
  tipousuarioid: number | string;
}

/**
 * Interface para crear usuario (solo tabla usuario)
 */
export interface CreateUsuarioData {
  personaid: number;
  tipousuarioid: number;
  email: string;
  password: string;
}

/**
 * Interface para actualizar un usuario
 */
export interface UpdateUserData {
  nombres?: string;
  apellidos?: string;
  fechanacimiento?: string;
  tiposangre?: number | string;
  eps?: number | string;
  generoid?: number | string;
  telefono?: string;
  direccion?: string;
  email?: string;
  password?: string;
}

/**
 * Interface para actualizar usuario (solo tabla usuario)
 */
export interface UpdateUsuarioData {
  email?: string;
  password?: string;
  tipousuarioid?: number;
}

// ============================================
// FUNCIONES DE UTILIDAD
// ============================================

/**
 * Convierte un User a PublicUser (elimina datos sensibles)
 */
export function toPublicUser(user: UserWithPersona): PublicUser {
  return {
    id: user.usuarioid,
    name: `${user.nombres} ${user.apellidos}`.trim(),
    email: user.email,
    usertype: user.nombretipo || user.usertype || 'visitante',
    fecharegistro: user.fecharegistro,
    telefono: user.telefono
  };
}

/**
 * Valida el tipo de usuario
 */
export function isValidUserType(type: string): type is UserType {
  return ['visitante', 'estudiante', 'docente', 'promotor'].includes(type);
}

/**
 * Mapea el tipo de usuario a ID
 */
export function mapUserTypeToId(type: UserType): number {
  const map: Record<UserType, number> = {
    visitante: 1,
    estudiante: 2,
    docente: 3,
    promotor: 4
  };
  return map[type];
}

/**
 * Mapea el ID de tipo de usuario a string
 */
export function mapUserIdToType(id: number): UserType {
  const map: Record<number, UserType> = {
    1: 'visitante',
    2: 'estudiante',
    3: 'docente',
    4: 'promotor'
  };
  return map[id] || 'visitante';
}

// ============================================
// MODELO DE USUARIO (Métodos de Base de Datos)
// ============================================

export class UserModel {
  /**
   * Obtener todos los usuarios con información completa
   * @returns Array de usuarios sin contraseña
   */
  static async findAll(): Promise<UsuarioCompleto[]> {
    const query = `
      SELECT 
        u.usuarioid,
        u.personaid,
        u.tipousuarioid,
        u.email,
        u.fecharegistro,
        p.nombres,
        p.apellidos,
        p.fechanacimiento,
        p.tiposangre,
        p.eps,
        p.generoid,
        p.tipodocumentoid,
        p.numerodocumento,
        p.ciudadid,
        p.empresaid,
        p.telefono,
        p.direccion,
        t.nombretipo
      FROM usuario u
      INNER JOIN persona p ON u.personaid = p.personaid
      INNER JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      ORDER BY u.fecharegistro DESC
    `;
    
    const result: QueryResult<UsuarioCompleto> = await pool.query(query);
    return result.rows;
  }

  /**
   * Obtener usuario por ID con información completa
   * @param usuarioid - ID del usuario
   * @returns Usuario completo o null
   */
  static async findById(usuarioid: number): Promise<UsuarioCompleto | null> {
    const query = `
      SELECT 
        u.usuarioid,
        u.personaid,
        u.tipousuarioid,
        u.email,
        u.fecharegistro,
        p.nombres,
        p.apellidos,
        p.fechanacimiento,
        p.tiposangre,
        p.eps,
        p.generoid,
        p.tipodocumentoid,
        p.numerodocumento,
        p.ciudadid,
        p.empresaid,
        p.telefono,
        p.direccion,
        t.nombretipo
      FROM usuario u
      INNER JOIN persona p ON u.personaid = p.personaid
      INNER JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      WHERE u.usuarioid = $1
    `;
    
    const result: QueryResult<UsuarioCompleto> = await pool.query(query, [usuarioid]);
    return result.rows[0] || null;
  }

  /**
   * Buscar usuario por email (para autenticación)
   * @param email - Email del usuario
   * @returns Usuario con contraseña o null
   */
  static async findByEmail(email: string): Promise<User | null> {
    const query = `
      SELECT 
        usuarioid,
        personaid,
        tipousuarioid,
        email,
        password,
        fecharegistro
      FROM usuario
      WHERE email = $1
    `;
    
    const result: QueryResult<User> = await pool.query(query, [email]);
    return result.rows[0] || null;
  }

  /**
   * Crear nuevo usuario
   * @param data - Datos del usuario
   * @returns Usuario creado sin contraseña
   */
  static async create(data: CreateUsuarioData): Promise<UsuarioSinPassword> {
    const { personaid, tipousuarioid, email, password } = data;
    
    const query = `
      INSERT INTO usuario (personaid, tipousuarioid, email, password, fecharegistro)
      VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
      RETURNING usuarioid, personaid, tipousuarioid, email, fecharegistro
    `;
    
    const result: QueryResult<UsuarioSinPassword> = await pool.query(query, [
      personaid,
      tipousuarioid,
      email,
      password
    ]);
    
    return result.rows[0];
  }

  /**
   * Actualizar usuario
   * @param usuarioid - ID del usuario
   * @param data - Datos a actualizar
   * @returns Usuario actualizado sin contraseña
   */
  static async update(usuarioid: number, data: UpdateUsuarioData): Promise<UsuarioSinPassword | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCounter = 1;

    if (data.email !== undefined) {
      fields.push(`email = $${paramCounter}`);
      values.push(data.email);
      paramCounter++;
    }

    if (data.password !== undefined) {
      fields.push(`password = $${paramCounter}`);
      values.push(data.password);
      paramCounter++;
    }

    if (data.tipousuarioid !== undefined) {
      fields.push(`tipousuarioid = $${paramCounter}`);
      values.push(data.tipousuarioid);
      paramCounter++;
    }

    if (fields.length === 0) {
      throw new Error('No hay campos para actualizar');
    }

    values.push(usuarioid);

    const query = `
      UPDATE usuario
      SET ${fields.join(', ')}
      WHERE usuarioid = $${paramCounter}
      RETURNING usuarioid, personaid, tipousuarioid, email, fecharegistro
    `;

    const result: QueryResult<UsuarioSinPassword> = await pool.query(query, values);
    return result.rows[0] || null;
  }

  /**
   * Eliminar usuario (soft delete recomendado en producción)
   * @param usuarioid - ID del usuario
   * @returns true si se eliminó correctamente
   */
  static async delete(usuarioid: number): Promise<boolean> {
    const query = `
      DELETE FROM usuario
      WHERE usuarioid = $1
      RETURNING usuarioid
    `;
    
    const result: QueryResult = await pool.query(query, [usuarioid]);
    return result.rowCount !== null && result.rowCount > 0;
  }

  /**
   * Verificar si un email ya está registrado
   * @param email - Email a verificar
   * @param excludeUsuarioId - ID de usuario a excluir (para actualizaciones)
   * @returns true si el email existe
   */
  static async emailExists(email: string, excludeUsuarioId?: number): Promise<boolean> {
    let query = 'SELECT usuarioid FROM usuario WHERE email = $1';
    const params: any[] = [email];

    if (excludeUsuarioId) {
      query += ' AND usuarioid != $2';
      params.push(excludeUsuarioId);
    }

    const result: QueryResult = await pool.query(query, params);
    return result.rows.length > 0;
  }

  /**
   * Obtener usuarios por tipo
   * @param tipousuarioid - ID del tipo de usuario
   * @returns Array de usuarios del tipo especificado
   */
  static async findByTipo(tipousuarioid: number): Promise<UsuarioCompleto[]> {
    const query = `
      SELECT 
        u.usuarioid,
        u.personaid,
        u.tipousuarioid,
        u.email,
        u.fecharegistro,
        p.nombres,
        p.apellidos,
        p.fechanacimiento,
        p.tiposangre,
        p.eps,
        p.generoid,
        p.tipodocumentoid,
        p.numerodocumento,
        p.ciudadid,
        p.empresaid,
        p.telefono,
        p.direccion,
        t.nombretipo
      FROM usuario u
      INNER JOIN persona p ON u.personaid = p.personaid
      INNER JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      WHERE u.tipousuarioid = $1
      ORDER BY u.fecharegistro DESC
    `;
    
    const result: QueryResult<UsuarioCompleto> = await pool.query(query, [tipousuarioid]);
    return result.rows;
  }

  /**
   * Contar total de usuarios
   * @returns Total de usuarios
   */
  static async count(): Promise<number> {
    const query = 'SELECT COUNT(*) as total FROM usuario';
    const result: QueryResult<{ total: string }> = await pool.query(query);
    return parseInt(result.rows[0].total, 10);
  }

  /**
   * Obtener usuarios con paginación
   * @param limit - Cantidad de registros
   * @param offset - Registro inicial
   * @returns Array de usuarios
   */
  static async findPaginated(limit: number, offset: number): Promise<UsuarioCompleto[]> {
    const query = `
      SELECT 
        u.usuarioid,
        u.personaid,
        u.tipousuarioid,
        u.email,
        u.fecharegistro,
        p.nombres,
        p.apellidos,
        p.fechanacimiento,
        p.tiposangre,
        p.eps,
        p.generoid,
        p.tipodocumentoid,
        p.numerodocumento,
        p.ciudadid,
        p.empresaid,
        p.telefono,
        p.direccion,
        t.nombretipo
      FROM usuario u
      INNER JOIN persona p ON u.personaid = p.personaid
      INNER JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
      ORDER BY u.fecharegistro DESC
      LIMIT $1 OFFSET $2
    `;
    
    const result: QueryResult<UsuarioCompleto> = await pool.query(query, [limit, offset]);
    return result.rows;
  }
}

// ============================================
// EXPORTS
// ============================================

export default {
  // Funciones de utilidad
  toPublicUser,
  isValidUserType,
  mapUserTypeToId,
  mapUserIdToType,
  
  // Métodos de modelo
  UserModel
};