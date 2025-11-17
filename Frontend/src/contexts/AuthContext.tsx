/**
 * AuthContext - Gestión centralizada de autenticación
 * @module AuthContext
 * @version 2.0.0
 */

import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';
import type { User, AuthContextValue } from '../types';
import { loginUser, registerUser, logoutUser } from '../services/authService';
import type { RegisterData } from '../services/authService';

// ============================================
// TYPES
// ============================================

interface AuthProviderProps {
  children: ReactNode;
}

// ============================================
// CONTEXT CREATION
// ============================================

const AuthContext = createContext<AuthContextValue | null>(null);

// ============================================
// HOOKS
// ============================================

/**
 * Hook para consumir el contexto de autenticación
 * @throws Error si se usa fuera del AuthProvider
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

// ============================================
// HELPERS
// ============================================

/**
 * Mapea la respuesta de la API al tipo User
 */
const mapApiResponseToUser = (apiUser: any): User => ({
  id: apiUser.id,
  document: apiUser.document || apiUser.numerodocumento || apiUser.email || undefined,
  email: apiUser.email || undefined,
  name: apiUser.name,
  userType: apiUser.role || apiUser.userType || 'visitante',
  createdAt: apiUser.createdAt || new Date().toISOString(),
  updatedAt: apiUser.updatedAt || new Date().toISOString(),
});

/**
 * Guarda usuario y token en localStorage
 */
const persistAuthData = (user: User, token: string): void => {
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('token', token);
};

/**
 * Limpia datos de autenticación del localStorage
 */
const clearAuthData = (): void => {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
};

/**
 * Obtiene el usuario guardado del localStorage
 */
const getStoredUser = (): User | null => {
  try {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    console.error('Error parsing stored user:', error);
    return null;
  }
};

// ============================================
// PROVIDER
// ============================================

export const AuthProvider = ({ children }: AuthProviderProps) => {
  // ============================================
  // STATE
  // ============================================
  
  const [user, setUser] = useState<User | null>(getStoredUser);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Inicia sesión de usuario
   */
  const login = useCallback(async (credentials: { document: string; password: string }) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await loginUser(credentials);
      const userData = mapApiResponseToUser(response.user);
      
      setUser(userData);
      persistAuthData(userData, response.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Registra nuevo usuario
   */
  const register = useCallback(async (data: RegisterData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await registerUser(data);
      const userData = mapApiResponseToUser(response.user);
      
      setUser(userData);
      persistAuthData(userData, response.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrar usuario');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Solicita recuperación de contraseña
   */
  const forgotPassword = useCallback(async (email: string) => {
    setIsLoading(true);
    setError(null);
    try {
      // TODO: Implement forgot password API call
      console.log('Forgot password for:', email);
      // await forgotPasswordService(email);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al enviar correo');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Restablece contraseña con token
   */
  const resetPassword = useCallback(async (data: { token: string; newPassword: string; confirmPassword: string }) => {
    setIsLoading(true);
    setError(null);
    try {
      // TODO: Implement reset password API call
      console.log('Reset password with token:', data.token);
      // await resetPasswordService(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al restablecer contraseña');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Cierra sesión de usuario
   */
  const logout = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      await logoutUser();
      setUser(null);
      clearAuthData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cerrar sesión');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Limpia el error actual
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // ============================================
  // CONTEXT VALUE
  // ============================================

  const value = useMemo(() => ({
    user,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    register,
    forgotPassword,
    resetPassword,
    logout,
    clearError,
  }), [user, isLoading, error, login, register, forgotPassword, resetPassword, logout, clearError]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;