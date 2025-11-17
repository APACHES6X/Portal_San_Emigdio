/**
 * @module RegisterDocente
 * @description Componente de registro para docentes con validación multi-paso
 * @version 2.0.0
 * @author Portal CEA San Emigdio
 */

import React, { useState, useCallback, useMemo, FormEvent, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { useReferenceDataContext } from '../../../contexts/ReferenceDataContext';
import { useAuth } from '../../../contexts/AuthContext';
import { PHONE_LENGTHS, PHONE_VALIDATION_MESSAGES, isValidPhonePattern } from '../../../utils/phone';
import { getCodigoIsoByNombre } from '../../../utils/Countries';

// Styles
import '../../../styles/auth/register.css';
import '../../../styles/auth/registerForm.css';

// Components
import {
  ProgressIndicator,
  StepNavigation,
  Step1,
  Step2,
  Step3,
  Step4
} from './components';

// Assets
import logoSanEmigdio from '../../../assets/images/Logo_San_Emigdio.png';

// Types
import { 
  RegisterFormFields,
  UserFormData,
  RegisterFormState,
  StepComponentProps
} from '../../../types/forms';

// ============================================
// TYPES & INTERFACES
// ============================================

interface RegisterDocenteProps {
  onSuccess?: (data: UserFormData) => void;
  onError?: (error: Error) => void;
  initialData?: Partial<RegisterFormFields>;
  onCancel?: () => void;
}

// ============================================
// CONSTANTS
// ============================================

const TOTAL_STEPS = 4;

const STEP_TITLES = [
  'Información Personal',
  'Datos Personales',
  'Ubicación',
  'Cuenta',
] as const;

const INITIAL_FORM_DATA: RegisterFormFields = {
  nombres: '',
  apellidos: '',
  genero: '',
  eps: '',
  tipoSangre: '',
  tipoDocumento: '',
  numeroDocumento: '',
  diaNacimiento: '',
  mesNacimiento: '',
  añoNacimiento: '',
  telefono: '',
  pais: '',
  departamento: '',
  ciudad: '',
  direccion: '',
  email: '',
  password: '',
  userType: 'docente'
};

const INITIAL_FORM_STATE: RegisterFormState = {
  data: INITIAL_FORM_DATA,
  errors: {},
  touched: {},
  isSubmitting: false,
  isValid: false,
  currentStep: 1,
  direction: 'next',
  showPassword: false
};

// ============================================
// VALIDATION SCHEMAS
// ============================================

const docenteSchema = z.object({
  nombres: z.string()
    .min(1, 'Campo obligatorio')
    .min(2, 'Mínimo 2 caracteres')
    .max(100, 'Máximo 100 caracteres')
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'Solo letras y espacios'),
  apellidos: z.string()
    .min(1, 'Campo obligatorio')
    .min(2, 'Mínimo 2 caracteres')
    .max(100, 'Máximo 100 caracteres')
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'Solo letras y espacios'),
  genero: z.enum(['Masculino', 'Femenino', 'Otro', 'No binario', 'Prefiero no decir']),
  eps: z.string().min(1, 'Campo obligatorio'),
  tipoSangre: z.string().min(1, 'Campo obligatorio'),
  tipoDocumento: z.string().min(1, 'Campo obligatorio'),
  numeroDocumento: z.string()
    .min(1, 'Campo obligatorio')
    .regex(/^\d{6,15}$/, '6 a 15 dígitos'),
  diaNacimiento: z.string()
    .min(1, 'Campo obligatorio')
    .regex(/^(0[1-9]|[12][0-9]|3[01])$/, 'Día inválido (01-31)'),
  mesNacimiento: z.string()
    .min(1, 'Campo obligatorio')
    .regex(/^(0[1-9]|1[0-2])$/, 'Mes inválido (01-12)'),
  añoNacimiento: z.string()
    .min(1, 'Campo obligatorio')
    .regex(/^(19[0-9]{2}|20[0-2][0-9])$/, 'Año inválido (1900-2029)'),
  telefono: z.string().min(1, 'Campo obligatorio'),
  pais: z.string().min(1, 'Campo obligatorio'),
  departamento: z.string().min(1, 'Campo obligatorio'),
  ciudad: z.string().min(1, 'Campo obligatorio'),
  direccion: z.string()
    .min(1, 'Campo obligatorio')
    .min(5, 'Mínimo 5 caracteres')
    .max(200, 'Máximo 200 caracteres'),
  email: z.string()
    .min(1, 'Campo obligatorio')
    .email('Email inválido'),
  password: z.string()
    .min(1, 'Campo obligatorio')
    .min(8, 'Mínimo 8 caracteres')
    .regex(/[A-Z]/, 'Falta una mayúscula')
    .regex(/[0-9]/, 'Falta un número')
    .regex(/[^A-Za-z0-9]/, 'Falta carácter especial'),
  // confirmPassword removed (single password field)
  // acceptTerms removed: no longer required in step
});

