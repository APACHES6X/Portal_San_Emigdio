import api from './api';
import { AuthResponse, LoginCredentials, BaseUser } from '../types';

export interface RegisterData extends Omit<BaseUser, 'id'> {
  password: string;
}

export const loginUser = async ({ email, password }: LoginCredentials): Promise<AuthResponse> => {
  try {
    const response = await api.post<{ status: string; data: AuthResponse }>('/auth/login', { email, password });

    // Extract data from the response wrapper
    const authData = response.data.data || response.data;

    // ✅ Solo guardamos información básica del usuario (SIN token)
    // El token está en una cookie HTTP-only segura
    if (authData && authData.user) {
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
    
    // ✅ Solo guardamos información básica del usuario (SIN token)
    // El token está en una cookie HTTP-only segura
    if (authData && authData.user) {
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

export const logoutUser = async (): Promise<void> => {
  try {
    await api.post('/auth/logout');
    // Limpiar datos locales
    localStorage.removeItem('user');
  } catch (error) {
    // Limpiar datos locales aunque falle la petición
    localStorage.removeItem('user');
    if (error instanceof Error) {
      throw new Error(`Error al cerrar sesión: ${error.message}`);
    }
    throw new Error('Error desconocido al cerrar sesión');
  }
};

export const checkAuth = async (): Promise<AuthResponse> => {
  try {
    const response = await api.get<{ status: string; data: AuthResponse }>('/auth/me');
    const authData = response.data.data || response.data;
    
    // Actualizar datos del usuario en localStorage
    if (authData && authData.user) {
      localStorage.setItem('user', JSON.stringify(authData.user));
    }
    
    return authData;
  } catch (error) {
    // Si falla, limpiar datos locales
    localStorage.removeItem('user');
    throw error;
  }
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