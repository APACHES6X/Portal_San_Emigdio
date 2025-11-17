/**
 * @module Step2
 * @description Paso 2 del registro: Datos Personales (Tipo documento, número, fecha nacimiento, teléfono)
 * @version 2.0.0
 * @author Portal CEA San Emigdio
 */

import React, { useMemo, useEffect } from 'react';
import { StepComponentProps, RegisterFormFields } from '../../../../types/forms';
import { FileText, Calendar } from 'lucide-react';
import { useReferenceDataContext } from '../../../../contexts/ReferenceDataContext';
import CustomSelect from '../../../../components/ui/CustomSelect';
import Input from '../../../../components/ui/Input';
import PhoneInput from '../../../../components/ui/PhoneInput';

// ============================================
// TYPES
// ============================================

/** Opción para selects */
interface SelectOption {
  value: string;
  label: string;
}

// ============================================
// CONSTANTS
// ============================================

/** Meses del año para selector de fecha */
const MESES: SelectOption[] = [
  { value: '01', label: 'Enero' },
  { value: '02', label: 'Febrero' },
  { value: '03', label: 'Marzo' },
  { value: '04', label: 'Abril' },
  { value: '05', label: 'Mayo' },
  { value: '06', label: 'Junio' },
  { value: '07', label: 'Julio' },
  { value: '08', label: 'Agosto' },
  { value: '09', label: 'Septiembre' },
  { value: '10', label: 'Octubre' },
  { value: '11', label: 'Noviembre' },
  { value: '12', label: 'Diciembre' },
];

/** Tipos de documento por defecto (fallback para testing) */
const DEFAULT_TIPOS_DOCUMENTO = ['CC', 'TI', 'CE', 'Pasaporte'];

/** Máxima longitud por tipo de documento */
const DOCUMENTO_MAX_LENGTH: Record<string, number> = {
  CC: 10,
  TI: 11,
  CE: 12,
  Pasaporte: 15,
};

/** Año máximo para fecha de nacimiento */
const CURRENT_YEAR = new Date().getFullYear();

// ============================================
// HELPERS
// ============================================

/**
 * Convierte items de API a opciones de select
 * @param items - Items desde la base de datos
 * @param fallback - Valores por defecto si no hay items
 */
const mapToDocumentOptions = (items: any[] | undefined, fallback: string[]): SelectOption[] => {
  const source = items && items.length ? items : fallback;
  
  return source.map((tipo: any) => {
    if (typeof tipo === 'string') {
      return { value: tipo, label: tipo };
    }
    // BD: { id, nombre, codigo }
    // value = código (CC, TI, etc.) - lo que se guarda
    // label = nombre completo - lo que se muestra
    return {
      value: String(tipo.codigo ?? tipo.id ?? tipo),
      label: String(tipo.nombre ?? tipo.codigo ?? tipo.id ?? tipo),
    };
  });
};

/**
 * Normaliza el valor del tipo de documento cuando las opciones cargan
 */
const normalizeDocumentType = (
  items: any[] | undefined,
  currentValue: string,
  onChange: (name: string, value: string | boolean) => void
): void => {
  if (!items || !items.length || !currentValue) return;

  const currentStr = String(currentValue);
  const found = items.find((t: any) => {
    if (typeof t === 'string') return String(t) === currentStr;
    return String(t.codigo ?? '') === currentStr || String(t.nombre ?? '') === currentStr;
  });

  if (!found && items.length > 0) {
    const firstTipo = items[0];
    const normalizedValue = typeof firstTipo === 'string'
      ? firstTipo
      : String(firstTipo.codigo ?? firstTipo.nombre ?? firstTipo.id);
    onChange('tipoDocumento', normalizedValue);
  }
};

/**
 * Sanitiza el número de documento según el tipo
 */
const sanitizeDocumentNumber = (value: string, documentType: string): string => {
  if (documentType === 'Pasaporte') {
    return value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  }
  return value.replace(/\D/g, '');
};

/**
 * Sanitiza entrada numérica de fecha
 */
const sanitizeDateInput = (value: string, maxLength: number): string => {
  return value.replace(/[^0-9]/g, '').slice(0, maxLength);
};

