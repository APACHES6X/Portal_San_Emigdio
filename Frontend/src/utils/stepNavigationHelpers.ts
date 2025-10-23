/**
 * Step Navigation Helpers - ELITE PRODUCTION VERSION 2025+
 * 
 * Utilidades y helpers para navegación entre pasos en formularios multi-paso.
 * Funciones puras y reutilizables para validación, cálculos y transformaciones.
 * 
 * @module stepNavigationHelpers
 * @version 1.0.0
 * @author Sistema CEA San Emigdio
 */

import type { StepDirection } from '../hooks/useStepNavigation';

// ============================================
// TYPES & INTERFACES
// ============================================

/**
 * Información de un paso específico
 */
export interface StepInfo {
  /** Número del paso (1-indexed) */
  number: number;
  
  /** Título del paso */
  title: string;
  
  /** Descripción opcional */
  description?: string;
  
  /** Si el paso está completado */
  isCompleted: boolean;
  
  /** Si el paso es el actual */
  isCurrent: boolean;
  
  /** Si el paso es accesible */
  isAccessible: boolean;
}

/**
 * Configuración de validación por paso
 */
export interface StepValidationConfig {
  /** Campos requeridos para este paso */
  requiredFields: string[];
  
  /** Función de validación personalizada */
  customValidator?: (data: any) => boolean;
  
  /** Mensaje de error personalizado */
  errorMessage?: string;
}

/**
 * Configuración de pasos para un formulario
 */
export interface FormStepsConfig {
  /** Configuración de validación por paso */
  validation: Record<number, StepValidationConfig>;
  
  /** Títulos de los pasos */
  titles: string[];
  
  /** Descripciones opcionales */
  descriptions?: string[];
}

// ============================================
// VALIDATION HELPERS
// ============================================

/**
 * Validar si un paso específico está completo
 * 
 * @param stepNumber - Número del paso a validar
 * @param formData - Datos del formulario
 * @param config - Configuración de validación
 * @returns true si el paso es válido
 */
export const validateStep = (
  stepNumber: number,
  formData: Record<string, any>,
  config: StepValidationConfig
): boolean => {
  const { requiredFields, customValidator } = config;
  
  // Validar campos requeridos
  const hasRequiredFields = requiredFields.every(field => {
    const value = formData[field];
    return value !== undefined && value !== null && String(value).trim() !== '';
  });
  
  if (!hasRequiredFields) {
    return false;
  }
  
  // Validación personalizada
  if (customValidator) {
    return customValidator(formData);
  }
  
  return true;
};

/**
 * Obtener campos faltantes en un paso
 * 
 * @param stepNumber - Número del paso
 * @param formData - Datos del formulario
 * @param config - Configuración de validación
 * @returns Array de campos faltantes
 */
export const getMissingFields = (
  stepNumber: number,
  formData: Record<string, any>,
  config: StepValidationConfig
): string[] => {
  return config.requiredFields.filter(field => {
    const value = formData[field];
    return value === undefined || value === null || String(value).trim() === '';
  });
};

/**
 * Validar múltiples pasos
 * 
 * @param formData - Datos del formulario
 * @param stepsConfig - Configuración de pasos
 * @param upToStep - Validar hasta este paso (opcional)
 * @returns Objeto con resultados de validación
 */
export const validateMultipleSteps = (
  formData: Record<string, any>,
  stepsConfig: FormStepsConfig,
  upToStep?: number
) => {
  const results: Record<number, boolean> = {};
  const errors: Record<number, string[]> = {};
  
  const maxStep = upToStep || Object.keys(stepsConfig.validation).length;
  
  for (let step = 1; step <= maxStep; step++) {
    const config = stepsConfig.validation[step];
    if (config) {
      results[step] = validateStep(step, formData, config);
      if (!results[step]) {
        errors[step] = getMissingFields(step, formData, config);
      }
    }
  }
  
  return { results, errors };
};

