/**
 * Input Component - Reutilizable y Accesible
 * 
 * Componente de input con validación, label flotante y accesibilidad completa
 * 
 * Características:
 * - ✅ Type-safe
 * - ✅ Accesible (WCAG 2.1 AA)
 * - ✅ Label flotante animado
 * - ✅ Validación visual
 * - ✅ Mensajes de error
 * - ✅ Testeable
 */

import React, { forwardRef, InputHTMLAttributes } from 'react';
import styles from '../../styles/auth/login.module.css';

// ============================================
// TYPES
// ============================================

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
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
}

// ============================================
// COMPONENT
// ============================================

/**
 * Componente de Input reutilizable
 * 
 * @example
 * ```tsx
 * <Input
 *   id="email"
 *   name="email"
 *   label="Correo Electrónico"
 *   type="email"
 *   value={email}
 *   onChange={handleChange}
 *   error={errors.email}
 * />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      isLoading = false,
      containerClassName = '',
      id,
      name,
      type = 'text',
      onBlurCapture,
      onBlur,
      ...inputProps
    },
    ref
  ) => {
    // ============================================
    // HANDLERS
    // ============================================
    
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
          type={type}
          id={id}
          name={name}
          className={`${styles.inputField} ${error ? styles.error : ''}`}
          placeholder=" "
          disabled={isLoading}
          aria-required={inputProps.required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          onBlur={handleBlur}
          data-testid={`${name}-input`}
          {...inputProps}
        />
        <label htmlFor={id} className={styles.inputLabel}>
          {label}
        </label>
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

Input.displayName = 'Input';

export default Input;
