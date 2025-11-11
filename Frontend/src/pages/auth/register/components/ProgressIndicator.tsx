import React from 'react';
import { ProgressIndicatorProps } from '../../../../types/forms';
import { Check } from 'lucide-react';
import '../../../../styles/auth/register.css';

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentStep,
  totalSteps,
  titles
}) => {
  return (
    <nav className="registerProgressContainer" role="navigation" aria-label="Progreso de registro">
      <div className="registerProgressSteps" data-current-step={currentStep} role="progressbar" aria-valuemin={1} aria-valuemax={totalSteps} aria-valuenow={currentStep}>
  {titles.map((_, index) => {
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
                {isCompleted && <Check size={16} />}
              </div>
            </div>
          );
        })}
      </div>
    </nav>
  );
};

export default ProgressIndicator;