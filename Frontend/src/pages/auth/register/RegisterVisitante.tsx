/**
 * RegisterVisitante Component - ELITE PRODUCTION VERSION 2025+
 * @module RegisterVisitante
 * @version 2.0.0
 * @author Sistema CEA San Emigdio
 */

import React, { useState, useCallback, useMemo, FormEvent, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Eye, EyeOff, Check, Calendar, User, FileText, MapPin, UserCircle, ChevronDown } from 'lucide-react';
import * as CountryFlags from 'country-flag-icons/react/3x2';
import { useReferenceDataContext } from '../../../contexts/ReferenceDataContext';
import { useAuth } from '../../../contexts/AuthContext';
import { PHONE_LENGTHS, PHONE_VALIDATION_MESSAGES, isValidPhonePattern } from '../../../utils/phone';
import { getCodigoIsoByNombre } from '../../../utils/Countries';

// Styles
import '../../../styles/auth/register.css';
import '../../../styles/auth/registerForm.css';

// Components
import { CustomSelect } from '../../../components/ui/CustomSelect';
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

// Types and Utils
import { 
  RegisterFormFields,
  UserFormData,
  FormErrors,
  TouchedFields,
  FormState,
  ValidationResult,
  StepComponentProps
} from '../../../types/forms';
import { UserType } from '../../../types/user';

// ============================================
// TYPES & INTERFACES
// ============================================

/**
 * Dirección de navegación entre pasos del formulario
 */
type StepDirection = 'next' | 'prev';

/**
 * Estado del formulario de registro
 */
interface VisitanteFormState extends FormState<RegisterFormFields> {
  currentStep: number;
  direction: StepDirection;
  showPassword: boolean;
}

/**
 * Props del componente principal
 */
interface RegisterVisitanteProps {
  /** Callback cuando el registro es exitoso */
  onSuccess?: (data: UserFormData) => void;
  
  /** Callback cuando hay un error */
  onError?: (error: Error) => void;
  
  /** Datos iniciales (opcional) */
  initialData?: Partial<RegisterFormFields>;
  
  /** Callback de cancelación */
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
  // Paso 1 - Información Personal
  nombres: '',
  apellidos: '',
  genero: '',
  eps: '',
  tipoSangre: '',
  
  // Paso 2 - Datos Personales
  tipoDocumento: '',
  numeroDocumento: '',
  diaNacimiento: '',
  mesNacimiento: '',
  añoNacimiento: '',
  telefono: '',
  
  // Paso 3 - Ubicación
  pais: '',
  departamento: '',
  ciudad: '',
  direccion: '',
  
  // Paso 4 - Cuenta
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
  ,
  // Tipo de usuario por defecto para este formulario
  userType: 'visitante'
 };

