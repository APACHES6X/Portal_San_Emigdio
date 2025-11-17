import { UserType } from './user';
import { User } from '../../../Backend/src/types/index';

// ============================================
// TIPOS BÁSICOS Y ENUMS
// ============================================

/**
 * Tipos de género permitidos
 * @type Genero
 */
export type Genero = 'Masculino' | 'Femenino' | 'Otro' | 'No binario' | 'Prefiero no decir';

/**
 * Tipos de sangre permitidos
 * @type TipoSangre
 */
export type TipoSangre = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

/**
 * Tipos de documento permitidos
 * @type TipoDocumento
 */
export type TipoDocumento = 'CC' | 'TI' | 'CE' | 'PA' | 'PEP' | 'RC';

// ============================================
// INTERFACES BASE
// ============================================

/**
 * Interface base para todos los formularios
 * @interface FormData
 */
export interface FormData {
  [key: string]: string | boolean | number | undefined;
}

/**
 * Campos básicos de autenticación
 * @interface AuthFormFields
 */
export interface AuthFormFields {
  email: string;
  password: string;
}

// ============================================
// INTERFACES DE FORMULARIOS
// ============================================

/**
 * Formulario de inicio de sesión
 * @interface LoginFormData
 * @extends AuthFormFields
 */
export interface LoginFormData extends AuthFormFields {}

/**
 * Formulario de registro universal para todos los usuarios
 * @interface RegisterFormFields
 */
export interface RegisterFormFields {
  // Paso 1 - Información Personal
  nombres: string;
  apellidos: string;
  genero: Genero | '';
  eps: string;
  tipoSangre: TipoSangre | '';
  userType: UserType;  // Tipo de usuario (estudiante, instructor, admin, etc.)
  
  // Paso 2 - Datos Personales
  tipoDocumento: TipoDocumento | '';
  numeroDocumento: string;
  diaNacimiento: string;
  mesNacimiento: string;
  añoNacimiento: string;
  telefono: string;
  
  // Paso 3 - Ubicación
  pais: string;
  departamento: string;
  ciudad: string;
  direccion: string;
  
  // Paso 4 - Cuenta
  email: string;
  password: string;
  
  // Paso 5 - Términos y Condiciones
  aceptaTerminos?: boolean;
  aceptaPrivacidad?: boolean;
  confirmaInformacion?: boolean;
}

/**
 * Datos del formulario preparados para la API
 * @interface UserFormData
 */
export interface UserFormData extends RegisterFormFields {}

/**
 * Formulario de recuperación de contraseña
 * @interface ForgotPasswordFormData
 */
export interface ForgotPasswordFormData {
  email: string;
}

/**
 * Formulario de restablecimiento de contraseña
 * @interface ResetPasswordFormData
 */
export interface ResetPasswordFormData {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

// ============================================
// TIPOS DE UTILIDAD
// ============================================

/**
 * Errores de formulario
 * @type FormErrors
 */
export type FormErrors<T = string> = {
  [key: string]: T;
} & {
  /** Mensaje de error global no asociado a un campo concreto */
  _global?: string;
};

/**
 * Resultado de validación
 * @interface ValidationResult
 */
export interface ValidationResult {
  isValid: boolean;
  errors: Record<keyof RegisterFormFields, string>;
}

/**
 * Campos tocados en un formulario
 * @type TouchedFields
 */
export type TouchedFields<T> = {
  [K in keyof T]?: boolean;
};

/**
 * Estado base de un formulario
 * @interface FormState
 */
export interface FormState<T> {
  data: T;
  errors: Partial<Record<keyof T, string>>;
  touched: TouchedFields<T>;
  isSubmitting: boolean;
  isValid: boolean;
}

/**
 * Estado del formulario de registro por pasos
 * @interface RegisterFormState
 */
export interface RegisterFormState extends FormState<RegisterFormFields> {
  currentStep: number;
  direction: 'next' | 'prev';
  showPassword: boolean;
}

// ============================================
// PROPS DE COMPONENTES
// ============================================

/**
 * Props para componentes de paso del registro
 * @interface StepComponentProps
 */
export interface StepComponentProps {
  formState: RegisterFormState;
  onFieldChange: (name: keyof RegisterFormFields, value: string | boolean) => void;
  onFieldBlur: (name: keyof RegisterFormFields) => void;
  onClearFieldError?: (name: keyof RegisterFormFields) => void;
  onTogglePassword?: () => void;
  onPhoneCountryChange?: (name: keyof RegisterFormFields) => void;
  onOpenModal?: () => void;
  /** Callback para notificar si el paso está listo/renderizado completamente */
  onReadyChange?: (ready: boolean) => void;
}

/**
 * Props para componentes de navegación entre pasos
 * @interface StepNavigationProps
 */
export interface StepNavigationProps {
  currentStep: number;
  totalSteps: number;
  isSubmitting: boolean;
  onPrev: () => void;
  onNext: () => void;
  /** @deprecated No longer needed - onPrev handles both back and cancel */
  onCancel?: () => void;
}

/**
 * Props para el indicador de progreso
 * @interface ProgressIndicatorProps
 */
export interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  titles: readonly string[];
}

// Backwards-compatible aliases used across registration pages
export type VisitanteFormData = UserFormData;
export type DocenteFormData = UserFormData;
export type EstudianteFormData = UserFormData;
export type PromotorFormData = UserFormData;
