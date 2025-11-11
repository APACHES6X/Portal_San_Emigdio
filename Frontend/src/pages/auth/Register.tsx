import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Calendar, User, FileText, MapPin } from 'lucide-react';
import { CustomSelect } from '../../components/ui/CustomSelect';
import logoSanEmigdio from '../../../assets/images/Logo_San_Emigdio.png';
import '../../styles/auth/register.css';
import '../../styles/auth/registerForm.css';

interface BaseRegisterProps<T> {
  userType: 'visitante' | 'estudiante' | 'docente' | 'promotor';
  title: string;
  children?: React.ReactNode;
  onSubmit: (data: T) => Promise<void>;
  totalSteps: number;
  currentStep: number;
  isStepValid: boolean;
  isSubmitting: boolean;
  onNext: () => void;
  onPrev: () => void;
}

interface StepProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrev: () => void;
  onBackToTypes: () => void;
  isSubmitting: boolean;
  isStepValid: boolean;
}

export const StepNavigation: React.FC<StepProps> = ({
  currentStep,
  totalSteps,
  onNext,
  onPrev,
  onBackToTypes,
  isSubmitting,
  isStepValid
}) => {
  return (
    <div className="stepNavigation">
      {currentStep > 1 && (
        <button
          type="button"
          onClick={onPrev}
          className="prevStepButton"
          disabled={isSubmitting}
        >
          Anterior
        </button>
      )}

      {currentStep === 1 && (
        <button
          type="button"
          onClick={onBackToTypes}
          className="backToTypesButton"
          disabled={isSubmitting}
        >
          Volver a tipos
        </button>
      )}

      {currentStep < totalSteps ? (
        <button
          type="button"
          onClick={onNext}
          className="nextStepButton"
          disabled={!isStepValid || isSubmitting}
        >
          Siguiente
        </button>
      ) : (
        <button
          type="submit"
          className="submitButton"
          disabled={!isStepValid || isSubmitting}
        >
          {isSubmitting ? 'Registrando...' : 'Completar Registro'}
        </button>
      )}
    </div>
  );
};

export const ProgressIndicator: React.FC<{
  currentStep: number;
  totalSteps: number;
}> = ({ currentStep, totalSteps }) => {
  return (
    <div className="progressIndicator">
      <div className="progressBar">
        <div
          className="progressFill"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
      <div className="stepCount">
        Paso {currentStep} de {totalSteps}
      </div>
    </div>
  );
};

export function BaseRegister<T>({
  userType,
  title,
  children,
  onSubmit,
  totalSteps,
  currentStep,
  isStepValid,
  isSubmitting,
  onNext,
  onPrev
}: BaseRegisterProps<T>) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleBackToTypes = () => {
    navigate('/register', { replace: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as T;
    await onSubmit(formData);
  };

  return (
    <div className="registerContainer" data-testid={`register-${userType}-container`}>
      <div className="registerBox">
        {/* Logo */}
        <img
          src={logoSanEmigdio}
          alt="Logo Parque San Emigdio"
          className="registerParkLogo"
          data-testid="park-logo"
        />

        {/* Título */}
        <h1 className="registerTitle" data-testid="register-title">
          {title}
        </h1>

        {/* Progreso */}
        <ProgressIndicator currentStep={currentStep} totalSteps={4} />

        {/* Formulario */}
        <form
          onSubmit={handleSubmit}
          className="registerForm"
          noValidate
          data-testid="register-form"
        >
          {/* Contenido específico de cada tipo de usuario */}
          {children}

          {/* Navegación */}
          <StepNavigation
            currentStep={currentStep}
            totalSteps={totalSteps}
            onNext={onNext}
            onPrev={onPrev}
            onBackToTypes={handleBackToTypes}
            isSubmitting={isSubmitting}
            isStepValid={isStepValid}
          />
        </form>
      </div>
    </div>
  );
};

// Componentes comunes de pasos
interface StepBaseProps<T> {
  formData: T;
  onChange: (name: keyof T, value: string) => void;
  onBlur: (name: keyof T) => void;
  errors: Partial<Record<keyof T, string>>;
  touchedFields: Partial<Record<keyof T, boolean>>;
}

export function PersonalInfoStep<T extends Record<string, any>>({ 
  formData, 
  onChange, 
  onBlur, 
  errors, 
  touchedFields 
}: StepBaseProps<T>) {
  return (
    <div className="registerFormStep active">
      <h2 className="registerStepTitle">
        <User className="registerStepIcon" size={20} aria-hidden="true" />
        <span className="h2Content">Información Personal</span>
      </h2>

      <div className="registerInputRow">
        <CustomSelect
          name="tipoDocumento"
          value={formData.tipoDocumento}
          onChange={(value) => onChange('tipoDocumento', value)}
          options={['CC', 'TI', 'CE', 'Pasaporte']}
          label="Tipo de Documento"
          error={touchedFields.tipoDocumento ? errors.tipoDocumento : undefined}
          required
        />
        
        <div className="registerInputGroup">
          <CustomSelect
            name="nombres"
            value={formData.nombres}
            onChange={(value) => onChange('nombres', value)}
            label="Nombres"
            error={touchedFields.nombres ? errors.nombres : undefined}
            required
            options={[]}
            allowCustom
            customTrigger=""
          />
        </div>
      </div>
      
      {/* Agregar más campos comunes según sea necesario */}
    </div>
  );
};

export function DocumentacionStep<T extends Record<string, any>>({ 
  formData, 
  onChange, 
  onBlur, 
  errors, 
  touchedFields 
}: StepBaseProps<T>) {
  return (
    <div className="registerFormStep active">
      <h2 className="registerStepTitle">
        <FileText className="registerStepIcon" size={20} aria-hidden="true" />
        <span className="h2Content">Documentación</span>
      </h2>
      {/* Agregar campos de documentación comunes */}
    </div>
  );
};

export function UbicacionStep<T extends Record<string, any>>({ 
  formData, 
  onChange, 
  onBlur, 
  errors, 
  touchedFields 
}: StepBaseProps<T>) {
  return (
    <div className="registerFormStep active">
      <h2 className="registerStepTitle">
        <MapPin className="registerStepIcon" size={20} aria-hidden="true" />
        <span className="h2Content">Ubicación</span>
      </h2>
      {/* Agregar campos de ubicación comunes */}
    </div>
  );
};