const INITIAL_FORM_STATE: VisitanteFormState = {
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

const visitanteSchema = z.object({
  // Paso 1 - Información Personal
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
  // Validaciones de listas dinámicas: se validan en runtime con los datos del contexto
  tipoSangre: z.string().min(1, 'Campo obligatorio'),
  
  // Paso 2 - Datos Personales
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
    
  telefono: z.string()
    .min(1, 'Campo obligatorio'),
    
  // Paso 3 - Ubicación
  pais: z.string().min(1, 'Campo obligatorio'),
  departamento: z.string().min(1, 'Campo obligatorio'),
  ciudad: z.string().min(1, 'Campo obligatorio'),
  direccion: z.string()
    .min(1, 'Campo obligatorio')
    .min(5, 'Mínimo 5 caracteres')
    .max(200, 'Máximo 200 caracteres'),
    
  // Paso 4 - Cuenta
  email: z.string()
    .min(1, 'Campo obligatorio')
    .email('Email inválido'),
    
  password: z.string()
    .min(1, 'Campo obligatorio')
    .min(8, 'Mínimo 8 caracteres')
    .regex(/[A-Z]/, 'Falta una mayúscula')
    .regex(/[0-9]/, 'Falta un número')
    .regex(/[^A-Za-z0-9]/, 'Falta carácter especial'),
    
  confirmPassword: z.string()
    .min(1, 'Campo obligatorio'),
    
  acceptTerms: z.boolean()
    .refine((val) => val === true, 'Debe aceptar los términos')
});

// Schemas por paso
const step1Schema = visitanteSchema.pick({
  nombres: true,
  apellidos: true,
  genero: true,
  eps: true,
  tipoSangre: true
});

const step2Schema = visitanteSchema.pick({
  tipoDocumento: true,
  numeroDocumento: true,
  diaNacimiento: true,
  mesNacimiento: true,
  añoNacimiento: true,
  telefono: true
});

const step3Schema = visitanteSchema.pick({
  pais: true,
  departamento: true,
  ciudad: true,
  direccion: true
});

const step4Schema = visitanteSchema.pick({
  email: true,
  password: true,
  confirmPassword: true,
  acceptTerms: true
});

// ============================================
// COMPONENT IMPLEMENTATION
// ============================================

/**
 * Componente principal de registro de visitantes
 */
const RegisterVisitante: React.FC<RegisterVisitanteProps> = ({
  onSuccess,
  onError,
  initialData,
  onCancel
}) => {
  const navigate = useNavigate();

  // ============================================
  // STATE
  // ============================================

  const [formState, setFormState] = useState<VisitanteFormState>(() => {
    const savedData = sessionStorage.getItem('registroData');
    const savedStep = sessionStorage.getItem('registroStep');

    const isTestEnv = typeof process !== 'undefined' && process.env && process.env.NODE_ENV === 'test';

    // En entorno de test preferimos ignorar sessionStorage para evitar polución entre tests.
    const persisted = isTestEnv ? {} : (savedData ? JSON.parse(savedData) : {});

    // Normalizar initialData para ser compatible con tests / versiones antiguas
    // Algunos tests/hijos proporcionan claves como `primerNombre`/`primerApellido`.
    const normalizedInitial: Partial<RegisterFormFields> = { ...(initialData as any) } as any;
    if ((initialData as any)?.primerNombre && !(initialData as any)?.nombres) {
      (normalizedInitial as any).nombres = (initialData as any).primerNombre;
    }
    if ((initialData as any)?.primerApellido && !(initialData as any)?.apellidos) {
      (normalizedInitial as any).apellidos = (initialData as any).primerApellido;
    }

    // Preferir `initialData` si se proporciona; no queremos que datos en sessionStorage
    // sobrescriban explícitamente los valores que el invocador pasa al componente.
    const merged = {
      ...INITIAL_FORM_DATA,
      ...persisted,
      ...normalizedInitial
    };

    // No forzamos aquí el valor de `pais`. Conservar el valor de sessionStorage
    // (si existe) es importante para mantener la selección tras un refresh.

    return {
      ...INITIAL_FORM_STATE,
      data: merged,
      // En entorno de test forzamos el paso inicial a 1 para evitar polución
      // entre tests que dejan valores en sessionStorage.
      currentStep: isTestEnv ? 1 : (savedStep ? parseInt(savedStep, 10) : 1)
    };
  });

  // Referencias para timeouts
  // Use ReturnType<typeof setTimeout> for cross-env compatibility (number in browser)
  const validationTimeoutRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const inputThrottleRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const inputPendingValueRef = useRef<Record<string, string>>({});

  // Referencias para navegación
  const prevStepRef = useRef(formState.currentStep);
  const isFromPopStateRef = useRef(false);

  // Consumir datos globales de referencia (paises, eps, generos, etc.)
  // Se declara aquí para que los handlers/validaciones puedan acceder a ellos.
  const ref = useReferenceDataContext();
  const { register } = useAuth();

  // Debug: confirmar montaje en runtime (se puede eliminar después)
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log('RegisterVisitante mounted', { isLoading: ref.isLoading, paises: ref.paises?.length ?? 0 });
  }, [ref.isLoading, ref.paises?.length]);

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Valida un campo individual
   */
  const validateField = useCallback((name: keyof RegisterFormFields, value: string | boolean): string => {
    // Si los datos de referencia aún están cargando, no bloqueamos la validación
    if ((ref as any)?.isLoading) return '';
    if (typeof value === 'boolean') {
      if (name === 'acceptTerms' && !value) {
        return 'Debe aceptar los términos';
      }
      return '';
    }

    const fieldSchema = visitanteSchema.pick({ [name]: true });
    const result = fieldSchema.safeParse({ [name]: value });

    if (!result.success) {
      return result.error.issues[0].message;
    }

    // Validaciones adicionales contra listas dinámicas proporcionadas por el contexto
    const strValue = String(value).trim();

    try {
      if (name === 'genero' && ref.generos && ref.generos.length > 0) {
        if (!ref.generos.some(g => g.nombre === strValue)) return 'Género inválido';
      }

      if (name === 'tipoSangre' && ref.tiposSangre && ref.tiposSangre.length > 0) {
        if (!ref.tiposSangre.some(t => t.tipo === strValue)) return 'Tipo de sangre inválido';
      }

      if (name === 'tipoDocumento' && ref.tiposDocumento && ref.tiposDocumento.length > 0) {
        if (!ref.tiposDocumento.some(t => t.codigo === strValue || t.nombre === strValue)) return 'Tipo de documento inválido';
      }

      // Nota: permitimos EPS personalizada ("Otro") — la creación se realiza al enviar el formulario

      if (name === 'departamento' && ref.departamentos && ref.departamentos.length > 0) {
        if (!ref.departamentos.some(d => String(d.id) === strValue || d.nombre === strValue)) return 'Departamento inválido';
      }

      if (name === 'ciudad') {
        const deptVal = formState.data.departamento;
        if (deptVal) {
          const dept = ref.departamentos?.find(d => d.nombre === deptVal || String(d.id) === deptVal);
          const deptId = dept?.id;
          if (typeof deptId === 'number') {
            const cities = (ref as any).ciudadesPorDepartamento?.[deptId];
            if (cities && cities.length > 0) {
              if (!cities.some((c: any) => String(c.id) === strValue || c.nombre === strValue)) return 'Ciudad inválida';
            }
          }
        }
      }

      // Validación dinámica de teléfono basada en el país seleccionado
      if (name === 'telefono' && strValue) {
        const numerosLimpios = strValue.replace(/\D/g, '');
        
        // PRIMERO: Validar que no sea un patrón sospechoso (dígitos repetidos o secuencias)
        if (numerosLimpios.length >= 6 && !isValidPhonePattern(numerosLimpios)) {
          return PHONE_VALIDATION_MESSAGES.invalidPattern;
        }
        
        // SEGUNDO: Validar longitud según país (solo si pasó la validación de patrón)
        let codigoISO = '';
        let nombrePais = '';
        
        try {
          const phoneCountryData = sessionStorage.getItem('register_phone_selected_country_data');
          
          if (phoneCountryData) {
            const phoneCountry = JSON.parse(phoneCountryData);
            nombrePais = phoneCountry.nombre || '';
            // FIX: Usar codigo_iso si existe, sino calcularlo desde el nombre
            codigoISO = phoneCountry.codigo_iso || getCodigoIsoByNombre(phoneCountry.nombre);
          }
        } catch (e) {
          // Si falla, intentar desde formState.data.pais
        }
        
        // Si no hay país en PhoneInput, usar el país del formulario (Paso 3)
        if (!codigoISO) {
          const paisSeleccionado = formState.data.pais;
          if (paisSeleccionado && ref.paises && ref.paises.length > 0) {
            const pais = ref.paises.find((p: any) => 
              String(p.id) === paisSeleccionado || 
              p.nombre === paisSeleccionado
            );
            
            if (pais) {
              nombrePais = pais.nombre || '';
              codigoISO = getCodigoIsoByNombre(pais.nombre);
            }
          }
        }
        
        // Si tenemos un código ISO, validar la longitud
        if (codigoISO) {
          const longitudEsperada = PHONE_LENGTHS[codigoISO] || 10;
          
          if (numerosLimpios.length > 0 && numerosLimpios.length !== longitudEsperada) {
            // Mensaje personalizado según el país usando constantes centralizadas
            const paisMostrar = nombrePais || PHONE_VALIDATION_MESSAGES.defaultCountry;
            return PHONE_VALIDATION_MESSAGES.invalid(paisMostrar, longitudEsperada);
          }
        }
      }
    } catch (err) {
      // En caso de que el contexto no esté listo, no bloquear la validación básica
    }

    return '';
  }, [ref, formState.data]);

  /**
   * Valida un paso completo
   */
  const validateStep = useCallback((step: number): boolean => {
    let schema: z.ZodTypeAny;
    
    switch (step) {
      case 1: schema = step1Schema; break;
      case 2: schema = step2Schema; break;
      case 3: schema = step3Schema; break;
      case 4: schema = step4Schema; break;
      default: return false;
    }

    const result = schema.safeParse(formState.data);
    
    if (!result.success) {
      const newErrors: Partial<Record<keyof RegisterFormFields, string>> = {};
      const newTouched: TouchedFields<RegisterFormFields> = {};
      
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          const field = err.path[0] as keyof RegisterFormFields;
          newErrors[field] = err.message;
          newTouched[field] = true;
        }
      });

      setFormState(prev => ({
        ...prev,
        errors: newErrors,
        touched: { ...prev.touched, ...newTouched }
      }));

      return false;
    }

    // Validaciones adicionales contra listas dinámicas (runtime)
  const extraErrors: Partial<Record<keyof RegisterFormFields, string>> = {};

    try {
      if (step === 1) {
        const g = formState.data.genero?.trim();
        if (g && ref.generos && ref.generos.length > 0 && !ref.generos.some(x => x.nombre === g)) {
          extraErrors.genero = 'Género inválido';
        }

        const ts = formState.data.tipoSangre?.trim();
        if (ts && ref.tiposSangre && ref.tiposSangre.length > 0 && !ref.tiposSangre.some(x => x.tipo === ts)) {
          extraErrors.tipoSangre = 'Tipo de sangre inválido';
        }

        // EPS personalizada permitida; se crea en el backend al enviar
      }

      if (step === 2) {
        const td = formState.data.tipoDocumento?.trim();
        if (td && ref.tiposDocumento && ref.tiposDocumento.length > 0 && !ref.tiposDocumento.some(x => x.codigo === td || x.nombre === td)) {
          extraErrors.tipoDocumento = 'Tipo de documento inválido';
        }

        // Validación de longitud de teléfono según país seleccionado
        const telefono = formState.data.telefono?.trim();
        if (telefono) {
          const numerosLimpios = telefono.replace(/\D/g, '');
          
          // PRIMERO: Validar que no sea un patrón sospechoso (dígitos repetidos o secuencias)
          if (numerosLimpios.length >= 6 && !isValidPhonePattern(numerosLimpios)) {
            extraErrors.telefono = PHONE_VALIDATION_MESSAGES.invalidPattern;
          } else {
            // SEGUNDO: Validar longitud según país (solo si pasó la validación de patrón)
            let codigoISO = '';
            let nombrePais = '';
            
            // Intentar obtener país desde PhoneInput (sessionStorage)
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

            // Si no hay país en PhoneInput, usar país del formulario (Paso 3)
            if (!codigoISO) {
              const paisSeleccionado = formState.data.pais;
              if (paisSeleccionado && ref.paises && ref.paises.length > 0) {
                const pais = ref.paises.find((p: any) => 
                  String(p.id) === paisSeleccionado || 
                  p.nombre === paisSeleccionado
                );
                
                if (pais) {
                  nombrePais = pais.nombre || '';
                  codigoISO = getCodigoIsoByNombre(pais.nombre);
                }
              }
            }

            // Validar longitud si tenemos código ISO
            if (codigoISO) {
              const longitudEsperada = PHONE_LENGTHS[codigoISO] || 10;
              
              if (numerosLimpios.length > 0 && numerosLimpios.length !== longitudEsperada) {
                const paisMostrar = nombrePais || PHONE_VALIDATION_MESSAGES.defaultCountry;
                extraErrors.telefono = PHONE_VALIDATION_MESSAGES.invalid(paisMostrar, longitudEsperada);
              }
            }
          }
        }
      }

      if (step === 3) {
        const dept = formState.data.departamento?.trim();
        if (dept && ref.departamentos && ref.departamentos.length > 0 && !ref.departamentos.some(x => String(x.id) === dept || x.nombre === dept)) {
          extraErrors.departamento = 'Departamento inválido';
        }

        const city = formState.data.ciudad?.trim();
        if (city) {
          const deptObj = ref.departamentos?.find(d => d.nombre === formState.data.departamento || String(d.id) === formState.data.departamento);
          const deptId = deptObj?.id;
          if (typeof deptId === 'number') {
            const cities = (ref as any).ciudadesPorDepartamento?.[deptId];
            if (cities && cities.length > 0 && !cities.some((c: any) => String(c.id) === city || c.nombre === city)) {
              extraErrors.ciudad = 'Ciudad inválida';
            }
          }
        }
      }

      // Paso 4: validar que la confirmación de contraseña coincida
      if (step === 4) {
        if (formState.data.password !== formState.data.confirmPassword) {
          extraErrors.confirmPassword = 'Las contraseñas no coinciden';
        }
      }
    } catch (err) {
      // Si el contexto no está listo, no hacemos más verificaciones aquí
    }

    if (Object.keys(extraErrors).length > 0) {
      setFormState(prev => ({
        ...prev,
        errors: { ...prev.errors, ...extraErrors },
        touched: { ...prev.touched }
      }));

      return false;
    }

    return true;
  }, [formState.data, ref]);

  /**
   * Maneja cambios en los campos
   */
  const handleFieldChange = useCallback((name: keyof RegisterFormFields, value: string | boolean) => {
    setFormState(prev => ({
      ...prev,
      data: { ...prev.data, [name]: value }
    }));

    if (validationTimeoutRef.current[name]) {
      clearTimeout(validationTimeoutRef.current[name]);
    }

    validationTimeoutRef.current[name] = setTimeout(() => {
      const error = validateField(name, value);
      
      setFormState(prev => ({
        ...prev,
        errors: error ? { ...prev.errors, [name]: error } 
                     : (({ [name]: _, ...rest }) => rest)(prev.errors)
      }));
    }, 300);
  }, [validateField]);

  /**
   * Maneja el evento blur de los campos
   */
  const handleFieldBlur = useCallback((name: keyof RegisterFormFields) => {
    setFormState(prev => ({
      ...prev,
      touched: { ...prev.touched, [name]: true }
    }));

    const value = formState.data[name];
    const error = validateField(name, value);

    setFormState(prev => ({
      ...prev,
      errors: error ? { ...prev.errors, [name]: error }
                   : (({ [name]: _, ...rest }) => rest)(prev.errors)
    }));
  }, [formState.data, validateField]);

  /**
   * Limpia el error y touched de un campo específico
   * Útil cuando se resetea un campo dependiente (ej: ciudad al cambiar departamento)
   */
  const clearFieldError = useCallback((name: keyof RegisterFormFields) => {
    setFormState(prev => {
      const { [name]: _, ...restErrors } = prev.errors;
      const { [name]: __, ...restTouched } = prev.touched;
      return {
        ...prev,
        errors: restErrors,
        touched: restTouched
      };
    });
  }, []);

  /**
   * Maneja el cambio de país en el campo teléfono
   * Limpia el estado touched para evitar mostrar error "Campo obligatorio"
   */
  const handlePhoneCountryChange = useCallback((name: keyof RegisterFormFields) => {
    clearFieldError(name);
  }, [clearFieldError]);

  /**
   * Toggle de visibilidad de contraseña
   */
  const handleTogglePassword = useCallback(() => {
    setFormState(prev => ({
      ...prev,
      showPassword: !prev.showPassword
    }));
  }, []);

  /**
   * Avanza al siguiente paso
   */
  const handleNext = useCallback(() => {
    if (formState.currentStep >= TOTAL_STEPS) return;
    
    // Usar requestAnimationFrame para asegurar que el DOM y el estado estén sincronizados
    requestAnimationFrame(() => {
      // Validar el paso actual
      if (!validateStep(formState.currentStep)) return;

      setFormState(prev => ({
        ...prev,
        currentStep: prev.currentStep + 1,
        direction: 'next',
        errors: {},
        touched: {}
      }));

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, [formState.currentStep, validateStep]);

  /**
   * Retrocede al paso anterior
   */
  const handlePrev = useCallback(() => {
    // Si estamos en el primer paso, interpretamos "volver" como volver
    // a la página anterior (selección de tipo de usuario). Usamos
    // una navegación explícita para garantizar comportamiento consistente
    // incluso si la pila de history fue manipulada.
    if (formState.currentStep <= 1) {
      navigate('/register');
      return;
    }

    setFormState(prev => ({
      ...prev,
      currentStep: prev.currentStep - 1,
      direction: 'prev',
      errors: {},
      touched: {}
    }));

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [formState.currentStep]);

  /**
   * Maneja el envío del formulario
   */
  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();

    // Validar todo el formulario antes de enviar. Si hay errores, la función
    // validateForm marcará los campos tocados y moverá el paso al primer error.
    if (!validateForm()) return;

    // Extra guard: asegurar que las contraseñas coincidan (por si validateForm fue omitido)
    if (formState.data.password !== formState.data.confirmPassword) {
      setFormState(prev => ({ ...prev, errors: { ...prev.errors, confirmPassword: 'Las contraseñas no coinciden' }, touched: { ...prev.touched, confirmPassword: true }, currentStep: 4 }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setFormState(prev => ({ ...prev, isSubmitting: true }));

    try {
        // Construir UserFormData (excluir campos de confirmación y aceptación)
        const { confirmPassword, acceptTerms, ...rest } = formState.data as RegisterFormFields & { [key: string]: any };
        const visitanteData: UserFormData = { ...(rest as Omit<RegisterFormFields, 'confirmPassword' | 'acceptTerms'>) };

        // Preparar payload completo esperado por el backend (IDs cuando aplique)
        const nombreCompleto = `${formState.data.nombres} ${formState.data.apellidos}`.trim();

  const tipoDocumentoObj = ref.tiposDocumento?.find(t => t.codigo === formState.data.tipoDocumento || t.nombre === formState.data.tipoDocumento);
  let epsObj = ref.eps?.find(e => e.nombre === formState.data.eps);
        const paisObj = ref.paises?.find(p => p.nombre === formState.data.pais || p.codigo_iso === formState.data.pais);

        const fechaNacimiento = ((): string | undefined => {
          const d = String(formState.data.diaNacimiento || '').padStart(2, '0');
          const m = String(formState.data.mesNacimiento || '').padStart(2, '0');
          const y = String(formState.data.añoNacimiento || '');
          if (d && m && y) return `${y}-${m}-${d}`;
          return undefined;
        })();

        const cleanedPhone = String(formState.data.telefono || '').replace(/\D/g, '');

        // Si el usuario ha escrito una EPS que no existe, crearla en el backend
        if (!epsObj && formState.data.eps && typeof (ref as any).addEPS === 'function') {
          try {
            const created = await (ref as any).addEPS(formState.data.eps);
            if (created) epsObj = created;
          } catch (err) {
            console.warn('No se pudo crear EPS personalizada:', err);
          }
        }

        const payload: Record<string, any> = {
          name: nombreCompleto,
          email: formState.data.email,
          password: formState.data.password,
          userType: (formState.data.userType as any) || 'visitante',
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

        // Registrar usando el contexto de Auth para centralizar almacenamiento y estado
        await register(payload as any);

        // Llamado de éxito con los datos locales (el contexto ya guardó user/token)
        onSuccess?.(visitanteData);

        // Redirigir automáticamente al dashboard (mejor UX tras registro)
        try {
          navigate('/dashboard');
        } catch (e) {
          // ignore navigation errors
        }
      
      // Limpiar datos guardados
      sessionStorage.removeItem('registroStep');
      sessionStorage.removeItem('registroData');

    } catch (error) {
      // Propagar error al callback y añadir error global simple en el estado
      onError?.(error as Error);
      const message = error instanceof Error ? error.message : 'Error desconocido';
      // _global no está tipado en la interfaz de errores; castear para evitar warnings
      setFormState(prev => ({ ...prev, errors: { ...prev.errors, _global: message } as any }));
    } finally {
      setFormState(prev => ({ ...prev, isSubmitting: false }));
    }
  }, [formState.data, formState.currentStep, validateStep, onSuccess, onError]);

  /**
   * Valida el formulario completo y sitúa el usuario en el primer paso con errores
   */
  const validateForm = useCallback((): boolean => {
    const result = visitanteSchema.safeParse(formState.data);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      const allTouched: Record<string, boolean> = {};

      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          const fieldName = String(err.path[0]);
          fieldErrors[fieldName] = err.message;
          allTouched[fieldName] = true;
        }
      });

      // Mapear primer campo con error al paso correspondiente
      const errorSteps = Object.keys(fieldErrors).map((field) => {
        if (['nombres', 'apellidos', 'genero', 'eps', 'tipoSangre'].includes(field)) return 1;
        if (['tipoDocumento', 'numeroDocumento', 'diaNacimiento', 'mesNacimiento', 'añoNacimiento', 'telefono'].includes(field)) return 2;
        if (['pais', 'departamento', 'ciudad', 'direccion'].includes(field)) return 3;
        return 4;
      });

      const firstErrorStep = Math.min(...errorSteps);

      setFormState(prev => ({
        ...prev,
        errors: { ...prev.errors, ...fieldErrors },
        touched: { ...prev.touched, ...allTouched },
        currentStep: firstErrorStep
      }));

      // Hacer scroll al top para que el usuario vea el error
      window.scrollTo({ top: 0, behavior: 'smooth' });

      return false;
    }

    // Comprobación cross-field: contraseñas coincidentes
    if ((formState.data.password || '') !== (formState.data.confirmPassword || '')) {
      setFormState(prev => ({
        ...prev,
        errors: { ...prev.errors, confirmPassword: 'Las contraseñas no coinciden' },
        touched: { ...prev.touched, confirmPassword: true },
        currentStep: 4
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return false;
    }

    return true;
  }, [formState.data]);


  // Añadir comprobación cross-field de contraseñas también en validateForm
  // (por si alguien llama a validateForm directamente)
  useEffect(() => {
    // No hacemos nada aquí, la comprobación se realiza justo antes del submit
    // Mantener este effect como punto de extensión futuro si se requiere validación en tiempo real
  }, [formState.data.password, formState.data.confirmPassword]);

  // ============================================
  // EFFECTS
  // ============================================

  // Persistir estado en sessionStorage
  useEffect(() => {
    try {
      // Clonar datos antes de serializar para no mutar el estado React
      const toSave: any = { ...formState.data };

      // Normalizar 'departamento' para evitar formatos como "1 Amazonas"
      // Guardamos siempre el id en string cuando sea posible.
      const rawDept = String(toSave.departamento || '').trim();
      if (rawDept) {
        const m = rawDept.match(/^(\d+)\s*[-–—]?\s*(.*)$/);
        if (m) {
          // Si viene con prefijo numérico, guardamos solo el id
          toSave.departamento = m[1];
          // También intentar resolver el nombre y guardarlo como etiqueta
          try {
            const foundLabel = ref.departamentos?.find(d => String(d.id) === m[1]);
            if (foundLabel) {
              toSave.departamentoLabel = String(foundLabel.nombre);
            }
          } catch (e) {
            // ignore
          }
        } else if (ref && Array.isArray(ref.departamentos) && ref.departamentos.length > 0) {
          // Si viene el nombre del departamento, intentar resolverlo a id
          const found = ref.departamentos.find(d => String(d.nombre) === rawDept || String(d.id) === rawDept);
          if (found) toSave.departamento = String(found.id);
          // Guardar también la etiqueta para renderizar inmediatamente
          if (found) toSave.departamentoLabel = String(found.nombre);
        }
      }
      // Normalizar/guardar etiqueta para ciudad si es posible
      try {
        const rawCity = String(toSave.ciudad || '').trim();
        if (rawCity) {
          // Buscar en todas las ciudades conocidas en ref.ciudadesPorDepartamento
          const cp = (ref as any).ciudadesPorDepartamento as Record<number, any[]> || {};
          let foundCity: any = undefined;
          Object.values(cp).some((arr) => {
            if (!Array.isArray(arr)) return false;
            const f = arr.find((c: any) => String(c.id) === rawCity || String(c.nombre) === rawCity);
            if (f) {
              foundCity = f;
              return true;
            }
            return false;
          });
          // También intentar en ref.ciudades si existe
          if (!foundCity && (ref as any).ciudades && Array.isArray((ref as any).ciudades)) {
            const f2 = (ref as any).ciudades.find((c: any) => String(c.id) === rawCity || String(c.nombre) === rawCity);
            if (f2) foundCity = f2;
          }
          if (foundCity) {
            toSave.ciudad = String(foundCity.id ?? foundCity.nombre ?? toSave.ciudad);
            toSave.ciudadLabel = String(foundCity.nombre ?? foundCity.id ?? toSave.ciudad);
          }
        }
      } catch (e) {
        // ignore
      }

      sessionStorage.setItem('registroStep', formState.currentStep.toString());
      sessionStorage.setItem('registroData', JSON.stringify(toSave));
    } catch (e) {
      // En caso de error de serialización no rompemos la aplicación
      try {
        sessionStorage.setItem('registroStep', formState.currentStep.toString());
        sessionStorage.setItem('registroData', JSON.stringify({}));
      } catch (ee) {
        // swallow
      }
    }
  }, [formState.currentStep, formState.data, ref.departamentos]);

  // Si al montar o cuando se cargan las referencias falta la etiqueta legible
  // para `departamento` (p.ej. solo tenemos el id en el storage), intentar
  // resolverla a partir de `ref.departamentos` y actualizar el estado local
  // para que los selects puedan mostrar la etiqueta inmediatamente.
  useEffect(() => {
    try {
      if (ref && Array.isArray(ref.departamentos) && ref.departamentos.length > 0) {
        const rawDept = String(formState.data.departamento || '').trim();
        const currentLabel = (formState.data as any).departamentoLabel;
        if (rawDept && !currentLabel) {
          const found = ref.departamentos.find(d => String(d.id) === rawDept || String(d.nombre) === rawDept);
          if (found) {
            setFormState(prev => ({
              ...prev,
              data: { ...prev.data, departamentoLabel: String(found.nombre) }
            }));
          }
        }
      }
    } catch (e) {
      // swallow
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref.departamentos]);

  // Manejar navegación del navegador
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const step = event.state?.step;
      
      if (step && step >= 1 && step <= TOTAL_STEPS) {
        const direction = step > prevStepRef.current ? 'next' : 'prev';
        prevStepRef.current = step;
        isFromPopStateRef.current = true;
        
        setFormState(prev => ({
          ...prev,
          currentStep: step,
          direction
        }));
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Escribir en el history cuando el paso cambia (para que el navegador
  // adelante/atrás funcione). Si el cambio vino de popstate, no añadimos otra entrada.
  useEffect(() => {
    if (isFromPopStateRef.current) {
      // Se está navegando mediante forward/back del navegador: evitar push
      isFromPopStateRef.current = false;
      prevStepRef.current = formState.currentStep;
      return;
    }

    if (formState.currentStep === 1) {
      window.history.replaceState({ step: formState.currentStep }, '', window.location.pathname);
    } else {
      window.history.pushState({ step: formState.currentStep }, '', window.location.pathname);
    }

    prevStepRef.current = formState.currentStep;
  }, [formState.currentStep]);

  // Limpiar timeouts al desmontar
  useEffect(() => {
    return () => {
      Object.values(validationTimeoutRef.current).forEach(clearTimeout);
      Object.values(inputThrottleRef.current).forEach(clearTimeout);
    };
  }, []);

  // Limpiar errors y touchedFields específicos del paso 4 cuando se carga
  // Se ejecuta tanto al navegar como al recargar la página
  useEffect(() => {
    if (formState.currentStep === 4) {
      setFormState(prev => {
        // Limpiar solo errores de campos del paso 4
        const { email, password, confirmPassword, acceptTerms, ...restErrors } = prev.errors;
        const { email: e1, password: e2, confirmPassword: e3, acceptTerms: e4, ...restTouched } = prev.touched;
        
        return {
          ...prev,
          errors: restErrors,
          touched: restTouched
        };
      });
    }
  }, [formState.currentStep]);

  // Inicializar país por defecto desde las listas de referencia cuando estén disponibles
  // Nota: no seleccionamos un país por defecto automáticamente.
  // Anteriormente se establecía 'Colombia' si existía en las listas de referencia,
  // pero eso provoca que el select muestre siempre Colombia preseleccionado.
  // Dejamos que el usuario elija el país explícitamente o que el formulario
  // conserve el valor existente en sessionStorage/initialData.

  // ============================================
  // RENDER
  // ============================================

  // Nota: ya no mostramos un card de depuración aquí. Renderizamos el formulario
  // incluso si las listas de referencia están cargándose para que el layout
  // y las transiciones CSS permanezcan consistentes con el resto de páginas.

  const stepProps: StepComponentProps = {
    formState,
    onFieldChange: handleFieldChange,
    onFieldBlur: handleFieldBlur,
    onClearFieldError: clearFieldError,
    onTogglePassword: handleTogglePassword,
    onPhoneCountryChange: handlePhoneCountryChange
  };
  return (
    <div className="registerContainer" data-testid="register-visitante-container">
      <div className="registerBox">
        {/* Logo */}
        <img
          src={logoSanEmigdio}
          alt="Logo Parque San Emigdio"
          className="registerParkLogo parkLogo"
          data-testid="park-logo"
        />

        {/* Título */}
        <h1 className="registerTitle" data-testid="register-title">Registro Visitante</h1>
        <ProgressIndicator 
          currentStep={formState.currentStep}
          totalSteps={TOTAL_STEPS}
          titles={STEP_TITLES}
        />

        <form onSubmit={handleSubmit} className="registerForm" data-testid="register-form">
          <div data-testid="step-1-personal-info" className={`registerFormStep ${formState.currentStep === 1 ? 'active' : ''} ${formState.direction === 'prev' ? 'reverse' : ''}`}>
            {formState.currentStep === 1 && <Step1 {...stepProps} />}
          </div>

          <div data-testid="step-2-documentacion" className={`registerFormStep ${formState.currentStep === 2 ? 'active' : ''} ${formState.direction === 'prev' ? 'reverse' : ''}`}>
            {formState.currentStep === 2 && <Step2 {...stepProps} />}
          </div>

          <div data-testid="step-3-ubicacion" className={`registerFormStep ${formState.currentStep === 3 ? 'active' : ''} ${formState.direction === 'prev' ? 'reverse' : ''}`}>
            {formState.currentStep === 3 && <Step3 {...stepProps} />}
          </div>

          <div data-testid="step-4-cuenta" className={`registerFormStep ${formState.currentStep === 4 ? 'active' : ''} ${formState.direction === 'prev' ? 'reverse' : ''}`}>
            {formState.currentStep === 4 && <Step4 {...stepProps} />}
          </div>

          <StepNavigation
            currentStep={formState.currentStep}
            totalSteps={TOTAL_STEPS}
            isSubmitting={formState.isSubmitting}
            onPrev={handlePrev}
            onNext={handleNext}
            // Si no se proporciona onCancel desde el padre, navegamos a /register
            onCancel={onCancel ?? (() => navigate('/register'))}
          />
        </form>
      </div>
    </div>
  );
};

export default RegisterVisitante;