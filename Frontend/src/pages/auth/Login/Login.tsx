/**
 * @module Login
 * @description Página de inicio de sesión con validación y manejo de errores
 * @version 2.0.0
 * @author Portal CEA San Emigdio
 */

import React, { FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, EyeOff } from 'lucide-react';
import Logo from '@/assets/images/Logo_San_Emigdio.png';
import { useLoginForm } from '@/hooks/useLoginForm';
import Input from '@/components/ui/Input';
import logger from '@/utils/logger';
import '@/pages/auth/Login/styles/login.css';

// ============================================
// TYPES & INTERFACES
// ============================================

/** Estado del formulario de login */
interface LoginFormState {
  documento: string;
  password: string;
}

/** Errores de validación por campo */
interface FormErrors {
  documento?: string;
  password?: string;
  general?: string;
}

/** Props del componente (preparado para extensibilidad) */
interface LoginProps {
  onSuccess?: () => void;
  redirectPath?: string;
}

// ============================================
// CONSTANTS & VALIDATION
// ============================================

/** Reglas de validación del formulario */
const VALIDATION_RULES = {
  documento: {
    minLength: 6,
    maxLength: 15,
    pattern: /^[0-9]+$/,
    message: '6 a 15 dígitos',
  },
  password: {
    minLength: 8,
    message: 'Mínimo 8 caracteres',
  },
} as const;

/** Mensajes de error predefinidos */
const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'Campo obligatorio',
  INVALID_CREDENTIALS: 'Documento o contraseña incorrectos',
  NETWORK_ERROR: 'Error de conexión. Intenta nuevamente',
  UNKNOWN_ERROR: 'Ha ocurrido un error. Intenta más tarde',
} as const;

// ============================================
// VALIDATION FUNCTIONS
// ============================================

/**
 * Valida el campo de documento
 * @param documento - Número de documento a validar
 * @returns Mensaje de error o undefined si es válido
 */
const validateDocumento = (documento: string): string | undefined => {
  if (!documento.trim()) {
    return ERROR_MESSAGES.REQUIRED_FIELD;
  }

  const { minLength, maxLength, pattern, message } = VALIDATION_RULES.documento;

  if (documento.length < minLength || documento.length > maxLength) {
    return message;
  }

  if (!pattern.test(documento)) {
    return message;
  }

  return undefined;
};

/**
 * Valida el campo de contraseña
 * @param password - Contraseña a validar
 * @returns Mensaje de error o undefined si es válido
 */
const validatePassword = (password: string): string | undefined => {
  if (!password) {
    return ERROR_MESSAGES.REQUIRED_FIELD;
  }

  const { minLength, message } = VALIDATION_RULES.password;

  if (password.length < minLength) {
    return message;
  }

  return undefined;
};

/**
 * Valida todo el formulario
 * @param formData - Datos del formulario
 * @returns Objeto con errores por campo
 */
const validateForm = (formData: LoginFormState): FormErrors => {
  const errors: FormErrors = {};

  const documentoError = validateDocumento(formData.documento);
  if (documentoError) {
    errors.documento = documentoError;
  }

  const passwordError = validatePassword(formData.password);
  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
};

// ============================================
// MAIN COMPONENT
// ============================================

/**
 * Componente de inicio de sesión
 * @component
 * @example
 * <Login onSuccess={() => console.log('Login exitoso')} />
 */
