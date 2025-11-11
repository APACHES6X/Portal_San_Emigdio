import React from 'react';
import { StepComponentProps } from '../../../../types/forms';
import { FileText, Calendar } from 'lucide-react';
import { useReferenceDataContext } from '../../../../contexts/ReferenceDataContext';
import CustomSelect from '../../../../components/ui/CustomSelect';
import FormInput from '../../../../components/ui/FormInput';
import PhoneInput from '../../../../components/ui/PhoneInput';

const MESES: Array<{ value: string; label: string }> = [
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

const Step2: React.FC<StepComponentProps> = ({
  formState,
  onFieldChange,
  onFieldBlur,
  onPhoneCountryChange
}) => {
  const { data, errors, touched } = formState;

  const ref = useReferenceDataContext();
  // Para mantener paridad con RegisterVisitanteold.tsx usamos las mismas opciones fijas
  const TIPOS_DOCUMENTO = ['CC', 'TI', 'CE', 'Pasaporte'];
  const tiposDocumento = TIPOS_DOCUMENTO;

  // Garantizar que el valor seleccionado coincida con las opciones una vez que se cargan
  React.useEffect(() => {
    // TIPOS_DOCUMENTO es una lista estática de strings -> solo confirmar que el valor actual exista en las opciones
    if (!tiposDocumento || tiposDocumento.length === 0) return;
    const current = data.tipoDocumento;
    if (!current) return;
    const currentStr = String(current);
    const found = (tiposDocumento as string[]).find((t) => String(t) === currentStr);
    if (!found) {
      // Si el valor actual no está en la lista, no hacemos un mapeo complejo (no hay ids en esta versión)
      // Podemos dejarlo como está o limpiarlo; aquí lo dejamos para no sobrescribir datos externos.
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tiposDocumento]);

  const dias = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'));
  const años = Array.from({ length: 100 }, (_, i) => String(2024 - i));

  const numeroMaxLength = React.useMemo(() => {
    const t = data.tipoDocumento;
    if (t === 'CC') return 10;
    if (t === 'TI') return 11;
    if (t === 'CE') return 12;
    return 15;
  }, [data.tipoDocumento]);

  const renderFechaError = () => {
    const hasAnyTouched = touched.diaNacimiento || touched.mesNacimiento || touched.añoNacimiento;
    const hasAnyError = errors.diaNacimiento || errors.mesNacimiento || errors.añoNacimiento;
    const hasAnyValue = data.diaNacimiento || data.mesNacimiento || data.añoNacimiento;

    let personalizedMessage = '';
    if (hasAnyTouched || hasAnyError) {
      if (errors.diaNacimiento) {
        personalizedMessage = errors.diaNacimiento;
      } else if (errors.mesNacimiento) {
        personalizedMessage = errors.mesNacimiento;
      } else if (errors.añoNacimiento) {
        personalizedMessage = errors.añoNacimiento;
      } else if (!hasAnyValue && hasAnyTouched) {
        personalizedMessage = 'Campos obligatorios';
      }
    }

    // Date error messages removed per design - keep function for future use if needed
    return null;
  };

  return (
    <div>
      <h2 className="registerStepTitle">
        <FileText className="registerStepIcon" size={20} aria-hidden="true" />
        <span className="h2Content">Datos Personales</span>
      </h2>

      <div className="registerInputRow">
        <div className="registerInputGroup">
          {/* Hidden native select for test utilities (user.selectOptions) */}
          <select
            data-testid="select-tipoDocumento"
            name="tipoDocumento"
            value={String(data.tipoDocumento || '')}
            onChange={(e) => onFieldChange('tipoDocumento', e.target.value)}
            aria-hidden={true}
            tabIndex={-1}
            className="visually-hidden"
          >
            {tiposDocumento.map((opt) => (
              <option key={String(opt)} value={typeof opt === 'string' ? opt : (opt as any).value}>
                {typeof opt === 'string' ? opt : (opt as any).label}
              </option>
            ))}
          </select>

          <CustomSelect
            value={String(data.tipoDocumento || '')}
            onChange={(v) => onFieldChange('tipoDocumento', String(v))}
            options={tiposDocumento}
            label="Tipo de Documento"
            placeholder="Seleccione tipo de documento"
            name="tipoDocumento"
            required
            onBlur={() => onFieldBlur('tipoDocumento')}
            error={touched.tipoDocumento && errors.tipoDocumento ? errors.tipoDocumento : undefined}
            className=""
          />
          {touched.tipoDocumento && errors.tipoDocumento && (
            <div data-testid="error-tipoDocumento" className={`registerErrorMessage ${errors.tipoDocumento.length > 35 ? 'multiline' : ''}`} role="alert">
              <svg className="registerErrorIcon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="8" cy="8" r="7" fill="#d32f2f" />
                <path d="M8 4V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8" cy="11.5" r="0.75" fill="white" />
              </svg>
              {errors.tipoDocumento}
            </div>
          )}
        </div>
        <div className="registerInputGroup">
          <FormInput
            name="numeroDocumento"
            value={data.numeroDocumento}
            onChange={(name, v) => {
              const raw = String(v);
              let value = raw;
              if (String(data.tipoDocumento) === 'Pasaporte') {
                value = raw.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
              } else {
                value = raw.replace(/\D/g, '');
              }
              onFieldChange('numeroDocumento', value);
            }}
            onBlur={() => onFieldBlur('numeroDocumento')}
            label="Número de Documento"
            required
            maxLength={numeroMaxLength}
            error={touched.numeroDocumento && errors.numeroDocumento ? errors.numeroDocumento : undefined}
            showError={Boolean(touched.numeroDocumento)}
          />
        </div>

      </div>

      <div className="registerBirthDateSection">
        <div className="registerDateHeader">
          <label className="registerDateLabel">
            <Calendar className="registerCalendarIcon" size={20} aria-hidden="true" />
            Fecha de Nacimiento
          </label>
        </div>

        <div className="registerInputRow registerBirthDateContent">
          <div className="registerInputGroup registerBirthDateContainer">
            <div className="registerDateFields">
              <div className="registerDateInput" data-error={Boolean(errors.diaNacimiento)}>
                <FormInput
                  name="diaNacimiento"
                  value={data.diaNacimiento}
                  onChange={(name, v) => onFieldChange('diaNacimiento', String(v).replace(/[^0-9]/g, '').slice(0,2))}
                  onBlur={() => onFieldBlur('diaNacimiento')}
                  label="Día"
                  placeholder=" "
                  required
                  maxLength={2}
                  inputClassName="inputField"
                  showError={false}
                />
                {/* Date field errors intentionally removed */}
              </div>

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
                {/* Date field errors intentionally removed */}
                </div>
              </div>

              <div className="registerDateInput" data-error={Boolean(errors.añoNacimiento)}>
                <FormInput
                  name="añoNacimiento"
                  value={data.añoNacimiento}
                  onChange={(name, v) => onFieldChange('añoNacimiento', String(v).replace(/[^0-9]/g, '').slice(0,4))}
                  onBlur={() => onFieldBlur('añoNacimiento')}
                  label="Año"
                  placeholder=" "
                  required
                  maxLength={4}
                  inputClassName="inputField"
                  showError={false}
                />
                {/* Date field errors intentionally removed */}
              </div>
            </div>

            {/* Date error messages removed - renderFechaError returns null */}
          </div>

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

export default Step2;
