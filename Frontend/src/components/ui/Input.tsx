import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';

/**
 * Input Component - UNIFIED VERSION 2025+
 * 
 * Componente de input unificado que combina las mejores características:
 * - Debounce automático (300ms) para sincronización suave
 * - Soporte para estilos register.css y Tailwind
 * - Estado local para evitar re-renders del padre
 * - Floating labels compatibles
 * - Validación y errores visuales
 * - Genérico para compatibilidad con diferentes sistemas de tipos
 * 
 * @module Input
 * @version 2.0.0
 * 
 * @example
 * // Uso básico con estilos register
 * <Input
 *   name="email"
 *   value={formData.email}
 *   onChange={(name, value) => setFormData(prev => ({ ...prev, [name]: value }))}
 *   onBlur={(name) => validateField(name)}
 *   label="Correo Electrónico"
 *   type="email"
 *   required
 *   styleMode="register"
 * />
 * 
 * @example
 * // Uso con Tailwind CSS (ForgotPassword, etc.)
 * <Input
 *   name="email"
 *   value={email}
 *   onChange={(name, value) => setEmail(value)}
 *   onBlur={() => {}}
 *   type="email"
 *   placeholder="tu@email.com"
 *   error={errors.email}
 *   showError={true}
 *   styleMode="tailwind"
 * />
 * 
 * @example
 * // Con validación y errores
 * <Input
 *   name="password"
 *   value={password}
 *   onChange={handleChange}
 *   onBlur={handleBlur}
 *   label="Contraseña"
 *   type="password"
 *   required
 *   maxLength={50}
 *   error={errors.password}
 *   showError={touched.password}
 *   autoComplete="current-password"
 *   styleMode="register"
 * />
 */

interface InputProps<TName extends string = string> {
  name: TName;
  value: string;
  onChange: (name: TName, value: string | boolean) => void;
  onBlur: (name: TName) => void;
  label?: string;
  type?: 'text' | 'email' | 'tel' | 'password';
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  error?: string;
  showError?: boolean;
  autoComplete?: string;
  inputClassName?: string;
  // Estilos: 'register' usa registerForm.css, 'tailwind' usa clases Tailwind, 'custom' solo renderiza input
  styleMode?: 'register' | 'tailwind' | 'custom';
  // Debounce en milisegundos (default 300ms, 0 para desactivar)
  debounceMs?: number;
}

const Input = <TName extends string = string>({
  name,
  value: externalValue,
  onChange,
  onBlur,
  label,
  type = 'text',
  placeholder = ' ',
  required = false,
  maxLength,
  error,
  showError = false,
  autoComplete,
  inputClassName,
  styleMode = 'register',
  debounceMs = 300,
}: InputProps<TName>) => {
  // Estado local para el valor del input (evita re-renders del padre)
  const [localValue, setLocalValue] = useState(externalValue);
  const isUserTypingRef = useRef(false);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sincronizar con el valor externo solo cuando NO está escribiendo
  useEffect(() => {
    if (!isUserTypingRef.current) {
      setLocalValue(externalValue);
    }
  }, [externalValue]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    isUserTypingRef.current = true;
    setLocalValue(newValue);
    
    // Actualizar estado padre con debounce (configurable) para mantener sincronización
    // sin causar re-renders excesivos. Si debounceMs es 0, actualiza inmediatamente
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    
    if (debounceMs === 0) {
      onChange(name, newValue);
    } else {
      debounceTimeoutRef.current = setTimeout(() => {
        onChange(name, newValue);
      }, debounceMs);
    }
  }, [name, onChange, debounceMs]);

  const handleBlur = useCallback(() => {
    isUserTypingRef.current = false;
    
    // Cancelar debounce pendiente
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
      debounceTimeoutRef.current = null;
    }
    
    // Actualizar el estado global inmediatamente en blur
    onChange(name, localValue);
    onBlur(name);
  }, [name, localValue, onChange, onBlur]);
  
  // Limpiar timeout al desmontar
  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  const hasValue = useMemo(
    () => Boolean(localValue && String(localValue).trim() !== ''),
    [localValue]
  );

  // Render con modo custom (solo input, sin wrappers - para Login que tiene su propio layout)
  if (styleMode === 'custom') {
    return (
      <input
        type={type}
        name={name}
        id={name}
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
        className={inputClassName || ''}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        autoComplete={autoComplete}
        aria-required={required}
        aria-invalid={showError && Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        data-testid={`input-${name}`}
      />
    );
  }

  // Render con estilos de register.css
  if (styleMode === 'register') {
    return (
      <div className="registerInputGroup" data-testid={`input-group-${name}`}>
        <input
          type={type}
          name={name}
          id={name}
          value={localValue}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`registerInputField ${inputClassName || ''} ${showError && error ? 'error' : ''}`}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
          autoComplete={autoComplete}
          aria-required={required}
          aria-invalid={showError && Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          data-has-value={hasValue || undefined}
          data-testid={`input-${name}`}
        />
        {label && (
          <label htmlFor={name} className="registerInputLabel">
            {label}
            {required && <span aria-label="requerido"> *</span>}
          </label>
        )}

        {showError && error && (
          <span
            id={`${name}-error`}
            className={`registerErrorMessage ${error.length > 35 ? 'multiline' : ''}`}
            role="alert"
            data-testid={`error-${name}`}
          >
            <svg
              className="registerErrorIcon"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="8" cy="8" r="7" fill="#d32f2f" />
              <path d="M8 4V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="11.5" r="0.75" fill="white" />
            </svg>
            {error}
          </span>
        )}
      </div>
    );
  }

  // Render con estilos Tailwind (para ForgotPassword, etc.)
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        name={name}
        id={name}
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
        className={`
          w-full
          px-4
          py-2
          rounded-lg
          border
          border-gray-300
          focus:outline-none
          focus:ring-2
          focus:ring-primary/50
          focus:border-primary
          transition
          duration-200
          disabled:opacity-50
          disabled:cursor-not-allowed
          ${error ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : ''}
          ${inputClassName || ''}
        `}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        autoComplete={autoComplete}
        aria-required={required}
        aria-invalid={showError && Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        data-testid={`input-${name}`}
      />
      {showError && error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-500" role="alert" data-testid={`error-${name}`}>
          {error}
        </p>
      )}
    </div>
  );
};

Input.displayName = 'Input';

// Memoización del componente para prevenir re-renders innecesarios
// El tipo se preserva gracias a 'as typeof Input'
export default React.memo(Input) as typeof Input;