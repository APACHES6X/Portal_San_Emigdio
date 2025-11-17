/**
 * @module Step3
 * @description Paso 3 del registro: Ubicación (País, Departamento, Ciudad, Dirección)
 * @version 2.0.0
 * @author Portal CEA San Emigdio
 */

import React, { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import { StepComponentProps, RegisterFormFields } from '../../../../types/forms';
import { MapPin } from 'lucide-react';
import { useReferenceDataContext } from '../../../../contexts/ReferenceDataContext';
import { CustomSelect } from '../../../../components/ui/CustomSelect';
import Input from '../../../../components/ui/Input';
import { COUNTRIES } from '../../../../utils/Countries';
import logger from '../../../../utils/logger';

// ============================================
// TYPES
// ============================================

/** Opción de select con posible flag */
interface SelectOption {
  value: string;
  label: string | React.ReactNode;
  FlagComponent?: React.ComponentType<any>;
  __synthetic?: boolean;
}

/** Datos de ciudad desde BD */
interface CityData {
  id: number | string;
  nombre: string;
}

// ============================================
// CONSTANTS
// ============================================

/** Estilo oculto para inputs de testing */
const HIDDEN_INPUT_STYLE = 'visually-hidden registerInputField';

// ============================================
// HELPERS
// ============================================

/**
 * Crea opción de país con bandera
 */
const createCountryOption = (paisNombre: string): SelectOption => {
  const countryData = COUNTRIES.find(c => c.name === paisNombre);
  
  if (!countryData) {
    return { value: paisNombre, label: paisNombre };
  }

  return {
    value: paisNombre,
    label: (
      <div className="country-flag-container">
        <countryData.FlagComponent className="country-flag" />
        <span className="country-name">{paisNombre}</span>
      </div>
    ),
    FlagComponent: countryData.FlagComponent,
  };
};

/**
 * Recupera opción de país desde sessionStorage.
 * Compatibiliza varias claves usadas en la app (`register_pais_iso`,
 * `register_phone_selected_country_data`) y acepta tanto `codigo_iso` como `nombre`.
 */
const getStoredCountryOption = (paisValue: string): SelectOption => {
  try {
    // 1) Intentar clave histórica específica del Step3
    const savedIso = sessionStorage.getItem('register_pais_iso');
    if (savedIso) {
      const countryData = COUNTRIES.find(c => c.code === String(savedIso).toUpperCase());
      if (countryData) return createCountryOption(countryData.name);
    }

    // 2) Compatibilidad con PhoneInput que persiste un objeto bajo esta clave
    const phoneData = sessionStorage.getItem('register_phone_selected_country_data');
    if (phoneData) {
      try {
        const parsed = JSON.parse(phoneData || '{}');
        // Preferir codigo_iso si viene en el objeto
        const code = (parsed.codigo_iso || parsed.code || parsed.codigoIso || parsed.codigo_iso_derivado);
        if (code) {
          const countryData = COUNTRIES.find(c => c.code === String(code).toUpperCase());
          if (countryData) return createCountryOption(countryData.name);
        }
        // Fallback a nombre
        if (parsed.nombre) {
          const countryData = COUNTRIES.find(c => String(c.name).toLowerCase().trim() === String(parsed.nombre).toLowerCase().trim());
          if (countryData) return createCountryOption(countryData.name);
        }
      } catch (e) {
        // ignore parse errors
      }
    }

    // 3) Fallback por nombre recibido en el campo
    const byName = COUNTRIES.find(c => String(c.name).toLowerCase().trim() === String(paisValue).toLowerCase().trim());
    if (byName) return createCountryOption(byName.name);
  } catch (e) {
    // Ignorar errores de sessionStorage
  }
  return { value: paisValue, label: paisValue };
};

/**
 * Normaliza valor cuando las opciones cargan
 */
const normalizeValue = (
  items: any[] | undefined,
  currentValue: string,
  fieldExtractor: (item: any) => string,
  onChange: (value: string) => void
): void => {
  if (!items || !items.length || !currentValue) return;

  const found = items.find((item: any) => fieldExtractor(item) === currentValue);
  
  if (!found) {
    const alternative = items.find((item: any) => String(item).trim() === currentValue);
    if (alternative) {
      onChange(fieldExtractor(alternative));
    }
  }
};

// ============================================
// COMPONENT
// ============================================



const Step3: React.FC<StepComponentProps> = ({
  formState,
  onFieldChange,
  onFieldBlur,
  onClearFieldError,
  onReadyChange
}) => {
  const { data, errors, touched } = formState;
  const ref = useReferenceDataContext();
  
  // ============================================
  // STATE
  // ============================================

  const [ciudades, setCiudades] = useState<CityData[]>([]);
  const prevDepartamentoRef = useRef<string | undefined>(undefined);
  const isInitialMountRef = useRef(true);

  // ============================================
  // MEMOIZED DATA
  // ============================================

  const departamentos = useMemo(
    () => ref.departamentos.map(d => ({ id: d.id, nombre: d.nombre })),
    [ref.departamentos]
  );

  const paises = useMemo(
    () => ref.paises?.length ? ref.paises : [],
    [ref.paises]
  );

  const paisesOptions = useMemo(() => {
    if (paises.length > 0) {
      return paises.map((p: any) => createCountryOption(String(p.nombre ?? p)));
    }
    
    // Fallback cuando no hay países cargados pero hay valor guardado
    if (data.pais) {
      return [getStoredCountryOption(data.pais)];
    }
    
    return [];
  }, [paises, data.pais]);

  // ============================================
  // EFFECTS - Readiness notification
  // ============================================
  useEffect(() => {
    // Consideramos listo si los selects principales tienen opciones
    if (paisesOptions.length > 0 && departamentos.length > 0) {
      onReadyChange?.(false);
      setTimeout(() => onReadyChange?.(true), 0);
    } else {
      onReadyChange?.(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paisesOptions.length, departamentos.length]);

  const departamentosOptions = useMemo(() => {
    if (departamentos.length > 0) {
      return departamentos.map((depto: any) => ({
        value: String(depto.id ?? ''),
        label: String(depto.nombre ?? ''),
      }));
    }
    
    // Fallback con datos guardados
    if (data.departamento) {
      return [{
        value: String(data.departamento),
        label: (data as any).departamentoLabel ?? String(data.departamento),
        __synthetic: false,
      }];
    }
    
    return [];
  }, [departamentos, data.departamento, (data as any).departamentoLabel]);

  const ciudadesOptions = useMemo(() => {
    return ciudades.map((ciudad) => ({
      value: String(ciudad.id ?? ciudad),
      label: String((ciudad as any).nombre ?? ciudad),
    }));
  }, [ciudades]);

  // ============================================
  // RENDER VALUE CALLBACKS
  // ============================================

  const renderDepartamentoValue = useCallback((option: any) => {
    const optVal = typeof option === 'string' ? option : option?.value;

    if (departamentos.length === 0 && (data as any).departamentoLabel) {
      return String((data as any).departamentoLabel);
    }

    const found = departamentos.find((d: any) =>
      String(d.id) === String(optVal) || String(d.nombre) === String(optVal)
    );
    
    return found ? String(found.nombre) : '';
  }, [departamentos, (data as any).departamentoLabel]);

  const renderCiudadValue = useCallback((option: any) => {
    const optVal = typeof option === 'string' ? option : option?.value;

    if (ciudades.length === 0 && (data as any).ciudadLabel) {
      return String((data as any).ciudadLabel);
    }

    const found = ciudades.find((c: any) =>
      String(c.id ?? c) === String(optVal) || String(c) === String(optVal)
    );
    
    return found ? String((found as any).nombre ?? found) : '';
  }, [ciudades, (data as any).ciudadLabel]);

  const renderPaisValue = useCallback((option: any) => {
    if (option.FlagComponent) {
      return (
        <div className="country-flag-container">
          <option.FlagComponent className="country-flag-trigger" />
          <span className="country-name">{option.value}</span>
        </div>
      );
    }
    return option.value;
  }, []);

  // ============================================
  // EFFECTS - Normalización
  // ============================================

  useEffect(() => {
    if (data.pais) {
      normalizeValue(
        paises,
        data.pais,
        (p: any) => String(p.nombre ?? p),
        (value) => onFieldChange('pais' as keyof RegisterFormFields, value)
      );
    }
  }, [paises]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (data.departamento) {
      normalizeValue(
        departamentos,
        data.departamento,
        (d: any) => String(d.id),
        (value) => onFieldChange('departamento' as keyof RegisterFormFields, value)
      );
    }
  }, [departamentos]); // eslint-disable-line react-hooks/exhaustive-deps

  // ============================================
  // EFFECTS - Carga de ciudades
  // ============================================

  useEffect(() => {
    if (data.departamento) {
      const deptId = Number(data.departamento);
      
      if (!isNaN(deptId)) {
        const departamentoChanged =
          prevDepartamentoRef.current !== undefined &&
          prevDepartamentoRef.current !== data.departamento;

        if (departamentoChanged) {
          // Limpiar ciudades inmediatamente para evitar mostrar opciones del departamento anterior
          setCiudades([]);
          if (data.ciudad) {
            onFieldChange('ciudad', '');
            onClearFieldError?.('ciudad');
          }
        }

        ref
          .loadCiudadesPorDepartamento(deptId)
          .then((lista) => {
            const cityObjs = lista.map(c => ({ id: c.id, nombre: String(c.nombre) }));
            setCiudades(cityObjs);
          })
          .catch((err) => {
            console.error('Error cargando ciudades:', err);
            setCiudades([]);
          });

        prevDepartamentoRef.current = data.departamento;
      } else {
        setCiudades([]);
        if (data.ciudad) {
          onFieldChange('ciudad', '');
          onClearFieldError?.('ciudad');
        }
        prevDepartamentoRef.current = data.departamento;
      }
    } else {
      setCiudades([]);
      if (data.ciudad && !isInitialMountRef.current) {
        onFieldChange('ciudad', '');
        onClearFieldError?.('ciudad');
      }
      prevDepartamentoRef.current = data.departamento;
    }

    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
    }
  }, [data.departamento]); // eslint-disable-line react-hooks/exhaustive-deps

  // ============================================
  // RENDER
  // ============================================

  return (
    <div>
      <h2 className="registerStepTitle">
        <MapPin className="registerStepIcon" size={20} aria-hidden="true" />
        <span className="h2Content">Ubicación</span>
      </h2>

      {/* Primera fila: País y Departamento */}
      <div className="registerInputRow">
        {/* País */}
        <div className="registerInputGroup">
          {/* Hidden input para testing */}
          <input
            data-testid="input-pais"
            type="text"
            value={data.pais || ''}
            onChange={(e) => onFieldChange('pais', e.target.value)}
            onBlur={() => onFieldBlur('pais')}
            placeholder=""
            className={HIDDEN_INPUT_STYLE}
            aria-hidden={true}
            tabIndex={-1}
          />

          {/* Hidden native select para testing */}
          <select
            data-testid="select-pais"
            name="pais_native"
            aria-hidden={true}
            tabIndex={-1}
            value={data.pais || ''}
            onChange={(e) => onFieldChange('pais', e.target.value)}
            className="visually-hidden"
          >
            <option value="">Seleccione país</option>
            {paises.length > 0
              ? paises.map((p: any, idx: number) => (
                  <option key={idx} value={String(p.nombre ?? p)}>
                    {String(p.nombre ?? p)}
                  </option>
                ))
              : data.pais && <option value={data.pais}>{data.pais}</option>}
          </select>

          <CustomSelect
            value={data.pais || ''}
            onChange={(v) => {
              onFieldChange('pais', String(v));
              // Guardar ISO del país para preservar bandera al recargar
              try {
                const selectedCountry = COUNTRIES.find(c => c.name === v);
                if (selectedCountry) {
                  sessionStorage.setItem('register_pais_iso', selectedCountry.code);
                }
              } catch (e) {
                // Ignorar errores de sessionStorage
              }
            }}
            onBlur={() => onFieldBlur('pais')}
            options={paisesOptions}
            label="País"
            placeholder="Seleccione país"
            error={touched.pais && errors.pais ? errors.pais : ''}
            enableScroll={true}
            name="pais"
            className="custom-select-pais"
            renderOption={(option) => option.label}
            getValue={(option) => option.value}
            renderValue={renderPaisValue}
          />
        </div>

        {/* Departamento */}
        <div className="registerInputGroup">
          {/* Hidden native select para testing */}
          <select
            data-testid="select-departamento"
            name="departamento"
            value={data.departamento || ''}
            onChange={(e) => onFieldChange('departamento', e.target.value)}
            aria-hidden={true}
            tabIndex={-1}
            className="visually-hidden"
          >
            {departamentos.length > 0
              ? departamentos.map((depto: any) => (
                  <option key={String(depto.id ?? '')} value={String(depto.id ?? '')}>
                    {String(depto.nombre ?? '')}
                  </option>
                ))
              : data.departamento && (
                  <option value={data.departamento}>{data.departamento}</option>
                )}
          </select>

          <CustomSelect
            value={data.departamento || ''}
            onChange={(v) => onFieldChange('departamento', String(v))}
            onBlur={() => onFieldBlur('departamento')}
            options={departamentosOptions}
            label="Departamento"
            placeholder="Seleccione un departamento"
            error={touched.departamento && errors.departamento ? errors.departamento : ''}
            enableScroll
            name="departamento"
            hideIconInitially={false}
            renderValue={renderDepartamentoValue}
          />
        </div>
      </div>

      {/* Segunda fila: Ciudad y Dirección */}
      <div className="registerInputRow">
        {/* Ciudad */}
        <div className="registerInputGroup">
          <input
            data-testid="input-ciudad"
            type="text"
            value={data.ciudad || ''}
            onChange={(e) => onFieldChange('ciudad', e.target.value)}
            onBlur={() => onFieldBlur('ciudad')}
            placeholder=""
            className={HIDDEN_INPUT_STYLE}
            aria-hidden={true}
            tabIndex={-1}
          />

          <div
            className="custom-select-tooltip-wrapper"
            style={{ width: '100%', cursor: !data.departamento ? 'not-allowed' : 'auto' }}
          >
            {!data.departamento && (
              <div className="custom-tooltip" role="tooltip">
                Seleccione un departamento
              </div>
            )}

            <CustomSelect
              value={data.ciudad || ''}
              onChange={(v) => onFieldChange('ciudad', String(v))}
              onBlur={() => onFieldBlur('ciudad')}
              options={ciudadesOptions}
              label="Ciudad"
              placeholder={''}
              error={touched.ciudad && errors.ciudad ? errors.ciudad : ''}
              enableScroll
              name="ciudad"
              allowCustom={Boolean(data.departamento)}
              disabled={!data.departamento}
              triggerTitle={!data.departamento ? 'Seleccione un departamento' : undefined}
              customTrigger="Otra"
              hideIconInitially={false}
              renderValue={renderCiudadValue}
              getValue={(opt: any) => (typeof opt === 'string' ? opt : opt?.value)}
              renderOption={(opt: any) => (typeof opt === 'string' ? opt : opt?.label)}
            />
          </div>
        </div>

        {/* Dirección */}
        <div className="registerInputGroup">
          <Input
            name="direccion"
            value={data.direccion}
            onChange={(name, v) => onFieldChange('direccion', String(v))}
            onBlur={() => onFieldBlur('direccion')}
            label="Dirección"
            required
            maxLength={200}
            error={touched.direccion && errors.direccion ? errors.direccion : undefined}
            showError={Boolean(touched.direccion)}
            autoComplete="street-address"
            styleMode="register"
          />
        </div>
      </div>
    </div>
  );
};

export default React.memo(Step3);