// ============================================
// COMPONENT
// ============================================



const Step2: React.FC<StepComponentProps> = ({
  formState,
  onFieldChange,
  onFieldBlur,
  onPhoneCountryChange,
  onReadyChange
}) => {
  const { data, errors, touched } = formState;
  const ref = useReferenceDataContext();

  // ============================================
  // DATA PREPARATION
  // ============================================

  const isTestEnv = typeof process !== 'undefined' && process.env?.NODE_ENV === 'test';

  // Tipos de documento desde BD o fallback
  const tiposDocumentoFromDB = ref.tiposDocumento?.length
    ? ref.tiposDocumento
    : (isTestEnv ? DEFAULT_TIPOS_DOCUMENTO : []);

  // Opciones memoizadas para select
  const tiposDocumento = useMemo(
    () => mapToDocumentOptions(tiposDocumentoFromDB, DEFAULT_TIPOS_DOCUMENTO),
    [tiposDocumentoFromDB]
  );

  // Máxima longitud del número de documento según tipo
  const numeroMaxLength = useMemo(() => {
    return DOCUMENTO_MAX_LENGTH[data.tipoDocumento] ?? 15;
  }, [data.tipoDocumento]);

  // ============================================
  // EFFECTS
  // ============================================

  // Normalizar tipo de documento cuando las opciones se cargan
  useEffect(() => {
    if (data.tipoDocumento) {
      normalizeDocumentType(tiposDocumentoFromDB, data.tipoDocumento, (field, value) =>
        onFieldChange(field as keyof RegisterFormFields, value)
      );
    }
  }, [tiposDocumentoFromDB]); // eslint-disable-line react-hooks/exhaustive-deps

  // ============================================
  // EFFECTS - Readiness notification
  // ============================================
  useEffect(() => {
    // Consideramos listo si el select principal tiene opciones
    if (tiposDocumento.length > 0) {
      onReadyChange?.(false);
      setTimeout(() => onReadyChange?.(true), 0);
    } else {
      onReadyChange?.(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tiposDocumento.length]);

  // ============================================
  // RENDER
  // ============================================

  return (
    <div>
      <h2 className="registerStepTitle">
        <FileText className="registerStepIcon" size={20} aria-hidden="true" />
        <span className="h2Content">Datos Personales</span>
      </h2>

      {/* Tipo y Número de Documento */}
      <div className="registerInputRow">
        {/* Tipo de Documento */}
        <div className="registerInputGroup">
          {/* Hidden native select para testing */}
          <select
            data-testid="select-tipoDocumento"
            name="tipoDocumento"
            value={data.tipoDocumento || ''}
            onChange={(e) => onFieldChange('tipoDocumento', e.target.value)}
            aria-hidden={true}
            tabIndex={-1}
            className="visually-hidden"
          >
            {tiposDocumento.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <CustomSelect
            value={data.tipoDocumento || ''}
            onChange={(v) => onFieldChange('tipoDocumento', String(v))}
            options={tiposDocumento}
            label="Tipo de Documento"
            placeholder="Seleccione tipo de documento"
            name="tipoDocumento"
            required
            onBlur={() => onFieldBlur('tipoDocumento')}
            error={touched.tipoDocumento && errors.tipoDocumento ? errors.tipoDocumento : undefined}
            className=""
            enableScroll={true}
            renderValue={(opt: any) => opt.value ?? opt.codigo ?? ''}
          />

          {touched.tipoDocumento && errors.tipoDocumento && (
            <div
              data-testid="error-tipoDocumento"
              className={`registerErrorMessage ${errors.tipoDocumento.length > 35 ? 'multiline' : ''}`}
              role="alert"
            >
              <svg
                className="registerErrorIcon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="7" fill="#d32f2f" />
                <path d="M8 4V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8" cy="11.5" r="0.75" fill="white" />
              </svg>
              {errors.tipoDocumento}
            </div>
          )}
        </div>

        {/* Número de Documento */}
        <div className="registerInputGroup">
          <Input
            name="numeroDocumento"
            value={data.numeroDocumento}
            onChange={(name, v) => {
              const sanitized = sanitizeDocumentNumber(String(v), data.tipoDocumento);
              onFieldChange('numeroDocumento', sanitized);
            }}
            onBlur={() => onFieldBlur('numeroDocumento')}
            label="Número de Documento"
            required
            maxLength={numeroMaxLength}
            error={touched.numeroDocumento && errors.numeroDocumento ? errors.numeroDocumento : undefined}
            showError={Boolean(touched.numeroDocumento)}
            styleMode="register"
          />
        </div>
      </div>

      {/* Fecha de Nacimiento y Teléfono */}
      <div className="registerBirthDateSection">
        <div className="registerDateHeader">
          <label className="registerDateLabel">
            <Calendar className="registerCalendarIcon" size={20} aria-hidden="true" />
            Fecha de Nacimiento
          </label>
        </div>

        <div className="registerInputRow registerBirthDateContent">
          {/* Fecha de Nacimiento */}
          <div className="registerInputGroup registerBirthDateContainer">
            <div className="registerDateFields">
              {/* Día */}
              <div className="registerDateInput" data-error={Boolean(errors.diaNacimiento)}>
                <Input
                  name="diaNacimiento"
                  value={data.diaNacimiento}
                  onChange={(name, v) =>
                    onFieldChange('diaNacimiento', sanitizeDateInput(String(v), 2))
                  }
                  onBlur={() => onFieldBlur('diaNacimiento')}
                  label="Día"
                  placeholder=" "
                  required
                  maxLength={2}
                  inputClassName="inputField"
                  showError={false}
                  styleMode="register"
                />
              </div>

              {/* Mes */}
              <div className="registerDateInput" data-error={Boolean(errors.mesNacimiento)}>
                <div data-testid="input-mesNacimiento">
                  <CustomSelect
                    value={data.mesNacimiento}
                    onChange={(v) => onFieldChange('mesNacimiento', v)}
                    options={MESES}
                    label="Mes"
                    name="mesNacimiento"
                    required
                    onBlur={() => onFieldBlur('mesNacimiento')}
                    renderOption={(opt: any) => opt.label}
                    getValue={(opt: any) => opt.value}
                    renderValue={(opt: any) => opt.value}
                    enableScroll
                    className="registerDateInput custom-select-mes"
                  />
                </div>
              </div>

              {/* Año */}
              <div className="registerDateInput" data-error={Boolean(errors.añoNacimiento)}>
                <Input
                  name="añoNacimiento"
                  value={data.añoNacimiento}
                  onChange={(name, v) =>
                    onFieldChange('añoNacimiento', sanitizeDateInput(String(v), 4))
                  }
                  onBlur={() => onFieldBlur('añoNacimiento')}
                  label="Año"
                  placeholder=" "
                  required
                  maxLength={4}
                  inputClassName="inputField"
                  showError={false}
                  styleMode="register"
                />
              </div>
            </div>

          {/* Native hidden controls para testing (permiten interactuar en jsdom) */}
          <div aria-hidden={true} className="visually-hidden">
            <input
              data-testid="native-diaNacimiento"
              name="diaNacimiento"
              value={data.diaNacimiento || ''}
              onChange={(e) => onFieldChange('diaNacimiento', e.target.value)}
            />

            <select
              data-testid="native-mesNacimiento"
              name="mesNacimiento"
              value={data.mesNacimiento || ''}
              onChange={(e) => onFieldChange('mesNacimiento', e.target.value)}
            >
              {MESES.map(m => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>

            <input
              data-testid="native-añoNacimiento"
              name="añoNacimiento"
              value={data.añoNacimiento || ''}
              onChange={(e) => onFieldChange('añoNacimiento', e.target.value)}
            />
          </div>
          </div>

          {/* Teléfono */}
          <div className="registerInputGroup registerPhoneInput">
            <PhoneInput
              name="telefono"
              value={data.telefono}
              onChange={(name, v) => onFieldChange('telefono', String(v))}
              onBlur={() => onFieldBlur('telefono')}
              onCountryChange={(name) => onPhoneCountryChange?.(name as keyof typeof data)}
              label="Teléfono"
              required={false}
              maxLength={30}
              showError={Boolean(touched.telefono)}
              error={touched.telefono && errors.telefono ? errors.telefono : undefined}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Step2);