const STEP_FIELDS = {
  1: ['nombres', 'apellidos', 'genero', 'eps', 'tipoSangre'] as const,
  2: ['tipoDocumento', 'numeroDocumento', 'diaNacimiento', 'mesNacimiento', 'añoNacimiento', 'telefono'] as const,
  3: ['pais', 'departamento', 'ciudad', 'direccion'] as const,
  4: ['email', 'password'] as const
} as const;

const step1Schema = docenteSchema.pick({
  nombres: true,
  apellidos: true,
  genero: true,
  eps: true,
  tipoSangre: true
});

const step2Schema = docenteSchema.pick({
  tipoDocumento: true,
  numeroDocumento: true,
  diaNacimiento: true,
  mesNacimiento: true,
  añoNacimiento: true,
  telefono: true
});

const step3Schema = docenteSchema.pick({
  pais: true,
  departamento: true,
  ciudad: true,
  direccion: true
});

const step4Schema = docenteSchema.pick({
  email: true,
  password: true
});

// ============================================
// HELPERS
// ============================================

const getStepSchema = (step: number) => {
  switch (step) {
    case 1: return step1Schema;
    case 2: return step2Schema;
    case 3: return step3Schema;
    case 4: return step4Schema;
    default: return step1Schema;
  }
};

const getSelectedCountryISO = (
  formPais: string,
  paises: any[]
): { codigoISO: string; nombrePais: string } => {
  let codigoISO = '';
  let nombrePais = '';
  
  try {
    const phoneCountryData = sessionStorage.getItem('register_phone_selected_country_data');
    if (phoneCountryData) {
      const phoneCountry = JSON.parse(phoneCountryData);
      nombrePais = phoneCountry.nombre || '';
      codigoISO = phoneCountry.codigo_iso || getCodigoIsoByNombre(phoneCountry.nombre);
    }
  } catch (e) {
    // Ignorar error
  }
  
  if (!codigoISO && formPais && paises.length > 0) {
    const pais = paises.find((p: any) => 
      String(p.id) === formPais || p.nombre === formPais
    );
    
    if (pais) {
      nombrePais = pais.nombre || '';
      codigoISO = getCodigoIsoByNombre(pais.nombre);
    }
  }
  
  return { codigoISO, nombrePais };
};

const validatePhoneNumber = (
  phoneValue: string,
  getCountryISO: () => { codigoISO: string; nombrePais: string }
): string => {
  const numerosLimpios = phoneValue.replace(/\D/g, '');
  
  if (numerosLimpios.length >= 6 && !isValidPhonePattern(numerosLimpios)) {
    return PHONE_VALIDATION_MESSAGES.invalidPattern;
  }
  
  const { codigoISO, nombrePais } = getCountryISO();
  
  if (codigoISO) {
    const longitudEsperada = PHONE_LENGTHS[codigoISO] || 10;
    
    if (numerosLimpios.length > 0 && numerosLimpios.length !== longitudEsperada) {
      const paisMostrar = nombrePais || PHONE_VALIDATION_MESSAGES.defaultCountry;
      return PHONE_VALIDATION_MESSAGES.invalid(paisMostrar, longitudEsperada);
    }
  }
  
  return '';
};

const validateField = (
  name: keyof RegisterFormFields,
  value: string | boolean,
  formData: RegisterFormFields,
  stepSchema: z.ZodTypeAny
): string => {
  if (typeof value === 'boolean') {
    return '';
  }

  if (!value.toString().trim()) return 'Campo obligatorio';
  
  // confirmPassword removed; no per-field confirm check

  try {
    const fieldSchema = (stepSchema as z.ZodObject<any>).shape[name];
    if (fieldSchema) {
      fieldSchema.parse(value);
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return error.issues[0]?.message || 'Valor inválido';
    }
  }

  return '';
};