// ============================================
// PROGRESS HELPERS
// ============================================

/**
 * Calcular progreso basado en pasos completados
 * 
 * @param currentStep - Paso actual
 * @param totalSteps - Total de pasos
 * @param completedSteps - Pasos completados (opcional)
 * @returns Progreso como porcentaje (0-100)
 */
export const calculateProgress = (
  currentStep: number,
  totalSteps: number,
  completedSteps?: number[]
): number => {
  if (completedSteps) {
    return (completedSteps.length / totalSteps) * 100;
  }
  
  return ((currentStep - 1) / (totalSteps - 1)) * 100;
};

/**
 * Obtener información detallada de todos los pasos
 * 
 * @param currentStep - Paso actual
 * @param totalSteps - Total de pasos
 * @param titles - Títulos de los pasos
 * @param completedSteps - Pasos completados
 * @param descriptions - Descripciones opcionales
 * @returns Array con información de cada paso
 */
export const getStepsInfo = (
  currentStep: number,
  totalSteps: number,
  titles: string[],
  completedSteps: number[] = [],
  descriptions?: string[]
): StepInfo[] => {
  return Array.from({ length: totalSteps }, (_, index) => {
    const stepNumber = index + 1;
    
    return {
      number: stepNumber,
      title: titles[index] || `Paso ${stepNumber}`,
      description: descriptions?.[index],
      isCompleted: completedSteps.includes(stepNumber),
      isCurrent: stepNumber === currentStep,
      isAccessible: stepNumber <= currentStep || completedSteps.includes(stepNumber),
    };
  });
};

// ============================================
// NAVIGATION HELPERS
// ============================================

/**
 * Determinar si se puede navegar a un paso específico
 * 
 * @param targetStep - Paso objetivo
 * @param currentStep - Paso actual
 * @param completedSteps - Pasos completados
 * @param allowSkipping - Permitir saltar pasos
 * @returns true si se puede navegar
 */
export const canNavigateToStep = (
  targetStep: number,
  currentStep: number,
  completedSteps: number[] = [],
  allowSkipping: boolean = false
): boolean => {
  // No se puede navegar al mismo paso
  if (targetStep === currentStep) {
    return false;
  }
  
  // Siempre se puede retroceder a pasos anteriores
  if (targetStep < currentStep) {
    return true;
  }
  
  // Para avanzar, verificar si se permite saltar pasos
  if (allowSkipping) {
    return true;
  }
  
  // Solo se puede avanzar al siguiente paso o a pasos completados
  return targetStep === currentStep + 1 || completedSteps.includes(targetStep);
};

/**
 * Obtener el siguiente paso válido
 * 
 * @param currentStep - Paso actual
 * @param totalSteps - Total de pasos
 * @param completedSteps - Pasos completados
 * @returns Siguiente paso válido o null si no hay
 */
export const getNextValidStep = (
  currentStep: number,
  totalSteps: number,
  completedSteps: number[] = []
): number | null => {
  if (currentStep >= totalSteps) {
    return null;
  }
  
  return currentStep + 1;
};

/**
 * Obtener el paso anterior válido
 * 
 * @param currentStep - Paso actual
 * @returns Paso anterior válido o null si no hay
 */
export const getPrevValidStep = (currentStep: number): number | null => {
  if (currentStep <= 1) {
    return null;
  }
  
  return currentStep - 1;
};

// ============================================
// STORAGE HELPERS
// ============================================

/**
 * Generar claves de storage para un formulario específico
 * 
 * @param prefix - Prefijo para las claves
 * @returns Objeto con claves de storage
 */
export const generateStorageKeys = (prefix: string) => ({
  STEP: `${prefix}_current_step`,
  DIRECTION: `${prefix}_direction`,
  COMPLETED_STEPS: `${prefix}_completed_steps`,
  FORM_DATA: `${prefix}_form_data`,
  TOUCHED_FIELDS: `${prefix}_touched_fields`,
});

