import api from './api';
import { AuthResponse, LoginCredentials, BaseUser } from '../types';

export interface RegisterData extends Omit<BaseUser, 'id'> {
  password: string;
}

export const loginUser = async ({ document, password }: LoginCredentials): Promise<AuthResponse> => {
  try {
    const response = await api.post<{ status: string; data: AuthResponse }>('/auth/login', { document, password });

    // Extract data from the response wrapper
    const authData = response.data.data || response.data;

    // Limpiar datos antiguos antes de guardar los nuevos
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    if (authData && authData.token) {
      localStorage.setItem('token', authData.token);
      localStorage.setItem('user', JSON.stringify(authData.user));
    }

    return authData;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Error al iniciar sesión: ${error.message}`);
    }
    throw new Error('Error desconocido al iniciar sesión');
  }
};


export const registerUser = async (userData: RegisterData): Promise<AuthResponse> => {
  try {
    const response = await api.post<{ status: string; data: AuthResponse }>('/auth/register', userData);
    
    // Extract data from the response wrapper
    const authData = response.data.data || response.data;
    
    // Limpiar datos antiguos antes de guardar los nuevos
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    if (authData && authData.token) {
      localStorage.setItem('token', authData.token);
      localStorage.setItem('user', JSON.stringify(authData.user));
    }
    
    return authData;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Error al registrar usuario: ${error.message}`);
    }
    throw new Error('Error desconocido al registrar usuario');
  }
};

// Logout solo limpia el frontend, no llama al backend
export const logoutUser = async (): Promise<void> => {
  // No hacer nada, la limpieza es local
};

export const forgotPassword = async (email: string): Promise<void> => {
  try {
    await api.post('/auth/forgot-password', { email });
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Error al solicitar recuperación de contraseña: ${error.message}`);
    }
    throw new Error('Error desconocido al solicitar recuperación de contraseña');
  }
};

export const resetPassword = async (token: string, newPassword: string): Promise<void> => {
  try {
    await api.post('/auth/reset-password', { token, newPassword });
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Error al restablecer contraseña: ${error.message}`);
    }
    throw new Error('Error desconocido al restablecer contraseña');
  }
};

export const verifyEmail = async (token: string): Promise<void> => {
  try {
    await api.post('/auth/verify-email', { token });
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Error al verificar email: ${error.message}`);
    }
    throw new Error('Error desconocido al verificar email');
  }
};

export const refreshToken = async (): Promise<{ token: string }> => {
  try {
    const response = await api.post<{ token: string }>('/auth/refresh-token');
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Error al refrescar token: ${error.message}`);
    }
    throw new Error('Error desconocido al refrescar token');
  }
};