const validateStep = (
  step: number,
  formData: RegisterFormFields
): Record<string, string> => {
  const schema = getStepSchema(step);
  const errors: Record<string, string> = {};

  try {
    schema.parse(formData);
  } catch (error) {
    if (error instanceof z.ZodError) {
      error.issues.forEach((issue: z.ZodIssue) => {
        const fieldName = issue.path[0] as string;
        errors[fieldName] = issue.message;
      });
    }
  }

  // no cross-field confirmPassword validation required

  return errors;
};

// ============================================
// COMPONENT
// ============================================

const RegisterDocente: React.FC<RegisterDocenteProps> = ({
  onSuccess,
  onError,
  initialData,
  onCancel
}) => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const ref = useReferenceDataContext();

  const [formState, setFormState] = useState<RegisterFormState>(() => {
    const savedData = sessionStorage.getItem('registroData_docente');
    const savedStep = sessionStorage.getItem('registroStep_docente');
    const isTestEnv = typeof process !== 'undefined' && process.env && process.env.NODE_ENV === 'test';
    const persisted = isTestEnv ? {} : (savedData ? JSON.parse(savedData) : {});

    const normalizedInitial: Partial<RegisterFormFields> = { ...(initialData as any) } as any;
    if ((initialData as any)?.primerNombre && !(initialData as any)?.nombres) {
      (normalizedInitial as any).nombres = (initialData as any).primerNombre;
    }
    if ((initialData as any)?.primerApellido && !(initialData as any)?.apellidos) {
      (normalizedInitial as any).apellidos = (initialData as any).primerApellido;
    }

    const merged = {
      ...INITIAL_FORM_DATA,
      ...persisted,
      ...normalizedInitial
    };

    return {
      ...INITIAL_FORM_STATE,
      data: merged,
      currentStep: isTestEnv ? 1 : (savedStep ? parseInt(savedStep, 10) : 1)
    };
  });

  const validationTimeoutRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const prevStepRef = useRef(formState.currentStep);
  const isFromPopStateRef = useRef(false);

  // ============================================
  // HANDLERS
  // ============================================

  const getCountryISO = useCallback(
    () => getSelectedCountryISO(formState.data.pais, ref.paises || []),
    [formState.data.pais, ref.paises]
  );

  const handleFieldChange = useCallback((
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const fieldValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

    // Campos de texto que solo se validan en blur (no en onChange)
    const textFieldsLocalOnly = [
      'nombres', 'apellidos', 'numeroDocumento',
      'direccion', 'email', 'password'
    ];

    // SIEMPRE actualizar el estado (necesario para sincronización con debounce de UncontrolledInput)
    setFormState(prev => ({
      ...prev,
      data: { ...prev.data, [name]: fieldValue },
      errors: { ...prev.errors, [name]: '' }
    }));

    // Saltar validación para campos de texto (se validan en blur)
    if (textFieldsLocalOnly.includes(name)) return;

    // Validar otros campos (selects, checkboxes, etc.) con debounce
    if (validationTimeoutRef.current[name]) {
      clearTimeout(validationTimeoutRef.current[name]);
    }

    validationTimeoutRef.current[name] = setTimeout(() => {
      const schema = getStepSchema(formState.currentStep);
      let error = validateField(name as keyof RegisterFormFields, fieldValue, formState.data, schema);

      if (name === 'telefono' && !error) {
        error = validatePhoneNumber(value, getCountryISO);
      }

      setFormState(prev => ({
        ...prev,
        errors: { ...prev.errors, [name]: error }
      }));
    }, 300);
  }, [formState.currentStep, formState.data, getCountryISO]);

  const handleFieldBlur = useCallback((
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const fieldValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

    setFormState(prev => ({
      ...prev,
      touched: { ...prev.touched, [name]: true }
    }));

    const schema = getStepSchema(formState.currentStep);
    let error = validateField(name as keyof RegisterFormFields, fieldValue, formState.data, schema);

    if (name === 'telefono' && !error) {
      error = validatePhoneNumber(value, getCountryISO);
    }

    setFormState(prev => ({
      ...prev,
      errors: { ...prev.errors, [name]: error }
    }));
  }, [formState.currentStep, formState.data, getCountryISO]);

  /**
   * Valida un paso completo (retorna boolean)
   */
  const validateStepBoolean = useCallback((step: number): boolean => {
    const errors = validateStep(step, formState.data);
    
    if (Object.keys(errors).length > 0) {
      const touched = STEP_FIELDS[step as keyof typeof STEP_FIELDS].reduce(
        (acc, field) => ({ ...acc, [field]: true }),
        {}
      );
      
      setFormState(prev => ({
        ...prev,
        errors: { ...prev.errors, ...errors },
        touched: { ...prev.touched, ...touched }
      }));
      
      return false;
    }
    
    return true;
  }, [formState.data]);

  /**
   * Avanza al siguiente paso
   */
  // --- Lock robusto de navegación ---
  const isNavigatingRef = useRef(false);
  const [navDisabled, setNavDisabled] = useState(false);

  const handleNext = useCallback(() => {
    if (isNavigatingRef.current || navDisabled) return;
    isNavigatingRef.current = true;
    setNavDisabled(true);

    if (formState.currentStep >= TOTAL_STEPS) {
      isNavigatingRef.current = false;
      setNavDisabled(false);
      return;
    }
    // Validar el paso actual
    if (!validateStepBoolean(formState.currentStep)) {
      isNavigatingRef.current = false;
      setNavDisabled(false);
      return;
    }

    // Guardar en sessionStorage
    sessionStorage.setItem('registroData_docente', JSON.stringify(formState.data));
    sessionStorage.setItem('registroStep_docente', String(formState.currentStep + 1));

    setFormState(prev => ({
      ...prev,
      currentStep: prev.currentStep + 1,
      direction: 'next',
      errors: {},
      touched: {}
    }));

    window.scrollTo({ top: 0, behavior: 'smooth' });
    // El lock se libera cuando el paso notifique readiness (ver efecto abajo)
  }, [formState.currentStep, formState.data, validateStepBoolean, navDisabled]);

  /**
   * Retrocede al paso anterior
   */
  const handlePrev = useCallback(() => {
    if (isNavigatingRef.current || navDisabled) return;
    isNavigatingRef.current = true;
    setNavDisabled(true);

    // Si estamos en el primer paso, volver a la selección de tipo de usuario
    if (formState.currentStep <= 1) {
      isNavigatingRef.current = false;
      setNavDisabled(false);
      navigate('/register');
      return;
    }

    // Guardar en sessionStorage
    sessionStorage.setItem('registroStep_docente', String(formState.currentStep - 1));

    setFormState(prev => ({
      ...prev,
      currentStep: prev.currentStep - 1,
      direction: 'prev',
      errors: {},
      touched: {}
    }));

    window.scrollTo({ top: 0, behavior: 'smooth' });
    // El lock se libera cuando el paso notifique readiness (ver efecto abajo)
  }, [formState.currentStep, navDisabled, navigate]);
  // --- Efecto: liberar lock de navegación cuando el paso notifica readiness ---

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();

    const errors = validateStep(4, formState.data);
    if (Object.keys(errors).length > 0) {
      setFormState(prev => ({
        ...prev,
        errors: { ...prev.errors, ...errors }
      }));
      return;
    }

    setFormState(prev => ({ ...prev, isSubmitting: true }));

    try {
      const nombreCompleto = `${formState.data.nombres} ${formState.data.apellidos}`.trim();

      const tipoDocumentoObj = ref.tiposDocumento?.find(
        t => t.codigo === formState.data.tipoDocumento || t.nombre === formState.data.tipoDocumento
      );
      let epsObj = ref.eps?.find(e => e.nombre === formState.data.eps);
      const paisObj = ref.paises?.find(
        p => p.nombre === formState.data.pais || p.codigo_iso === formState.data.pais
      );

      const fechaNacimiento = ((): string | undefined => {
        const d = String(formState.data.diaNacimiento || '').padStart(2, '0');
        const m = String(formState.data.mesNacimiento || '').padStart(2, '0');
        const y = String(formState.data.añoNacimiento || '');
        if (d && m && y) return `${y}-${m}-${d}`;
        return undefined;
      })();

      const cleanedPhone = String(formState.data.telefono || '').replace(/\D/g, '');

      if (!epsObj && formState.data.eps && typeof (ref as any).addEPS === 'function') {
        try {
          const created = await (ref as any).addEPS(formState.data.eps);
          if (created) epsObj = created;
        } catch (err) {
          if (import.meta.env.DEV) {
            console.warn('No se pudo crear EPS personalizada:', err);
          }
        }
      }

      const payload: Record<string, any> = {
        name: nombreCompleto,
        email: formState.data.email,
        password: formState.data.password,
        userType: 'docente',
        genero: formState.data.genero || undefined,
        eps_id: epsObj?.id ?? undefined,
        tipo_sangre: formState.data.tipoSangre || undefined,
        tipo_documento: (tipoDocumentoObj?.codigo ?? formState.data.tipoDocumento) || undefined,
        numero_documento: formState.data.numeroDocumento || undefined,
        fecha_nacimiento: fechaNacimiento,
        telefono: cleanedPhone || undefined,
        pais_id: paisObj?.id ?? undefined,
        departamento_id: formState.data.departamento ? Number(formState.data.departamento) : undefined,
        ciudad_id: formState.data.ciudad ? Number(formState.data.ciudad) : undefined,
        direccion: formState.data.direccion || undefined
      };

      await register(payload as any);

      const docenteData: UserFormData = { ...(formState.data as any) } as any;

      sessionStorage.removeItem('registroData_docente');
      sessionStorage.removeItem('registroStep_docente');
      sessionStorage.removeItem('register_phone_selected_country_data');

      onSuccess?.(docenteData);
      navigate('/login');
    } catch (error) {
      const err = error as Error;
      onError?.(err);
      setFormState(prev => ({
        ...prev,
        errors: { ...prev.errors, _global: err.message || 'Error en el registro' } as any
      }));
    } finally {
      setFormState(prev => ({ ...prev, isSubmitting: false }));
    }
  }, [formState.data, register, navigate, onSuccess, onError, ref]);


  // Estado para readiness del paso actual
  const [stepReady, setStepReady] = useState(false);

  const stepProps: StepComponentProps = useMemo(() => ({
    formState,
    onFieldChange: (name, value) => {
      setFormState(prev => ({
        ...prev,
        data: { ...prev.data, [name]: value },
        errors: { ...prev.errors, [name]: '' }
      }));
    },
    onFieldBlur: (name) => {
      setFormState(prev => ({
        ...prev,
        touched: { ...prev.touched, [name]: true }
      }));
    },
    onTogglePassword: () => setFormState(prev => ({ ...prev, showPassword: !prev.showPassword })),
    onReadyChange: setStepReady
  }), [
    formState.data,
    formState.errors,
    formState.touched,
    formState.showPassword,
    formState.currentStep
  ]);

  // Resetear stepReady a false al cambiar de paso
  useEffect(() => {
    setStepReady(false);
  }, [formState.currentStep]);

  const renderStep = useMemo(() => {
    switch (formState.currentStep) {
      case 1: return <Step1 {...stepProps} />;
      case 2: return <Step2 {...stepProps} />;
      case 3: return <Step3 {...stepProps} />;
      case 4: return <Step4 {...stepProps} />;
      default: return null;
    }
  }, [formState.currentStep, stepProps]);

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="registerContainer" data-testid="register-docente-container">
      <div className="registerBox">
        {/* Logo */}
        <img
          src={logoSanEmigdio}
          alt="Logo Parque San Emigdio"
          className="registerParkLogo parkLogo"
          data-testid="park-logo"
        />

        {/* Título */}
        <h1 className="registerTitle" data-testid="register-title">Registro Docente</h1>
        <ProgressIndicator 
          currentStep={formState.currentStep}
          totalSteps={TOTAL_STEPS}
          titles={STEP_TITLES}
        />

        <form onSubmit={handleSubmit} className="registerForm" data-testid="register-form">
          {formState.errors && (formState.errors as any)._global && (
            <div data-testid="error-general" role="alert" className="registerGlobalError">
              {(formState.errors as any)._global}
            </div>
          )}
          <div data-testid="step-1-personal-info" className={`registerFormStep ${formState.currentStep === 1 ? 'active' : ''} ${formState.direction === 'prev' ? 'reverse' : ''}`}>
            <Step1 {...stepProps} />
          </div>

          <div data-testid="step-2-documentacion" className={`registerFormStep ${formState.currentStep === 2 ? 'active' : ''} ${formState.direction === 'prev' ? 'reverse' : ''}`}>
            <Step2 {...stepProps} />
          </div>

          <div data-testid="step-3-ubicacion" className={`registerFormStep ${formState.currentStep === 3 ? 'active' : ''} ${formState.direction === 'prev' ? 'reverse' : ''}`}>
            <Step3 {...stepProps} />
          </div>

          <div data-testid="step-4-cuenta" className={`registerFormStep ${formState.currentStep === 4 ? 'active' : ''} ${formState.direction === 'prev' ? 'reverse' : ''}`}>
            <Step4 {...stepProps} />
          </div>

          <StepNavigation
            currentStep={formState.currentStep}
            totalSteps={TOTAL_STEPS}
            isSubmitting={formState.isSubmitting || !stepReady}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </form>
      </div>
    </div>
  );
};

export default RegisterDocente;