/**
 * Limpiar datos de storage por prefijo
 * 
 * @param prefix - Prefijo de las claves a limpiar
 * @param storage - Tipo de storage (sessionStorage o localStorage)
 */
export const clearStorageByPrefix = (
  prefix: string,
  storage: Storage = sessionStorage
): void => {
  const keysToRemove: string[] = [];
  
  // Encontrar todas las claves que coincidan con el prefijo
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key && key.startsWith(prefix)) {
      keysToRemove.push(key);
    }
  }
  
  // Remover las claves encontradas
  keysToRemove.forEach(key => storage.removeItem(key));
};

/**
 * Guardar estado de navegación en storage
 * 
 * @param prefix - Prefijo para las claves
 * @param state - Estado a guardar
 * @param storage - Tipo de storage
 */
export const saveNavigationState = (
  prefix: string,
  state: {
    currentStep: number;
    direction: StepDirection;
    completedSteps?: number[];
  },
  storage: Storage = sessionStorage
): void => {
  try {
    const keys = generateStorageKeys(prefix);
    
    storage.setItem(keys.STEP, state.currentStep.toString());
    storage.setItem(keys.DIRECTION, state.direction);
    
    if (state.completedSteps) {
      storage.setItem(keys.COMPLETED_STEPS, JSON.stringify(state.completedSteps));
    }
  } catch (error) {
    console.error('Error saving navigation state:', error);
  }
};

/**
 * Cargar estado de navegación desde storage
 * 
 * @param prefix - Prefijo para las claves
 * @param storage - Tipo de storage
 * @returns Estado cargado o null si no existe
 */
export const loadNavigationState = (
  prefix: string,
  storage: Storage = sessionStorage
): {
  currentStep: number;
  direction: StepDirection;
  completedSteps: number[];
} | null => {
  try {
    const keys = generateStorageKeys(prefix);
    
    const stepStr = storage.getItem(keys.STEP);
    const direction = storage.getItem(keys.DIRECTION) as StepDirection;
    const completedStepsStr = storage.getItem(keys.COMPLETED_STEPS);
    
    if (!stepStr || !direction) {
      return null;
    }
    
    return {
      currentStep: parseInt(stepStr, 10),
      direction,
      completedSteps: completedStepsStr ? JSON.parse(completedStepsStr) : [],
    };
  } catch (error) {
    console.error('Error loading navigation state:', error);
    return null;
  }
};

// ============================================
// ANIMATION HELPERS
// ============================================

/**
 * Obtener clase CSS para animación de transición
 * 
 * @param direction - Dirección de navegación
 * @param isEntering - Si el elemento está entrando
 * @returns Nombre de clase CSS
 */
export const getTransitionClass = (
  direction: StepDirection,
  isEntering: boolean
): string => {
  const prefix = isEntering ? 'enter' : 'exit';
  return `step-transition-${prefix}-${direction}`;
};

/**
 * Calcular duración de animación basada en la distancia entre pasos
 * 
 * @param fromStep - Paso origen
 * @param toStep - Paso destino
 * @param baseDuration - Duración base en ms
 * @returns Duración calculada en ms
 */
export const calculateAnimationDuration = (
  fromStep: number,
  toStep: number,
  baseDuration: number = 300
): number => {
  const distance = Math.abs(toStep - fromStep);
  return baseDuration + (distance - 1) * 50; // 50ms adicionales por cada paso extra
};

// ============================================
// EXPORTS
// ============================================

export default {
  // Validation
  validateStep,
  getMissingFields,
  validateMultipleSteps,
  
  // Progress
  calculateProgress,
  getStepsInfo,
  
  // Navigation
  canNavigateToStep,
  getNextValidStep,
  getPrevValidStep,
  
  // Storage
  generateStorageKeys,
  clearStorageByPrefix,
  saveNavigationState,
  loadNavigationState,
  
  // Animation
  getTransitionClass,
  calculateAnimationDuration,
};
