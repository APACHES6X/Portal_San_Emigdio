import React, { useEffect, useState } from 'react';
import { StepComponentProps } from '../../../../types/forms';
import { MapPin } from 'lucide-react';
import { useReferenceDataContext } from '../../../../contexts/ReferenceDataContext';
import { CustomSelect } from '../../../../components/ui/CustomSelect';
import FormInput from '../../../../components/ui/FormInput';
import { COUNTRIES } from '../../../../utils/Countries';

const Step3: React.FC<StepComponentProps> = ({
  formState,
  onFieldChange,
  onFieldBlur,
  onClearFieldError
}) => {
  const { data, errors, touched } = formState;
  const ref = useReferenceDataContext();
  const [ciudades, setCiudades] = useState<string[]>([]);

  const departamentos = ref.departamentos.map(d => ({ id: d.id, nombre: d.nombre }));
  const paises = ref.paises && ref.paises.length ? ref.paises : [];

  // Normalizar valores cuando las listas se cargan para evitar perdida de selección
  React.useEffect(() => {
    if (paises && paises.length && data.pais) {
      const current = String(data.pais);
      const found = paises.find((p: any) => String((p as any).nombre ?? p) === current);
      if (!found) {
        const byName = paises.find((p: any) => String(p).trim() === current);
        if (byName) onFieldChange('pais', String((byName as any).nombre ?? byName));
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paises]);

  React.useEffect(() => {
    if (departamentos && departamentos.length && data.departamento) {
      const current = String(data.departamento);
      const found = departamentos.find((d: any) => String((d as any).id ?? d.id) === current || String((d as any).nombre ?? '') === current);
      if (!found) {
        const byId = departamentos.find((d: any) => String((d as any).id || '') === current);
        if (byId) onFieldChange('departamento', String((byId as any).id));
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [departamentos]);

  // Ref para rastrear el departamento anterior
  const prevDepartamentoRef = React.useRef<string | undefined>(undefined);
  const isInitialMountRef = React.useRef(true);

  useEffect(() => {
    // Cuando cambia el departamento (guardamos id como string en el formulario)
    if (data.departamento) {
      const deptId = Number(data.departamento);
      if (!isNaN(deptId)) {
        // 🎯 SOLO LIMPIAR CIUDAD si el departamento realmente cambió (no en carga inicial)
        const departamentoChanged = prevDepartamentoRef.current !== undefined && 
                                     prevDepartamentoRef.current !== data.departamento;
        
        if (departamentoChanged) {
          // ✅ LIMPIAR CIUDADES INMEDIATAMENTE para evitar mostrar opciones del departamento anterior
          setCiudades([]);
          
          if (data.ciudad) {
            onFieldChange('ciudad', '');
            onClearFieldError?.('ciudad');
          }
        }
        
        ref.loadCiudadesPorDepartamento(deptId).then((lista) => {
          // mantener la forma original de objects [{id,nombre}]
          const cityObjs = lista.map(c => ({ id: c.id, nombre: String(c.nombre) }));
          setCiudades(cityObjs as any);
        }).catch((err) => {
          console.error('Error cargando ciudades:', err);
          setCiudades([]);
        });

        // Actualizar la referencia del departamento anterior
        prevDepartamentoRef.current = data.departamento;
      } else {
        setCiudades([]);
        // Limpiar ciudad si el departamento no es válido
        if (data.ciudad) {
          onFieldChange('ciudad', '');
          onClearFieldError?.('ciudad');
        }
        prevDepartamentoRef.current = data.departamento;
      }
    } else {
      // Si no hay departamento seleccionado, mantenemos el campo de ciudad
      // bloqueado: no mostramos todas las ciudades y limpiamos la selección.
      setCiudades([]);
      if (data.ciudad && !isInitialMountRef.current) {
        // Solo limpiar ciudad si no es la carga inicial
        onFieldChange('ciudad', '');
        onClearFieldError?.('ciudad');
      }
      prevDepartamentoRef.current = data.departamento;
    }

    // Marcar que ya no es el montaje inicial
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
    }
  }, [data.departamento]);

  return (
  <div>
      <h2 className="registerStepTitle">
        <MapPin className="registerStepIcon" size={20} aria-hidden="true" />
        <span className="h2Content">Ubicación</span>
      </h2>
      <div className="registerInputRow">
        <div className="registerInputGroup">
        {/* Hidden input for tests that type country. Use visually-hidden utility so it's
            consistently hidden from visual layout and screen readers. */}
        <input
          data-testid="input-pais"
          type="text"
          value={String(data.pais || '')}
          onChange={(e) => onFieldChange('pais', e.target.value)}
          onBlur={() => onFieldBlur('pais')}
          placeholder=""
          className="visually-hidden registerInputField"
          aria-hidden={true}
          tabIndex={-1}
        />

        {/* Hidden native select for tests (paridad con Step1/Step2) */}
        <select
          data-testid="select-pais"
          name="pais_native"
          aria-hidden={true}
          tabIndex={-1}
          value={String(data.pais || '')}
          onChange={(e) => onFieldChange('pais', e.target.value)}
          className="visually-hidden"
        >
          <option value="">Seleccione país</option>
          {paises && paises.length > 0
            ? paises.map((p: any, idx: number) => (
                <option key={idx} value={String((p as any).nombre ?? p)}>{String((p as any).nombre ?? p)}</option>
              ))
            : (data.pais ? <option value={String(data.pais)}>{String(data.pais)}</option> : null)
          }
        </select>

        <CustomSelect
          value={String(data.pais || '')}
          onChange={(v) => {
            onFieldChange('pais', String(v));
            // Guardar el código ISO del país para preservar la bandera al recargar
            try {
              const selectedCountry = COUNTRIES.find(c => c.name === v);
              if (selectedCountry) {
                sessionStorage.setItem('register_pais_iso', selectedCountry.code);
              }
            } catch (e) {
              // ignore
            }
          }}
          onBlur={() => onFieldBlur('pais')}
          options={
            paises && paises.length > 0
              ? paises.map((p: any) => {
                  const paisNombre = String((p as any).nombre ?? p);
                  const countryData = COUNTRIES.find(c => c.name === paisNombre);
                  return {
                    value: paisNombre,
                    label: countryData ? (
                      <div className="country-flag-container">
                        <countryData.FlagComponent className="country-flag" />
                        <span className="country-name">{paisNombre}</span>
                      </div>
                    ) : paisNombre,
                    FlagComponent: countryData?.FlagComponent
                  };
                })
              : (() => {
                  // Si no hay países cargados pero tenemos un valor, intentar recuperar la bandera desde sessionStorage
                  if (data.pais) {
                    try {
                      const savedIso = sessionStorage.getItem('register_pais_iso');
                      const countryData = savedIso ? COUNTRIES.find(c => c.code === savedIso) : COUNTRIES.find(c => c.name === data.pais);
                      
                      if (countryData) {
                        return [{
                          value: String(data.pais),
                          label: (
                            <div className="country-flag-container">
                              <countryData.FlagComponent className="country-flag" />
                              <span className="country-name">{String(data.pais)}</span>
                            </div>
                          ),
                          FlagComponent: countryData.FlagComponent
                        }];
                      }
                    } catch (e) {
                      // ignore
                    }
                    return [{ value: String(data.pais), label: String(data.pais) }];
                  }
                  return [];
                })()
          }
          label="País"
          placeholder="Seleccione país"
          error={touched.pais && errors.pais ? errors.pais : ''}
          enableScroll={true}
          name="pais"
          className="custom-select-pais"
          renderOption={(option) => option.label}
          getValue={(option) => option.value}
          renderValue={(option) => {
            if (option.FlagComponent) {
              return (
                <div className="country-flag-container">
                  <option.FlagComponent className="country-flag-trigger" />
                  <span className="country-name">{option.value}</span>
                </div>
              );
            }
            return option.value;
          }}
        />
        </div>

        <div className="registerInputGroup">
          {/* Hidden native select for tests */}
          <select
            data-testid="select-departamento"
            name="departamento"
            value={String(data.departamento || '')}
            onChange={(e) => onFieldChange('departamento', e.target.value)}
            aria-hidden={true}
            tabIndex={-1}
            className="visually-hidden"
          >
            {departamentos && departamentos.length > 0
              ? departamentos.map((depto: any) => (
                  <option key={String((depto as any).id ?? '')} value={String((depto as any).id ?? '')}>
                    {String((depto as any).nombre ?? '')}
                  </option>
                ))
              : (data.departamento ? <option value={String(data.departamento)}>{String(data.departamento)}</option> : null)
            }
          </select>
          <CustomSelect
            value={String(data.departamento || '')}
            onChange={(v) => onFieldChange('departamento', String(v))}
            onBlur={() => onFieldBlur('departamento')}
            options={
        departamentos && departamentos.length > 0
          ? departamentos.map((depto: any) => ({ value: String((depto as any).id ?? ''), label: String((depto as any).nombre ?? '') }))
        : (data.departamento ? [{ value: String(data.departamento), label: (data as any).departamentoLabel ?? String(data.departamento), __synthetic: false } as any] : [])
            }
            label="Departamento"
            placeholder="Seleccione un departamento"
            error={touched.departamento && errors.departamento ? errors.departamento : ''}
            enableScroll
            name="departamento"
            hideIconInitially={false}
            renderValue={(option: any) => {
              // Mostrar el nombre del departamento cuando tengamos el id
              const optVal = (typeof option === 'string') ? option : option?.value;
              
              // 🎯 Si la lista está vacía (cargando) pero tenemos label en cache, mostrarlo
              if (departamentos.length === 0 && (data as any).departamentoLabel) {
                return String((data as any).departamentoLabel);
              }
              
              // 🎯 BUSCAR en la lista de departamentos
              const found = departamentos.find((d: any) => String(d.id) === String(optVal) || String(d.nombre) === String(optVal));
              return found ? String(found.nombre) : '';
            }}
          />
        </div>

      </div>

      <div className="registerInputRow">
        <div className="registerInputGroup">
          <input
            data-testid="input-ciudad"
            type="text"
            value={String(data.ciudad || '')}
            onChange={(e) => onFieldChange('ciudad', e.target.value)}
            onBlur={() => onFieldBlur('ciudad')}
            placeholder=""
            className="visually-hidden registerInputField"
            aria-hidden={true}
            tabIndex={-1}
          />
          <div className="custom-select-tooltip-wrapper" style={{ width: '100%', cursor: !data.departamento ? 'not-allowed' : 'auto' }}>
            {/* Tooltip estilizado que aparece inmediatamente al hover cuando está deshabilitado */}
            {!data.departamento && (
              <div className="custom-tooltip" role="tooltip">Seleccione un departamento</div>
            )}
            <CustomSelect
              value={String(data.ciudad || '')}
              onChange={(v) => onFieldChange('ciudad', String(v))}
              onBlur={() => onFieldBlur('ciudad')}
              options={
                (ciudades as any[]).map((ciudad) => (
                  typeof ciudad === 'string'
                    ? { value: String(ciudad), label: String(ciudad) }
                    : { value: String((ciudad as any).id ?? ciudad), label: String((ciudad as any).nombre ?? ciudad) }
                ))
              }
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
              renderValue={(option: any) => {
                const optVal = (typeof option === 'string') ? option : option?.value;
                
                // 🎯 Si la lista está vacía (cargando) pero tenemos label en cache, mostrarlo
                if (ciudades.length === 0 && (data as any).ciudadLabel) {
                  return String((data as any).ciudadLabel);
                }
                
                // 🎯 BUSCAR en la lista de ciudades actual
                const found = (ciudades as any[]).find((c: any) => String((c && c.id) ? c.id : c) === String(optVal) || String(c) === String(optVal));
                return found ? String((found as any).nombre ?? found) : '';
              }}
              getValue={(opt: any) => (typeof opt === 'string' ? opt : opt?.value)}
              renderOption={(opt: any) => (typeof opt === 'string' ? opt : opt?.label)}
            />
          </div>
        </div>

        <div className="registerInputGroup">
          <FormInput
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
          />
        </div>
      </div>
    </div>
  );
};

export default Step3;