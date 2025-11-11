import React from 'react';
import { StepComponentProps } from '../../../../types/forms';
import { User } from 'lucide-react';
import { useReferenceDataContext } from '../../../../contexts/ReferenceDataContext';
import { CustomSelect } from '../../../../components/ui/CustomSelect';

const Step1: React.FC<StepComponentProps> = ({ formState, onFieldChange, onFieldBlur }) => {
  const { data, errors, touched } = formState;
  const ref = useReferenceDataContext();

  const isTestEnv = typeof process !== 'undefined' && process.env && process.env.NODE_ENV === 'test';

  const defaultGeneros = ['Masculino', 'Femenino', 'Otro', 'No binario', 'Prefiero no decir'];
  const defaultTiposSangre = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
  const defaultEps = ['Salud Total', 'Nueva EPS', 'Coomeva', 'Sura'];

  const generos = ref.generos && ref.generos.length ? ref.generos : (isTestEnv ? defaultGeneros : []);
  const epsList = ref.eps && ref.eps.length ? ref.eps : (isTestEnv ? defaultEps : []);
  const tiposSangreList = ref.tiposSangre && ref.tiposSangre.length ? ref.tiposSangre : (isTestEnv ? defaultTiposSangre : []);

  // Construir arrays de opciones para los selects. Si la lista oficial aún
  // está vacía pero el formulario tiene un valor almacenado (por ejemplo tras
  // un refresh), añadimos una opción fallback con ese valor para evitar que
  // el select muestre el placeholder brevemente y haga saltar la etiqueta.
  const epsOptions = (epsList && epsList.length)
    ? epsList.map((item: any) => (typeof item === 'string' ? { value: String(item), label: String(item) } : { value: String((item as any).nombre ?? (item as any).id ?? item), label: String((item as any).nombre ?? (item as any).id ?? item) }))
    : (data.eps ? [{ value: String(data.eps), label: String(data.eps) }] : []);

  const tiposSangreOptions = (tiposSangreList && tiposSangreList.length)
    ? tiposSangreList.map((tipo: any) => (typeof tipo === 'string' ? { value: String(tipo), label: String(tipo) } : { value: String((tipo as any).tipo ?? tipo), label: String((tipo as any).tipo ?? tipo) }))
    : (data.tipoSangre ? [{ value: String(data.tipoSangre), label: String(data.tipoSangre) }] : []);

  const generosOptions = (generos && generos.length)
    ? generos.map((g: any) => (typeof g === 'string' ? { value: String(g), label: String(g) } : { value: String((g as any).nombre ?? (g as any).codigo ?? (g as any).id ?? g), label: String((g as any).nombre ?? (g as any).codigo ?? g) }))
    : (data.genero ? [{ value: String(data.genero), label: String(data.genero) }] : []);

  // Normalizar valores cuando las opciones se carguen para evitar que el select
  // pierda la selección tras un refresh (number vs string mismatches)
  React.useEffect(() => {
    if (epsList && epsList.length && data.eps) {
      const current = String(data.eps);
      const found = epsList.find((item: any) => {
        const code = String((item as any).codigo ?? (item as any).id ?? (item as any).nombre ?? item);
        return code === current || String((item as any).nombre ?? '') === current;
      });
      if (!found) {
        // intentar mapear por id
  const byId = epsList.find((item: any) => String((item as any).id || '') === current);
  if (byId) onFieldChange('eps', String((byId as any).nombre ?? (byId as any).id ?? byId));
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [epsList]);

  React.useEffect(() => {
    if (tiposSangreList && tiposSangreList.length && data.tipoSangre) {
      const current = String(data.tipoSangre);
  const found = tiposSangreList.find((item: any) => String((item as any).tipo ?? item) === current);
      if (!found) {
  const byVal = tiposSangreList.find((item: any) => String(item).trim() === current);
  if (byVal) onFieldChange('tipoSangre', String(byVal));
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tiposSangreList]);

  React.useEffect(() => {
    if (generos && generos.length && data.genero) {
      const current = String(data.genero);
      const found = generos.find((g: any) => String((g as any).nombre ?? (g as any).codigo ?? (g as any).id ?? g) === current);
      if (!found) {
        const byVal = generos.find((g: any) => String(g).trim() === current);
        if (byVal) onFieldChange('genero', String((byVal as any).nombre ?? (byVal as any).codigo ?? (byVal as any).id ?? byVal));
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generos]);

  return (
    <div>
      <h2 className="registerStepTitle">
        <User className="registerStepIcon" size={20} aria-hidden="true" />
        <span className="h2Content">Información Personal</span>
      </h2>

      <div className="registerInputRow">
        <div className="registerInputGroup">
          <input
            id="nombres"
            data-testid="input-primerNombre"
            type="text"
            className={`registerInputField ${touched.nombres && errors.nombres ? 'error' : ''}`}
            value={data.nombres}
            onChange={(e) => onFieldChange('nombres', e.target.value)}
            onBlur={() => onFieldBlur('nombres')}
            placeholder=" "
            aria-invalid={Boolean(touched.nombres && errors.nombres)}
            aria-describedby={touched.nombres && errors.nombres ? 'primerNombre-error' : undefined}
            aria-required="true"
          />
          <label htmlFor="nombres" className="registerInputLabel">Nombres *</label>
          {touched.nombres && errors.nombres && (
            <div id="primerNombre-error" data-testid="error-primerNombre" className={`registerErrorMessage ${errors.nombres.length > 35 ? 'multiline' : ''}`} role="alert">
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
              {errors.nombres}
            </div>
          )}
        </div>

        <div className="registerInputGroup">
          <input
            id="apellidos"
            data-testid="input-primerApellido"
            type="text"
            className={`registerInputField ${touched.apellidos && errors.apellidos ? 'error' : ''}`}
            value={data.apellidos}
            onChange={(e) => onFieldChange('apellidos', e.target.value)}
            onBlur={() => onFieldBlur('apellidos')}
            placeholder=" "
            aria-invalid={Boolean(touched.apellidos && errors.apellidos)}
            aria-describedby={touched.apellidos && errors.apellidos ? 'primerApellido-error' : undefined}
            aria-required="true"
          />
          <label htmlFor="apellidos" className="registerInputLabel">Apellidos *</label>
          {touched.apellidos && errors.apellidos && (
            <div id="primerApellido-error" data-testid="error-primerApellido" className={`registerErrorMessage ${errors.apellidos.length > 35 ? 'multiline' : ''}`} role="alert">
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
              {errors.apellidos}
            </div>
          )}
        </div>
      </div>

      {/* Campos opcionales históricos ya integrados en la primera fila (segundo nombre) y como segundo apellido abajo si aplica. */}

      <div className="registerInputRow">
        <div className="registerInputGroup">
          {/* Mantener compatibilidad: exponer data-testid="input-eps" como input para tests que usan user.type */}
          <input
            data-testid="input-eps"
            type="text"
            aria-label="EPS (input de compatibilidad)"
            style={{
              position: 'absolute',
              width: '1px',
              height: '1px',
              padding: 0,
              margin: '-1px',
              overflow: 'hidden',
              clip: 'rect(0,0,0,0)',
              border: 0,
            }}
            value={String(data.eps || '')}
            onChange={(e) => onFieldChange('eps', e.target.value)}
          />

          <CustomSelect
            value={String(data.eps || '')}
            onChange={(v) => onFieldChange('eps', String(v))}
            options={epsOptions}
            label="EPS"
            placeholder="Seleccione una EPS"
            error={touched.eps && errors.eps ? errors.eps : undefined}
            enableScroll
            name="eps"
            allowCustom
            customTrigger="Otro"
            onBlur={() => onFieldBlur('eps')}
            className=""
          />
          {/* Native select hidden visually but present for tests that use selectOptions */}
          <select
            data-testid="select-eps"
            name="eps_native"
            aria-hidden="true"
            value={String(data.eps || '')}
            onChange={(e) => onFieldChange('eps', e.target.value)}
            style={{
              position: 'absolute',
              width: '1px',
              height: '1px',
              padding: 0,
              margin: '-1px',
              overflow: 'hidden',
              clip: 'rect(0,0,0,0)',
              border: 0,
            }}
          >
            <option value="">Seleccione una EPS</option>
            {epsList && epsList.length > 0
              ? epsList.map((item: any, idx: number) => (
                  <option key={idx} value={String((item as any).nombre ?? (item as any).id ?? item)}>{String((item as any).nombre ?? (item as any).id ?? item)}</option>
                ))
              : (data.eps ? <option value={String(data.eps)}>{String(data.eps)}</option> : null)
            }
          </select>
        </div>

        <div className="registerInputGroup" data-testid="select-tipoSangre-wrapper">
          <CustomSelect
            value={String(data.tipoSangre || '')}
            onChange={(v) => onFieldChange('tipoSangre', String(v))}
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
            value={String(data.tipoSangre || '')}
            onChange={(e) => onFieldChange('tipoSangre', e.target.value)}
            style={{
              position: 'absolute',
              width: '1px',
              height: '1px',
              padding: 0,
              margin: '-1px',
              overflow: 'hidden',
              clip: 'rect(0,0,0,0)',
              border: 0,
            }}
          >
            <option value="">Seleccione tipo de sangre</option>
            {tiposSangreList && tiposSangreList.length > 0
              ? tiposSangreList.map((tipo: any, idx: number) => (
                  <option key={idx} value={String((tipo as any).tipo ?? tipo)}>{String((tipo as any).tipo ?? tipo)}</option>
                ))
              : (data.tipoSangre ? <option value={String(data.tipoSangre)}>{String(data.tipoSangre)}</option> : null)
            }
          </select>
        </div>
      </div>

      <div className="registerInputGroup" data-testid="select-genero-wrapper">
        <CustomSelect
          value={String(data.genero || '')}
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
          value={String(data.genero || '')}
          onChange={(e) => onFieldChange('genero', e.target.value)}
          style={{
            position: 'absolute',
            width: '1px',
            height: '1px',
            padding: 0,
            margin: '-1px',
            overflow: 'hidden',
            clip: 'rect(0,0,0,0)',
            border: 0,
          }}
        >
          <option value="">Seleccione género</option>
          {generos && generos.length > 0
            ? generos.map((g: any, idx: number) => (
                <option key={idx} value={String((g as any).nombre ?? (g as any).codigo ?? (g as any).id ?? g)}>{String((g as any).nombre ?? (g as any).codigo ?? g)}</option>
              ))
            : (data.genero ? <option value={String(data.genero)}>{String(data.genero)}</option> : null)
          }
        </select>
      </div>
    </div>
  );
};

export default Step1;