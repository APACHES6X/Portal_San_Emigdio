/**
 * Step1 - Información Personal del formulario de registro
 * @module Step1
 * @version 2.0.0
 */

import React, { useEffect, useMemo } from 'react';
import { User } from 'lucide-react';
import { StepComponentProps, RegisterFormFields } from '../../../../types/forms';
import { useReferenceDataContext } from '../../../../contexts/ReferenceDataContext';
import { CustomSelect } from '../../../../components/ui/CustomSelect';
import Input from '../../../../components/ui/Input';

// ============================================
// TYPES
// ============================================

type SelectOption = { value: string; label: string };

// ============================================
// CONSTANTS
// ============================================

const DEFAULT_GENEROS = ['Masculino', 'Femenino', 'Otro', 'No binario', 'Prefiero no decir'];
const DEFAULT_TIPOS_SANGRE = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
const DEFAULT_EPS = ['Salud Total', 'Nueva EPS', 'Coomeva', 'Sura'];

const HIDDEN_INPUT_STYLE: React.CSSProperties = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0,0,0,0)',
  border: 0,
};

// ============================================
// HELPERS
// ============================================

/**
 * Mapea items de la API a opciones de select
 */
const mapToOptions = (items: any[] | undefined, fallbackValue?: string): SelectOption[] => {
  if (items && items.length) {
    return items.map((item: any) => {
      if (typeof item === 'string') {
        return { value: item, label: item };
      }
      const value = String(item.nombre ?? item.codigo ?? item.tipo ?? item.id ?? item);
      const label = String(item.nombre ?? item.tipo ?? item.codigo ?? value);
      return { value, label };
    });
  }
  return fallbackValue ? [{ value: fallbackValue, label: fallbackValue }] : [];
};

/**
 * Normaliza el valor seleccionado cuando las opciones cambian
 */
const normalizeValue = (
  items: any[] | undefined,
  currentValue: string,
  onChange: (name: string, value: string | boolean) => void,
  fieldName: string
): void => {
  if (!items || !items.length || !currentValue) return;

  const found = items.some((item: any) => {
    const itemValue = String(item.nombre ?? item.codigo ?? item.tipo ?? item.id ?? item);
    return itemValue === currentValue;
  });

  if (!found) {
    // Intentar encontrar por otro campo
    const alternative = items.find((item: any) => 
      String(item.id ?? '') === currentValue || String(item).trim() === currentValue
    );
    
    if (alternative) {
      const newValue = String(alternative.nombre ?? alternative.tipo ?? alternative.codigo ?? alternative.id ?? alternative);
      onChange(fieldName, newValue);
    }
  }
};

// ============================================
// COMPONENT
// ============================================


