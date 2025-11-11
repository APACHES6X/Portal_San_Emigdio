import React from 'react';

interface FormInputProps {
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  onBlur: (name: string) => void;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'password';
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  error?: string;
  showError?: boolean;
  autoComplete?: string;
  inputClassName?: string;
}

const FormInput: React.FC<FormInputProps> = ({
  name,
  value,
  onChange,
  onBlur,
  label,
  type = 'text',
  placeholder = ' ',
  required = false,
  maxLength,
  error,
  showError = false,
  autoComplete,
  inputClassName,
}) => {
  const hasValue = Boolean(value && String(value).trim() !== '');

  return (
    <div className="registerInputGroup" data-testid={`input-group-${name}`}>
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        onBlur={() => onBlur(name)}
        className={`registerInputField ${inputClassName ? inputClassName : ''} ${showError && error ? 'error' : ''}`}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        autoComplete={autoComplete}
        aria-required={required}
        aria-invalid={showError && Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        data-has-value={hasValue || undefined}
        data-testid={`input-${name}`}
      />
      {label ? (
        <label htmlFor={name} className="registerInputLabel">
          {label}
          {required && <span aria-label="requerido"> *</span>}
        </label>
      ) : null}

      {showError && error && (
        <span
          id={`${name}-error`}
          className={`registerErrorMessage ${error.length > 35 ? 'multiline' : ''}`}
          role="alert"
          data-testid={`error-${name}`}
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
          {error}
        </span>
      )}
    </div>
  );
};

FormInput.displayName = 'FormInput';

const areFormInputPropsEqual = (prevProps: any, nextProps: any) => {
  return (
    prevProps.value === nextProps.value &&
    prevProps.error === nextProps.error &&
    prevProps.showError === nextProps.showError
  );
};

export const OptimizedFormInput = React.memo(FormInput, areFormInputPropsEqual);
export default FormInput;
