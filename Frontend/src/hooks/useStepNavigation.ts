/**
 * useStepNavigation Hook - ELITE PRODUCTION VERSION 2025+
 * 
 * Hook personalizado para manejar navegación entre pasos en formularios multi-paso.
 * Maneja tanto navegación interna (botones) como navegación del navegador (historial).
 * 
 * ✅ CARACTERÍSTICAS:
 * - Navegación bidireccional (avance/retroceso)
 * - Sincronización con historial del navegador
 * - Persistencia en sessionStorage
 * - Prevención de loops infinitos
 * - Validación de pasos
 * - Limpieza automática de datos
 * 
 * @module useStepNavigation
 * @version 1.0.0
 * @author Sistema CEA San Emigdio
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// ============================================
// TYPES & INTERFACES
// ============================================

/**
 * Dirección de navegación entre pasos
 */
export type StepDirection = 'next' | 'prev';

/**
 * Configuración del hook de navegación
 */
export interface StepNavigationConfig {
  /** Número total de pasos */
  totalSteps: number;
  
  /** Paso inicial (por defecto: 1) */
  initialStep?: number;
  
  /** Prefijo para las claves de sessionStorage */
  storagePrefix?: string;
  
  /** Ruta base para la navegación */
  basePath?: string;
  
  /** Función de limpieza personalizada */
  onClearData?: () => void;
  
  /** Función de validación de paso */
  onValidateStep?: (step: number) => boolean;
  
  /** Callback cuando cambia el paso */
  onStepChange?: (step: number, direction: StepDirection) => void;
}

/**
 * Estado retornado por el hook
 */
export interface StepNavigationState {
  /** Paso actual (1-indexed) */
  currentStep: number;
  
  /** Dirección de la última navegación */
  direction: StepDirection;
  
  /** Si está en proceso de navegación */
  isNavigating: boolean;
  
  /** Si es el primer paso */
  isFirstStep: boolean;
  
  /** Si es el último paso */
  isLastStep: boolean;
  
  /** Progreso como porcentaje (0-100) */
  progress: number;
}

/**
 * Acciones retornadas por el hook
 */
export interface StepNavigationActions {
  /** Avanzar al siguiente paso */
  nextStep: () => void;
  
  /** Retroceder al paso anterior */
  prevStep: () => void;
  
  /** Ir a un paso específico */
  goToStep: (step: number) => void;
  
  /** Resetear al paso inicial */
  reset: () => void;
  
  /** Limpiar datos guardados */
  clearSavedData: () => void;
  
  /** Verificar si un paso es válido */
  isValidStep: (step: number) => boolean;
}

/**
 * Resultado completo del hook
 */
export interface UseStepNavigationResult extends StepNavigationState, StepNavigationActions {}

// ============================================
// CONSTANTS
// ============================================

/** Configuración por defecto */
const DEFAULT_CONFIG: Required<Omit<StepNavigationConfig, 'onClearData' | 'onValidateStep' | 'onStepChange'>> = {
  totalSteps: 4,
  initialStep: 1,
  storagePrefix: 'step_navigation',
  basePath: '/register',
};

// ============================================
// HOOK IMPLEMENTATION
// ============================================

/**
 * Hook personalizado para navegación entre pasos
 * 
 * @param config - Configuración del hook
 * @returns Estado y acciones de navegación
 */
