import { useState, useCallback, useRef, useEffect } from 'react';
import { z } from 'zod';

/**
 * Hook genérico para manejar formularios de registro
 * @template T Tipo de datos del formulario
 * @template S Tipo del schema de validación
 */
export const useRegisterForm = <T extends Record<string, any>, S extends z.ZodType<T>>(
  initialData: T,
  validationSchema: S,
  storageKey: string
) => {
  // Estados principales
  const [formData, setFormData] = useState<T>(() => {
    const savedData = sessionStorage.getItem(storageKey);
    return savedData ? JSON.parse(savedData) : initialData;
  });

  const [currentStep, setCurrentStep] = useState(() => {
    const savedStep = sessionStorage.getItem(`${storageKey}_step`);
    return savedStep ? parseInt(savedStep, 10) : 1;
  });

  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touchedFields, setTouchedFields] = useState<Partial<Record<keyof T, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  // Referencias para throttling
  const validationTimeoutRef = useRef<Partial<Record<keyof T, NodeJS.Timeout>>>({});
  const inputThrottleRef = useRef<Partial<Record<keyof T, NodeJS.Timeout>>>({});
  const inputPendingValueRef = useRef<Partial<T>>({});
  const isFromPopStateRef = useRef(false);

  // Limpiar datos guardados
  const clearSavedData = useCallback(() => {
    try {
      Object.values(validationTimeoutRef.current).forEach(timeout => {
        if (timeout) clearTimeout(timeout);
      });
      Object.values(inputThrottleRef.current).forEach(timeout => {
        if (timeout) clearTimeout(timeout);
      });

      sessionStorage.removeItem(`${storageKey}_step`);
      sessionStorage.removeItem(storageKey);

      validationTimeoutRef.current = {};
      inputThrottleRef.current = {};
      inputPendingValueRef.current = {};

      window.dispatchEvent(new CustomEvent('registrationDataCleared'));
    } catch (error) {
      console.error('Error clearing registration data:', error);
    }
  }, [storageKey]);

  // Validación de campo individual
  const validateField = useCallback((
    fieldName: keyof T,
    value: string
  ): string => {
    try {
      const testData = {
        ...formData,
        [fieldName]: value
      };

      const result = validationSchema.safeParse(testData);

      if (!result.success) {
        const fieldError = result.error.issues.find(issue => issue.path[0] === fieldName);
        return fieldError?.message || '';
      }

      return '';
    } catch (error) {
      console.error(`Error validating field ${String(fieldName)}:`, error);
      return 'Error de validación';
    }
  }, [formData, validationSchema]);

  // Manejo de cambios en inputs
  const handleChange = useCallback((name: keyof T, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    setTouchedFields(prev => ({
      ...prev,
      [name]: true
    }));

    // Validación throttled
    if (validationTimeoutRef.current[name]) {
      clearTimeout(validationTimeoutRef.current[name]);
    }

    validationTimeoutRef.current[name] = setTimeout(() => {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }, 300);
  }, [validateField]);

  // Manejo de blur en campos
  const handleBlur = useCallback((name: keyof T) => {
    setTouchedFields(prev => ({
      ...prev,
      [name]: true
    }));

    const value = formData[name] as string;
    const error = validateField(name, value);

    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  }, [formData, validateField]);

  // Navegación entre pasos
  const handleNext = useCallback(() => {
    setDirection('next');
    setCurrentStep(prev => prev + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection('prev');
    setCurrentStep(prev => prev - 1);
  }, []);

  // Persistencia en sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(`${storageKey}_step`, currentStep.toString());
      sessionStorage.setItem(storageKey, JSON.stringify(formData));
    } catch (error) {
      console.error('Error saving form state:', error);
    }
  }, [currentStep, formData, storageKey]);

  // Navegación del historial
  useEffect(() => {
    const handlePopState = () => {
      isFromPopStateRef.current = true;
      const savedStep = sessionStorage.getItem(`${storageKey}_step`);
      if (savedStep) {
        setCurrentStep(parseInt(savedStep, 10));
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [storageKey]);

  return {
    formData,
    setFormData,
    currentStep,
    setCurrentStep,
    errors,
    setErrors,
    touchedFields,
    setTouchedFields,
    isSubmitting,
    setIsSubmitting,
    direction,
    handleChange,
    handleBlur,
    handleNext,
    handlePrev,
    clearSavedData,
    validateField
  };
};