const Login: React.FC<LoginProps> = ({ onSuccess, redirectPath = '/' }) => {
  // ============================================
  // HOOKS
  // ============================================
  const navigate = useNavigate();
  const { login, user, isLoading: authLoading } = useAuth();
  
  // Custom hook para manejar toda la lógica del formulario
  const {
    formData,
    errors,
    touched,
    isLoading,
    isFormValid,
    handleInputChange,
    handleFieldChange,
    handleBlur,
    setIsLoading,
    setErrors,
    validateForm: validateFormHook,
  } = useLoginForm();

  // Estado local solo para UI (toggle de contraseña)
  const [showPassword, setShowPassword] = React.useState<boolean>(false);

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Toggle de visibilidad de contraseña
   */
  const togglePasswordVisibility = React.useCallback((): void => {
    setShowPassword((prev: boolean) => !prev);
  }, []);

  /**
   * Maneja el envío del formulario
   */
  const handleSubmit = React.useCallback(
    async (e: FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      if (isLoading || authLoading) return;
      // Validar formulario completo y marcar todos los campos como tocados
      const validationErrors = validateFormHook();
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
      setIsLoading(true);
      setErrors({});
      try {
        await login({
          document: formData.documento,
          password: formData.password
        });
        // El navigate se hace en useEffect cuando user cambia
        logger.log('Login exitoso');
        onSuccess?.();
      } catch (error) {
        let errorMessage: string = ERROR_MESSAGES.UNKNOWN_ERROR;
        if (error instanceof Error) {
          if (error.message.includes('credentials') || error.message.includes('no encontrado') || error.message.includes('incorrecta')) {
            errorMessage = ERROR_MESSAGES.INVALID_CREDENTIALS;
          } else if (error.message.includes('network') || error.message.includes('ERR_NETWORK')) {
            errorMessage = ERROR_MESSAGES.NETWORK_ERROR;
          } else {
            errorMessage = error.message;
          }
        }
        setErrors({ general: errorMessage });
      } finally {
        setIsLoading(false);
      }
    },
    [formData, login, authLoading, onSuccess, validateFormHook, setErrors, setIsLoading, isLoading]
  );

  // Navegar solo cuando el usuario esté presente (login exitoso)
  useEffect(() => {
    if (user) {
      navigate(redirectPath, { replace: true });
    }
  }, [user, navigate, redirectPath]);

  /**
   * Navega a recuperación de contraseña
   */
  const handleForgotPassword = React.useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>): void => {
      e.preventDefault();
      navigate('/forgot-password');
    },
    [navigate]
  );

  /**
   * Navega a registro
   */
  const handleRegister = React.useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>): void => {
      e.preventDefault();
      navigate('/register');
    },
    [navigate]
  );

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="loginContainer" data-testid="login-container">
      {/* Skip link removed per design — access via keyboard can use headings/ARIA */}

      <div className="loginWrapper">
        <div className="loginCard" role="main" aria-labelledby="login-title">
          {/* Header */}
          <header className="loginHeader">
            <div className="loginLogoContainer">
              <img
                src={Logo}
                alt="Logo Parque San Emigdio"
                loading="lazy"
                className="loginLogo"
                width={130}
                height={130}
              />
            </div>
            <h1 id="login-title" className="loginTitle">
              Iniciar Sesión
            </h1>
            <p className="loginSubtitle">Accede a tu cuenta del Parque San Emigdio</p>
          </header>

          {/* Formulario */}
          <form
            id="login-form"
            className="loginForm"
            onSubmit={handleSubmit}
            noValidate
            aria-describedby={errors.general ? 'form-error' : undefined}
            data-testid="form-login"
          >
            {/* Error general del formulario */}
            {errors.general && (
              <div
                id="form-error"
                className="loginErrorMessage"
                role="alert"
                aria-live="assertive"
                data-testid="error-general"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  {/* Círculo rojo relleno */}
                  <circle cx="8" cy="8" r="7" fill="#d32f2f" />
                  {/* Línea vertical (exclamación) */}
                  <path d="M8 4V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  {/* Punto inferior (exclamación) */}
                  <circle cx="8" cy="11.5" r="0.75" fill="white" />
                </svg>
                {errors.general}
              </div>
            )}

            {/* Campo Documento */}
            <div className="loginInputGroup">
              <Input
                name="documento"
                value={formData.documento}
                onChange={handleFieldChange}
                onBlur={handleBlur}
                type="text"
                placeholder=" "
                required
                maxLength={15}
                error={errors.documento}
                showError={touched.documento}
                autoComplete="username"
                inputClassName={`loginInputField ${errors.documento && touched.documento ? 'error' : ''}`}
                styleMode="custom"
                debounceMs={0}
              />
              <label htmlFor="documento" className="loginInputLabel">
                Número de Documento
              </label>
              {touched.documento && errors.documento && (
                <div
                  id="documento-error"
                  className="loginErrorMessage"
                  role="alert"
                  data-testid="error-documento"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    {/* Círculo rojo relleno */}
                    <circle cx="8" cy="8" r="7" fill="#d32f2f" />
                    {/* Línea vertical (exclamación) */}
                    <path d="M8 4V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    {/* Punto inferior (exclamación) */}
                    <circle cx="8" cy="11.5" r="0.75" fill="white" />
                  </svg>
                  {errors.documento}
                </div>
              )}
            </div>

            {/* Campo Contraseña */}
            <div className="loginInputGroup">
              <Input
                name="password"
                value={formData.password}
                onChange={handleFieldChange}
                onBlur={handleBlur}
                type={showPassword ? 'text' : 'password'}
                placeholder=" "
                required
                maxLength={50}
                error={errors.password}
                showError={touched.password}
                autoComplete="current-password"
                inputClassName={`loginInputField ${errors.password && touched.password ? 'error' : ''}`}
                styleMode="custom"
                debounceMs={0}
              />
              <label htmlFor="password" className="loginInputLabel">
                Contraseña
              </label>
              <button
                type="button"
                className="loginPasswordToggle"
                onClick={togglePasswordVisibility}
                disabled={isLoading}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                aria-pressed={showPassword}
                data-testid="btn-toggle-password"
              >
                {showPassword ? (
                  <EyeOff size={24} aria-hidden="true" />
                ) : (
                  <Eye size={24} aria-hidden="true" />
                )}
              </button>
              {touched.password && errors.password && (
                <div
                  id="password-error"
                  className="loginErrorMessage"
                  role="alert"
                  data-testid="error-password"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    {/* Círculo rojo relleno */}
                    <circle cx="8" cy="8" r="7" fill="#d32f2f" />
                    {/* Línea vertical (exclamación) */}
                    <path d="M8 4V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    {/* Punto inferior (exclamación) */}
                    <circle cx="8" cy="11.5" r="0.75" fill="white" />
                  </svg>
                  {errors.password}
                </div>
              )}
            </div>

            {/* Link de contraseña olvidada */}
            <div className="loginLinks">
              <a
                href="/forgot-password"
                onClick={handleForgotPassword}
                aria-label="Recuperar contraseña olvidada"
                data-testid="link-forgot-password"
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            {/* Link de registro */}
            <div className="loginLinks">
              <span>¿Nuevo en el Parque? </span>
              <a
                href="/register"
                onClick={handleRegister}
                aria-label="Crear nueva cuenta"
                data-testid="link-register"
              >
                Regístrate aquí
              </a>
            </div>

            {/* Botón de submit - SIEMPRE ACTIVO */}
            <button
              className="loginSubmitButton"
              type="submit"
              aria-busy={isLoading}
              data-testid="btn-submit"
            >
              <span>Iniciar sesión</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// Memo para optimización de re-renders
export default React.memo(Login);