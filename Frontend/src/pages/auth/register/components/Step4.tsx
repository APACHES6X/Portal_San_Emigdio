/**
 * @module Step4
 * @description Paso 4 del registro: Cuenta (Email y Contraseña)
 * @version 2.0.0
 * @author Portal CEA San Emigdio
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { StepComponentProps, RegisterFormFields } from '../../../../types/forms';
import { Eye, EyeOff, UserCircle } from 'lucide-react';
import Input from '../../../../components/ui/Input';

// ============================================
// TYPES
// ============================================

/** Requisito de validación de contraseña */
interface PasswordRequirement {
  id: string;
  label: string;
  test: (password: string) => boolean;
}

// ============================================
// CONSTANTS
// ============================================

/** Requisitos de contraseña */
const PASSWORD_REQUIREMENTS: PasswordRequirement[] = [
  { id: 'length', label: 'Al menos 8 caracteres', test: (pwd) => pwd.length >= 8 },
  { id: 'uppercase', label: 'Una letra mayúscula', test: (pwd) => /[A-Z]/.test(pwd) },
  { id: 'number', label: 'Un número (0-9)', test: (pwd) => /[0-9]/.test(pwd) },
  { id: 'special', label: 'Un carácter especial (!@#$%^&*)', test: (pwd) => /[^A-Za-z0-9]/.test(pwd) },
];

// ============================================
// HELPERS
// ============================================

/**
 * Valida si un requisito de contraseña se cumple
 */
const checkRequirement = (requirement: PasswordRequirement, password: string): boolean => {
  return requirement.test(password);
};

/**
 * Wrapper para FormInput onChange
 */
const createFieldChangeHandler = (
  onFieldChange: (name: keyof RegisterFormFields, value: string | boolean) => void
) => {
  return (name: string, value: string | boolean) => {
    onFieldChange(name as keyof RegisterFormFields, value);
  };
};

/**
 * Wrapper para FormInput onBlur
 */
const createFieldBlurHandler = (
  onFieldBlur: (name: keyof RegisterFormFields) => void
) => {
  return (name: string) => {
    onFieldBlur(name as keyof RegisterFormFields);
  };
};

// ============================================
// COMPONENT
// ============================================

const Step4: React.FC<StepComponentProps> = ({
  formState,
  onFieldChange,
  onFieldBlur,
  onTogglePassword,
  onReadyChange
}) => {
  const { data, errors, touched, showPassword } = formState;
  // ============================================
  // EFFECTS - Readiness notification
  // ============================================
  useEffect(() => {
    // Forzar ciclo: primero notificar false, luego true en el siguiente tick
    onReadyChange?.(false);
    setTimeout(() => onReadyChange?.(true), 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ============================================
  // STATE
  // ============================================

  const [localPassword, setLocalPassword] = useState(data.password);
  const isUserTypingPasswordRef = useRef(false);

  // ============================================
  // HANDLERS
  // ============================================

  const handleEmailChange = useMemo(
    () => createFieldChangeHandler(onFieldChange),
    [onFieldChange]
  );

  const handleEmailBlur = useMemo(
    () => createFieldBlurHandler(onFieldBlur),
    [onFieldBlur]
  );

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    isUserTypingPasswordRef.current = true;
    setLocalPassword(e.target.value);
  };

  const handlePasswordBlur = () => {
    isUserTypingPasswordRef.current = false;
    onFieldChange('password', localPassword);
    onFieldBlur('password');
  };

  // ============================================
  // EFFECTS
  // ============================================

  // Sincronizar con valor externo solo cuando NO está escribiendo
  useEffect(() => {
    if (!isUserTypingPasswordRef.current) {
      setLocalPassword(data.password);
    }
  }, [data.password]);

  // ============================================
  // RENDER
  // ============================================

  return (
    <div>
      <h2 className="registerStepTitle">
        <UserCircle className="registerStepIcon" size={20} aria-hidden="true" />
        <span className="h2Content">Cuenta</span>
      </h2>

      {/* Email y Contraseña */}
      <div className="registerInputRow">
        {/* Email */}
        <Input
          name="email"
          value={data.email}
          onChange={handleEmailChange}
          onBlur={handleEmailBlur}
          label="Correo Electrónico"
          type="email"
          required
          maxLength={100}
            error={errors.email}
          showError={touched.email}
            debounceMs={0}
          autoComplete="email"
          styleMode="register"
        />

        {/* Contraseña con Toggle */}
        <div className="registerInputGroup" data-testid="input-group-password">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            id="password"
            value={localPassword}
            onChange={handlePasswordChange}
            onBlur={handlePasswordBlur}
            className={`registerInputField ${touched.password && errors.password ? 'error' : ''}`}
            placeholder=" "
            required
            aria-required="true"
            aria-invalid={touched.password && Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
            data-has-value={Boolean(localPassword && localPassword.trim()) || undefined}
            data-testid="input-password"
            autoComplete="new-password"
          />
          <label htmlFor="password" className="registerInputLabel">
            Contraseña
            <span aria-label="requerido"> *</span>
          </label>

          {/* Toggle Button */}
          <button
            type="button"
            className="registerPasswordToggle"
            onClick={onTogglePassword}
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            tabIndex={0}
            data-testid="toggle-password-visibility"
          >
            {showPassword ? (
              <EyeOff size={22} aria-hidden="true" />
            ) : (
              <Eye size={22} aria-hidden="true" />
            )}
          </button>

          {/* Error Message */}
          {touched.password && errors.password && (
            <span
              id="password-error"
              className={`registerErrorMessage ${errors.password.length > 35 ? 'multiline' : ''}`}
              role="alert"
              data-testid="error-password"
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
              {errors.password}
            </span>
          )}
        </div>

        {/* Confirm password removed by design */}
      </div>

      {/* Requisitos de Contraseña */}
      <div className="registerPasswordRequirements" aria-live="polite">
        <p className="registerRequirementsTitle">La contraseña debe contener:</p>
        <ul className="registerRequirementsList">
          {PASSWORD_REQUIREMENTS.map((req) => (
            <li key={req.id} className={checkRequirement(req, localPassword) ? 'met' : ''}>
              {req.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default React.memo(Step4);