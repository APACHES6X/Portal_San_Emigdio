import { createContext, useContext } from 'react';

export interface RegistrationContextType {
  hasUnsavedChanges: boolean;
  setHasUnsavedChanges: (value: boolean) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  clearRegistrationData: () => void;
  canGoBack: boolean;
  canGoForward: boolean;
  goToPreviousStep: () => void;
  goToNextStep: () => void;
}

// Crear el contexto para compartir el estado entre componentes
export const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

export const useRegistrationContext = () => {
  const context = useContext(RegistrationContext);
  if (!context) {
    throw new Error('useRegistrationContext debe usarse dentro de RegistrationProvider');
  }
  return context;
};