/**
 * Custom Hooks - Barrel Export
 * 
 * Exporta todos los custom hooks de la aplicación
 * Facilita las importaciones y mantiene la estructura limpia
 * 
 * @module hooks
 * @version 1.0.0
 */

export { useAuth } from './useAuth';
export { useLocalStorage } from './useLocalStorage';
export { useLoginForm } from './useLoginForm';
export { useRegisterForm } from './useRegisterForm';
export { useReferenceData } from './useReferenceData';

export { useStepNavigation } from './useStepNavigation';
export type { StepNavigationConfig, StepNavigationState, StepNavigationActions, UseStepNavigationResult } from './useStepNavigation';

export default {};
