/**
 * @module ProgressIndicator
 * @description Indicador visual de progreso multi-paso
 * @version 2.0.0
 * @author Portal CEA San Emigdio
 */

import React from 'react';
import { ProgressIndicatorProps } from '../../../../types/forms';
import { Check } from 'lucide-react';
import '../../../../styles/auth/register.css';

/**
 * Componente de indicador de progreso para formularios multi-paso
 * @remarks No se muestra en el último paso (términos y condiciones)
 */
const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentStep,
  totalSteps,
  titles
}) => {
  // Ocultar la barra de progreso en el último paso (términos y condiciones)
  if (currentStep === totalSteps) {
    return null;
  }

  return (
    <nav
      className="registerProgressContainer"
      role="navigation"
      aria-label="Progreso de registro"
    >
      <div
        className="registerProgressSteps"
        data-current-step={currentStep}
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={totalSteps - 1} // Excluir último paso de la barra
        aria-valuenow={currentStep}
      >
        {titles.slice(0, -1).map((_, index) => { // Excluir último paso de la visualización
          const step = index + 1;
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;

          return (
            <div key={step} className="registerProgressItem" data-testid={`step-indicator-${step}`}>
              <div
                className={`registerProgressStep ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                data-step={step}
                aria-current={isActive ? 'step' : undefined}
              >
                {isCompleted && <Check size={16} aria-hidden="true" />}
              </div>
            </div>
          );
        })}
      </div>
    </nav>
  );
};

export default React.memo(ProgressIndicator);