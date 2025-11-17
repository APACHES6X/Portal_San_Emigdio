export interface IDecodedToken {
  id: number;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  userType: UserType;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type UserType = 'visitante' | 'estudiante' | 'docente' | 'promotor';

export interface VerificationCode {
  id: string;
  code: string;
  userId: string;
  type: 'email' | 'password';
  expiresAt: Date;
  isUsed: boolean;
  createdAt: Date;
}

export interface AuthTokenPayload {
  userId: string;
  userType: UserType;
}

export interface LoginCredentials {
  document: string;
  password: string;
}

export interface RegisterData {
  // Campos personales
  nombres: string;
  apellidos: string;
  fechanacimiento: string;
  tiposangre: string | number;
  eps?: number | string;
  generoid: number | string;
  
  // Documento
  tipodocumentoid: number | string;
  numerodocumento: string;
  
  // Ubicación
  ciudadid: number | string;
  empresaid?: number | string;
  
  // Contacto - NUEVOS CAMPOS
  telefono?: string;
  direccion?: string;
  
  // Cuenta
  email: string;
  password: string;
  tipousuarioid: number | string;
  
  // Campos opcionales del frontend
  name?: string;
  userType?: string;
  fecha_nacimiento?: string;
  tipo_sangre?: string | number;
  eps_id?: number | string;
  genero?: string | number;
  tipo_documento?: string | number;
  numero_documento?: string;
  ciudad_id?: number | string;
  empresa_id?: number | string;
  tipo_usuario_id?: number | string;
}




export interface ResetPasswordData {
  token: string;
  newPassword: string;
}