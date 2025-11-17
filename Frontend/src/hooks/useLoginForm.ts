/**
 * Custom Hook: useLoginForm
 * 
 * Maneja toda la lógica del formulario de login de manera reutilizable
 * 
 * Características:
 * - ✅ Validación en tiempo real
 * - ✅ Manejo de estados (loading, errors, touched)
 * - ✅ Type-safe
 * - ✅ Testeable
 * - ✅ Reutilizable
 */

import { useState, useCallback, useMemo } from 'react';

// ============================================
// TYPES
// ============================================

export interface LoginFormData {
  documento: string;
  password: string;
}

export interface FormErrors {
  documento?: string;
  password?: string;
  general?: string;
}

interface UseLoginFormReturn {
  // Estado del formulario
  formData: LoginFormData;
  errors: FormErrors;
  touched: Record<keyof LoginFormData, boolean>;
  isLoading: boolean;
  
  // Estado computado
  isFormValid: boolean;
  hasErrors: boolean;
  
  // Handlers
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleFieldChange: (name: keyof LoginFormData, value: string | boolean) => void;
  handleBlur: (fieldName: keyof LoginFormData) => void;
  setIsLoading: (loading: boolean) => void;
  setErrors: (errors: FormErrors) => void;
  resetForm: () => void;
  
  // Validación
  validateField: (fieldName: keyof LoginFormData, value: string) => string | undefined;
  validateForm: () => FormErrors;
}

// ============================================
// VALIDATION RULES
// ============================================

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

const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'Campo obligatorio',
} as const;

// ============================================
// VALIDATION FUNCTIONS
// ============================================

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

// ============================================
// HOOK
// ============================================

/**
 * Hook personalizado para manejar el formulario de login
 * 
 * @param initialData - Datos iniciales del formulario (opcional)
 * @returns Objeto con estado y métodos del formulario
 * 
 * @example
 * ```tsx
 * const {
 *   formData,
 *   errors,
 *   isFormValid,
 *   handleInputChange,
 *   handleBlur
 * } = useLoginForm();
 * ```
 */
export const useLoginForm = (
  initialData: LoginFormData = { documento: '', password: '' }
): UseLoginFormReturn => {
  // ============================================
  // STATE
  // ============================================
  
  const [formData, setFormData] = useState<LoginFormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof LoginFormData, boolean>>({
    documento: false,
    password: false,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // ============================================
  // COMPUTED VALUES
  // ============================================

  const hasErrors = useMemo(() => {
    return Object.keys(errors).length > 0;
  }, [errors]);

  const isFormValid = useMemo(() => {
    return (
      formData.documento.trim() !== '' &&
      formData.password !== '' &&
      !hasErrors
    );
  }, [formData, hasErrors]);

  // ============================================
  // VALIDATION METHODS
  // ============================================

  /**
   * Valida un campo específico
   */
  const validateField = useCallback(
    (fieldName: keyof LoginFormData, value: string): string | undefined => {
      if (fieldName === 'documento') {
        return validateDocumento(value);
      }
      if (fieldName === 'password') {
        return validatePassword(value);
      }
      return undefined;
    },
    []
  );

  /**
   * Valida todo el formulario y marca todos los campos como tocados
   */
  const validateFormComplete = useCallback((): FormErrors => {
    // Marcar todos los campos como tocados
    setTouched({
      documento: true,
      password: true,
    });

    const validationErrors: FormErrors = {};

    const documentoError = validateDocumento(formData.documento);
    if (documentoError) {
      validationErrors.documento = documentoError;
    }

    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      validationErrors.password = passwordError;
    }

    return validationErrors;
  }, [formData]);

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Maneja el cambio en los campos del formulario
   * Validación en tiempo real: muestra errores mientras el usuario escribe
   */
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      const { name, value } = e.target;

      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));

      // Validar en tiempo real si el campo ya fue tocado
      if (touched[name as keyof LoginFormData] && value.trim()) {
        // Si hay contenido, validar con reglas específicas
        const error = validateField(name as keyof LoginFormData, value);
        
        setErrors((prev) => {
          const newErrors = { ...prev };
          if (error) {
            newErrors[name as keyof FormErrors] = error;
          } else {
            delete newErrors[name as keyof FormErrors];
          }
          return newErrors;
        });
      } else if (!value.trim() && touched[name as keyof LoginFormData]) {
        // Si el campo está vacío y fue tocado, mostrar mensaje de campo obligatorio
        setErrors((prev) => ({
          ...prev,
          [name]: 'Campo obligatorio',
        }));
      } else {
        // Limpiar error si el usuario está escribiendo por primera vez
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[name as keyof FormErrors];
          return newErrors;
        });
      }
    },
    [touched, validateField]
  );

  /**
   * Maneja el cambio de campos usando el componente Input.tsx optimizado
   * Compatible con la interfaz (name, value) del componente Input
   */
  const handleFieldChange = useCallback(
    (name: keyof LoginFormData, value: string | boolean): void => {
      // Aceptar booleanos (checkboxes) de Input; normalizar a string
      const rawValue = String(value);
      // Si es el campo documento, solo permitir números
      const finalValue = name === 'documento' ? rawValue.replace(/[^0-9]/g, '') : rawValue;
      
      setFormData((prev) => ({
        ...prev,
        [name]: finalValue,
      }));

      // Validar en tiempo real si el campo ya fue tocado
      if (touched[name] && finalValue.trim()) {
        const error = validateField(name, finalValue);
        
        setErrors((prev) => {
          const newErrors = { ...prev };
          if (error) {
            newErrors[name] = error;
          } else {
            delete newErrors[name];
          }
          return newErrors;
        });
      } else if (!finalValue.trim() && touched[name]) {
        setErrors((prev) => ({
          ...prev,
          [name]: 'Campo obligatorio',
        }));
      } else {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[name];
          return newErrors;
        });
      }
    },
    [touched, validateField]
  );

  /**
   * Marca un campo como tocado y valida
   */
  const handleBlur = useCallback(
    (fieldName: keyof LoginFormData): void => {
      setTouched((prev) => ({
        ...prev,
        [fieldName]: true,
      }));

      const error = validateField(fieldName, formData[fieldName]);
      
      setErrors((prev) => {
        const newErrors = { ...prev };
        if (error) {
          newErrors[fieldName] = error;
        } else {
          delete newErrors[fieldName];
        }
        return newErrors;
      });
    },
    [formData, validateField]
  );

  /**
   * Resetea el formulario al estado inicial
   */
  const resetForm = useCallback((): void => {
    setFormData(initialData);
    setErrors({});
    setTouched({
      documento: false,
      password: false,
    });
    setIsLoading(false);
  }, [initialData]);

  // ============================================
  // RETURN
  // ============================================

  return {
    // Estado
    formData,
    errors,
    touched,
    isLoading,
    
    // Computado
    isFormValid,
    hasErrors,
    
    // Handlers
    handleInputChange,
    handleFieldChange,
    handleBlur,
    setIsLoading,
    setErrors,
    resetForm,
    
    // Validación
    validateField,
    validateForm: validateFormComplete,
  };
};

export default useLoginForm;