export const useStepNavigation = (config: StepNavigationConfig): UseStepNavigationResult => {
  // Combinar configuración con valores por defecto
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const { 
    totalSteps, 
    initialStep, 
    storagePrefix, 
    basePath,
    onClearData,
    onValidateStep,
    onStepChange 
  } = fullConfig;

  // Hooks de React Router
  const navigate = useNavigate();
  const location = useLocation();

  // Referencias para evitar loops infinitos
  const isNavigatingRef = useRef(false);
  const lastHistoryStepRef = useRef<number | null>(null);

  // Claves de storage
  const STORAGE_KEYS = {
    STEP: `${storagePrefix}_current_step`,
    DIRECTION: `${storagePrefix}_direction`,
  };

  // ============================================
  // STATE MANAGEMENT
  // ============================================

  // Estado del paso actual
  const [currentStep, setCurrentStep] = useState(() => {
    const savedStep = sessionStorage.getItem(STORAGE_KEYS.STEP);
    return savedStep ? parseInt(savedStep, 10) : (initialStep || 1);
  });

  // Dirección de navegación
  const [direction, setDirection] = useState<StepDirection>(() => {
    const savedDirection = sessionStorage.getItem(STORAGE_KEYS.DIRECTION);
    return (savedDirection as StepDirection) || 'next';
  });

  // ============================================
  // COMPUTED VALUES
  // ============================================

  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;
  const progress = ((currentStep - 1) / (totalSteps - 1)) * 100;
  const isNavigating = isNavigatingRef.current;

  // ============================================
  // HELPER FUNCTIONS
  // ============================================

  /**
   * Validar que un paso sea válido
   */
  const isValidStep = useCallback((step: number): boolean => {
    const isInRange = step >= 1 && step <= totalSteps;
    const isCustomValid = onValidateStep ? onValidateStep(step) : true;
    return isInRange && isCustomValid;
  }, [totalSteps, onValidateStep]);

  /**
   * Sincronizar estado con sessionStorage
   */
  const syncToStorage = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEYS.STEP, currentStep.toString());
      sessionStorage.setItem(STORAGE_KEYS.DIRECTION, direction);
    } catch (error) {
      console.error('Error saving navigation state:', error);
    }
  }, [currentStep, direction, STORAGE_KEYS]);

  /**
   * Limpiar datos guardados
   */
  const clearSavedData = useCallback(() => {
    try {
      // Limpiar sessionStorage
      Object.values(STORAGE_KEYS).forEach(key => {
        sessionStorage.removeItem(key);
      });

      // Limpiar cualquier clave que comience con el prefijo
      Object.keys(sessionStorage).forEach(key => {
        if (key.startsWith(storagePrefix)) {
          sessionStorage.removeItem(key);
        }
      });

      // Ejecutar limpieza personalizada
      if (onClearData) {
        onClearData();
      }

      // Resetear referencias
      lastHistoryStepRef.current = null;
      isNavigatingRef.current = false;

      // Disparar evento personalizado
      window.dispatchEvent(new CustomEvent('stepNavigationCleared', {
        detail: { storagePrefix }
      }));

    } catch (error) {
      console.error('Error clearing navigation data:', error);
    }
  }, [storagePrefix, onClearData, STORAGE_KEYS]);

  /**
   * Actualizar paso con validación y efectos secundarios
   */
  const updateStep = useCallback((newStep: number, newDirection: StepDirection) => {
    if (!isValidStep(newStep) || newStep === currentStep) {
      return false;
    }

    // Prevenir navegación concurrente
    if (isNavigatingRef.current) {
      return false;
    }

    // Actualizar estado
    isNavigatingRef.current = true;
    setCurrentStep(newStep);
    setDirection(newDirection);

    // Actualizar historial del navegador
    const shouldReplace = !lastHistoryStepRef.current;
    navigate(location.pathname, {
      replace: shouldReplace,
      state: { step: newStep }
    });
    lastHistoryStepRef.current = newStep;

    // Ejecutar callback de cambio
    if (onStepChange) {
      onStepChange(newStep, newDirection);
    }

    // Scroll al top para mejor UX
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Resetear flag después de un delay
    setTimeout(() => {
      isNavigatingRef.current = false;
    }, 100);

    return true;
  }, [currentStep, isValidStep, navigate, location.pathname, onStepChange]);

  // ============================================
  // NAVIGATION ACTIONS
  // ============================================

  /**
   * Avanzar al siguiente paso
   */
  const nextStep = useCallback(() => {
    const newStep = Math.min(currentStep + 1, totalSteps);
    return updateStep(newStep, 'next');
  }, [currentStep, totalSteps, updateStep]);

  /**
   * Retroceder al paso anterior
   */
  const prevStep = useCallback(() => {
    const newStep = Math.max(currentStep - 1, 1);
    return updateStep(newStep, 'prev');
  }, [currentStep, updateStep]);

  /**
   * Ir a un paso específico
   */
  const goToStep = useCallback((step: number) => {
    const newDirection: StepDirection = step > currentStep ? 'next' : 'prev';
    return updateStep(step, newDirection);
  }, [currentStep, updateStep]);

  /**
   * Resetear al paso inicial
   */
  const reset = useCallback(() => {
    clearSavedData();
    setCurrentStep(initialStep || 1);
    setDirection('next');
    isNavigatingRef.current = false;
    lastHistoryStepRef.current = null;
  }, [clearSavedData, initialStep]);

  // ============================================
  // BROWSER NAVIGATION HANDLER
  // ============================================

  useEffect(() => {
    const isInNavigationFlow = location.pathname.includes(basePath || '/register');

    // Manejar navegación del navegador
    const handlePopState = (event: PopStateEvent) => {
      // Evitar procesamiento si ya estamos navegando
      if (isNavigatingRef.current) {
        return;
      }

      const currentIsInFlow = location.pathname.includes(basePath || '/register');
      
      if (!currentIsInFlow) {
        clearSavedData();
        return;
      }

      // Obtener paso del historial
      const historyStep = event.state?.step;
      const fallbackStep = parseInt(sessionStorage.getItem(STORAGE_KEYS.STEP) || '1', 10);
      const targetStep = historyStep !== undefined ? historyStep : fallbackStep;
      
      // Evitar cambios innecesarios
      if (targetStep === currentStep) {
        return;
      }

      // Validar paso objetivo
      const validStep = Math.max(1, Math.min(targetStep, totalSteps));
      
      // Determinar dirección
      const newDirection: StepDirection = validStep > currentStep ? 'next' : 'prev';
      
      // Actualizar estado
      isNavigatingRef.current = true;
      setDirection(newDirection);
      setCurrentStep(validStep);
      
      // Asegurar que el history state esté actualizado
      if (event.state?.step !== validStep) {
        window.history.replaceState({ step: validStep }, '', location.pathname);
      }
      
      lastHistoryStepRef.current = validStep;
      
      // Ejecutar callback
      if (onStepChange) {
        onStepChange(validStep, newDirection);
      }
      
      // Resetear flag
      setTimeout(() => {
        isNavigatingRef.current = false;
      }, 100);
      
      // Scroll al top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Manejar limpieza al salir del flujo
    const handleRouteChange = () => {
      if (!location.pathname.includes(basePath || '/register')) {
        clearSavedData();
      }
    };

    // Sincronizar estado
    syncToStorage();
    handleRouteChange();

    // Registrar paso inicial en historial si es necesario
    if (isInNavigationFlow && !isNavigatingRef.current) {
      const currentHistoryStep = window.history.state?.step;
      if (currentHistoryStep !== currentStep) {
        const shouldReplace = !lastHistoryStepRef.current || currentHistoryStep === undefined;
        navigate(location.pathname, {
          replace: shouldReplace,
          state: { step: currentStep }
        });
        lastHistoryStepRef.current = currentStep;
      }
    }

    // Configurar listeners
    window.addEventListener('popstate', handlePopState);

    // Cleanup
    return () => {
      window.removeEventListener('popstate', handlePopState);
      
      // Limpiar al desmontar si no estamos en el flujo
      if (!window.location.pathname.includes(basePath || '/register')) {
        clearSavedData();
      }
    };
  }, [currentStep, location.pathname, navigate, clearSavedData, syncToStorage, totalSteps, basePath, onStepChange, STORAGE_KEYS]);

  // ============================================
  // RETURN HOOK RESULT
  // ============================================

  return {
    // State
    currentStep,
    direction,
    isNavigating,
    isFirstStep,
    isLastStep,
    progress,
    
    // Actions
    nextStep,
    prevStep,
    goToStep,
    reset,
    clearSavedData,
    isValidStep,
  };
};

export default useStepNavigation;
