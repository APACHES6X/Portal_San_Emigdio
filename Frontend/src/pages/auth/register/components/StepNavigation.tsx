/**
 * @module StepNavigation
 * @description Navegación de pasos del formulario multi-paso
 * @version 2.0.0
 * @author Portal CEA San Emigdio
 */

import React from 'react';
import { StepNavigationProps } from '../../../../types/forms';

// ============================================
// CONSTANTS
// ============================================

/** SVG Arrow Left */
const ArrowLeftIcon: React.FC = () => (
  <svg
    className="registerArrowIcon"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

/** SVG Arrow Right */
const ArrowRightIcon: React.FC = () => (
  <svg
    className="registerArrowIcon"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

// ============================================
// COMPONENT
// ============================================

/**
 * Navegación de pasos para formularios multi-paso
 */
const StepNavigation: React.FC<StepNavigationProps> = ({
  currentStep,
  totalSteps,
  isSubmitting,
  onPrev,
  onNext,
  onCancel,
}) => {
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="registerFormNavigation" data-testid="step-navigation">
      {/* Botón Volver - Siempre usa onPrev, la lógica está en el handler del padre */}
      <button
        type="button"
        onClick={onPrev}
        className="registerPrevBtn"
        disabled={isSubmitting}
        aria-label={isFirstStep ? "Volver a selección de tipo de usuario" : "Volver al paso anterior"}
        data-testid={isFirstStep ? "btn-back-to-types" : "btn-prev-step"}
      >
        <ArrowLeftIcon />
        Volver
      </button>

      {/* Botón Siguiente/Registrar */}
      {isLastStep ? (
        <button
          type="submit"
          className="registerSubmitBtn"
          disabled={isSubmitting}
          aria-label="Enviar formulario de registro"
          aria-busy={isSubmitting}
          data-testid="btn-submit-form"
        >
          {isSubmitting ? (
            <>
              <span className="registerSpinner" aria-hidden="true" />
              Registrando...
            </>
          ) : (
            'Registrar Usuario'
          )}
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="registerNextBtn"
          disabled={isSubmitting}
          aria-label="Avanzar al siguiente paso"
          data-testid="btn-next-step"
        >
          Siguiente
          <ArrowRightIcon />
        </button>
      )}
    </div>
  );
};

export default React.memo(StepNavigation);