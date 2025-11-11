import React from 'react';
import { StepNavigationProps } from '../../../../types/forms';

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
      {isFirstStep ? (
        <button
          type="button"
          onClick={onCancel}
          className="registerPrevBtn"
          disabled={isSubmitting}
          aria-label="Volver a selección de tipo de usuario"
          data-testid="btn-back-to-types"
        >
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
          Volver
        </button>
      ) : (
        <button
          type="button"
          onClick={onPrev}
          className="registerPrevBtn"
          disabled={isSubmitting}
          aria-label="Volver al paso anterior"
          data-testid="btn-prev-step"
        >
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
          Volver
        </button>
      )}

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
        </button>
      )}
    </div>
  );
};

StepNavigation.displayName = 'StepNavigation';

export default React.memo(StepNavigation);