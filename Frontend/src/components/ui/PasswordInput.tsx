/**
 * PasswordInput Component - Input especializado para contraseñas
 * 
 * Componente con toggle de visibilidad y validación
 * 
 * Características:
 * - ✅ Toggle show/hide password
 * - ✅ Accesible
 * - ✅ Validación visual
 * - ✅ Type-safe
 */

import React, { forwardRef, useState, useCallback, InputHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import styles from '../../styles/auth/login.module.css';

// ============================================
// TYPES
// ============================================

export interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> {
  /** Etiqueta del campo */
  label: string;
  
  /** Mensaje de error (si existe) */
  error?: string;
  
  /** Estado de carga */
  isLoading?: boolean;
  
  /** Clase CSS personalizada para el contenedor */
  containerClassName?: string;
  
  /** ID único del campo (requerido para accesibilidad) */
  id: string;
  
  /** Nombre del campo */
  name: string;
  
  /** Callback cuando el campo pierde el foco */
  onBlurCapture?: () => void;
  
  /** Mostrar contraseña por defecto */
  defaultVisible?: boolean;
}

// ============================================
// COMPONENT
// ============================================

/**
 * Componente de Input para contraseñas con toggle de visibilidad
 * 
 * @example
 * ```tsx
 * <PasswordInput
 *   id="password"
 *   name="password"
 *   label="Contraseña"
 *   value={password}
 *   onChange={handleChange}
 *   error={errors.password}
 * />
 * ```
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      label,
      error,
      isLoading = false,
      containerClassName = '',
      id,
      name,
      onBlurCapture,
      onBlur,
      defaultVisible = false,
      ...inputProps
    },
    ref
  ) => {
    // ============================================
    // STATE
    // ============================================
    
    const [showPassword, setShowPassword] = useState<boolean>(defaultVisible);

    // ============================================
    // HANDLERS
    // ============================================
    
    const togglePasswordVisibility = useCallback((): void => {
      setShowPassword((prev) => !prev);
    }, []);
    
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      onBlur?.(e);
      onBlurCapture?.();
    };

    // ============================================
    // RENDER
    // ============================================
    
    return (
      <div className={`${styles.inputGroup} ${containerClassName}`}>
        <input
          ref={ref}
          type={showPassword ? 'text' : 'password'}
          id={id}
          name={name}
          className={`${styles.inputField} ${error ? styles.error : ''}`}
          placeholder=" "
          disabled={isLoading}
          aria-required={inputProps.required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          autoComplete="current-password"
          onBlur={handleBlur}
          data-testid={`${name}-input`}
          {...inputProps}
        />
        <label htmlFor={id} className={styles.inputLabel}>
          {label}
        </label>
        <button
          type="button"
          className={styles.passwordToggle}
          onClick={togglePasswordVisibility}
          disabled={isLoading}
          aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          aria-pressed={showPassword}
          aria-controls={id}
          data-testid="password-toggle"
        >
          {showPassword ? (
            <EyeOff size={20} aria-hidden="true" />
          ) : (
            <Eye size={20} aria-hidden="true" />
          )}
        </button>
        {error && (
          <div
            id={`${id}-error`}
            className={styles.errorMessage}
            role="alert"
            data-testid={`${name}-error`}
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
            <span>{error}</span>
          </div>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;