const Step1: React.FC<StepComponentProps> = ({ formState, onFieldChange, onFieldBlur, onReadyChange }) => {
  const { data, errors, touched } = formState;
  const ref = useReferenceDataContext();

  const isTestEnv = typeof process !== 'undefined' && process.env?.NODE_ENV === 'test';

  // ============================================
  // DATA PREPARATION
  // ============================================

  // Usar datos de referencia o fallbacks para testing
  const generos = ref.generos?.length ? ref.generos : (isTestEnv ? DEFAULT_GENEROS : []);
  const epsList = ref.eps?.length ? ref.eps : (isTestEnv ? DEFAULT_EPS : []);
  const tiposSangreList = ref.tiposSangre?.length ? ref.tiposSangre : (isTestEnv ? DEFAULT_TIPOS_SANGRE : []);

  // Memoizar opciones para evitar recalcular en cada render
  const epsOptions = useMemo(() => mapToOptions(epsList, data.eps), [epsList, data.eps]);
  const tiposSangreOptions = useMemo(() => mapToOptions(tiposSangreList, data.tipoSangre), [tiposSangreList, data.tipoSangre]);
  const generosOptions = useMemo(() => mapToOptions(generos, data.genero), [generos, data.genero]);

  // ============================================
  // EFFECTS - Normalización de valores
  // ============================================

  useEffect(() => {
    if (epsList && data.eps) {
      normalizeValue(epsList, data.eps, (field, value) => onFieldChange(field as keyof RegisterFormFields, value), 'eps');
    }
  }, [epsList]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (tiposSangreList && data.tipoSangre) {
      normalizeValue(tiposSangreList, data.tipoSangre, (field, value) => onFieldChange(field as keyof RegisterFormFields, value), 'tipoSangre');
    }
  }, [tiposSangreList]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (generos && data.genero) {
      normalizeValue(generos, data.genero, (field, value) => onFieldChange(field as keyof RegisterFormFields, value), 'genero');
    }
  }, [generos]); // eslint-disable-line react-hooks/exhaustive-deps

  // ============================================
  // EFFECTS - Readiness notification
  // ============================================
  useEffect(() => {
    // Consideramos listo si al menos los selects principales tienen opciones
    // Forzar ciclo: primero notificar false, luego true en el siguiente tick si está listo
    if (epsOptions.length > 0 && tiposSangreOptions.length > 0 && generosOptions.length > 0) {
      onReadyChange?.(false);
      setTimeout(() => onReadyChange?.(true), 0);
    } else {
      onReadyChange?.(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [epsOptions.length, tiposSangreOptions.length, generosOptions.length]);

  // ============================================
  // RENDER
  // ============================================

  return (
    <div>
      <h2 className="registerStepTitle">
        <User className="registerStepIcon" size={20} aria-hidden="true" />
        <span className="h2Content">Información Personal</span>
      </h2>

      {/* Nombres y Apellidos */}
      <div className="registerInputRow">
        <Input
          name="nombres"
          value={data.nombres}
          onChange={onFieldChange}
          onBlur={onFieldBlur}
          label="Nombres"
          type="text"
          required
          error={errors.nombres}
          showError={touched.nombres}
          autoComplete="given-name"
          styleMode="register"
        />

        <Input
          name="apellidos"
          value={data.apellidos}
          onChange={onFieldChange}
          onBlur={onFieldBlur}
          label="Apellidos"
          type="text"
          required
          error={errors.apellidos}
          showError={touched.apellidos}
          autoComplete="family-name"
          styleMode="register"
        />
      </div>

      {/* EPS y Tipo de Sangre */}
      <div className="registerInputRow">
        {/* EPS con soporte de testing */}
        <div className="registerInputGroup">
          <input
            data-testid="input-eps"
            type="text"
            aria-label="EPS (input de compatibilidad)"
            style={HIDDEN_INPUT_STYLE}
            value={data.eps || ''}
            onChange={(e) => onFieldChange('eps', e.target.value)}
          />

          <CustomSelect
            value={data.eps || ''}
            onChange={(v) => onFieldChange('eps', String(v))}
            onBlur={() => onFieldBlur('eps')}
            options={epsOptions}
            label="EPS"
            placeholder="Seleccione una EPS"
            error={touched.eps && errors.eps ? errors.eps : undefined}
            enableScroll
            name="eps"
            allowCustom
            customTrigger="Otro"
            className=""
          />

          <select
            data-testid="select-eps"
            name="eps_native"
            aria-hidden="true"
            value={data.eps || ''}
            onChange={(e) => onFieldChange('eps', e.target.value)}
            style={HIDDEN_INPUT_STYLE}
          >
            <option value="">Seleccione una EPS</option>
            {epsOptions.map((opt, idx) => (
              <option key={idx} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {/* Tipo de Sangre */}
        <div className="registerInputGroup" data-testid="select-tipoSangre-wrapper">
          <CustomSelect
            value={data.tipoSangre || ''}
            onChange={(v) => onFieldChange('tipoSangre', String(v))}
            onBlur={() => onFieldBlur('tipoSangre')}
            options={tiposSangreOptions}
            label="Tipo de Sangre"
            placeholder="Seleccione tipo de sangre"
            error={touched.tipoSangre && errors.tipoSangre ? errors.tipoSangre : undefined}
            enableScroll
            name="tipoSangre"
            className=""
          />

          <select
            data-testid="select-tipoSangre"
            name="tipoSangre_native"
            aria-hidden="true"
            value={data.tipoSangre || ''}
            onChange={(e) => onFieldChange('tipoSangre', e.target.value)}
            style={HIDDEN_INPUT_STYLE}
          >
            <option value="">Seleccione tipo de sangre</option>
            {tiposSangreOptions.map((opt, idx) => (
              <option key={idx} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Género */}
      <div className="registerInputGroup" data-testid="select-genero-wrapper">
        <CustomSelect
          value={data.genero || ''}
          onChange={(v) => onFieldChange('genero', String(v))}
          onBlur={() => onFieldBlur('genero')}
          options={generosOptions}
          label="Género"
          placeholder="Seleccione género"
          error={touched.genero && errors.genero ? errors.genero : undefined}
          enableScroll
          name="genero"
        />

        <select
          data-testid="select-genero"
          name="genero_native"
          aria-hidden="true"
          value={data.genero || ''}
          onChange={(e) => onFieldChange('genero', e.target.value)}
          style={HIDDEN_INPUT_STYLE}
        >
          <option value="">Seleccione género</option>
          {generosOptions.map((opt, idx) => (
            <option key={idx} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default React.memo(Step1);