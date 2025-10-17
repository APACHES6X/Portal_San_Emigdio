/**
 * ============================================
 * CUSTOM SELECT COMPONENT - Radix UI
 * Portal CEA San Emigdio
 * Select dropdown con control total de estilos
 * Full control over dropdown styling
 * ============================================
 */

import React from 'react';
import * as Select from '@radix-ui/react-select';
import { ChevronDown, Check } from 'lucide-react';
import './CustomSelect.css';

/**
 * Props for CustomSelect component
 * Props para el componente CustomSelect
 */
interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  label: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  name?: string;
  className?: string;
  enableScroll?: boolean; // Nueva prop para habilitar scroll
  allowCustom?: boolean; // Permite entrada personalizada cuando se selecciona "Otro"
  customTrigger?: string; // Valor que activa el modo de entrada personalizada (por defecto "Otro")
  onBlur?: () => void; // Callback cuando el campo pierde el foco
}

/**
 * CustomSelect Component
 * Componente Select personalizado con control total de estilos
 * Maintains floating label behavior and design consistency
 * Mantiene comportamiento de label flotante y consistencia de diseño
 * 
 * Con allowCustom=true: Al seleccionar el trigger (por defecto "Otro"),
 * el campo se transforma en input de texto para entrada personalizada
 */
export const CustomSelect: React.FC<CustomSelectProps> = ({
  value,
  onChange,
  options,
  label,
  placeholder = 'Seleccionar...',
  error,
  required = false,
  name,
  className = '',
  enableScroll = false, // Por defecto sin scroll
  allowCustom = false, // Por defecto no permite entrada personalizada
  customTrigger = 'Otro', // Valor que activa el modo personalizado
  onBlur, // Callback opcional para notificar cuando pierde el foco
}) => {
  const [isCustomMode, setIsCustomMode] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const hasValue = value && value.trim() !== '';
  const hasError = error && error.trim() !== '';

  // Detectar si el valor actual es personalizado (no está en las opciones)
  // Solo cuando NO estamos intencionalmente abriendo el select
  React.useEffect(() => {
    if (allowCustom && value && !options.includes(value) && !isOpen) {
      setIsCustomMode(true);
    }
  }, [allowCustom, value, options, isOpen]);

  // Manejar el cambio de valor del select
  const handleSelectChange = (newValue: string) => {
    if (allowCustom && newValue === customTrigger) {
      // Activar modo personalizado
      setIsCustomMode(true);
      setIsOpen(false); // Cerrar el dropdown
      onChange(''); // SIEMPRE limpiar cuando selecciona "Otro" para que escriba desde cero
    } else {
      setIsCustomMode(false);
      onChange(newValue);
    }
  };

  // Manejar el cambio en el input personalizado
  const handleCustomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  // Si está en modo personalizado, mostrar input de texto
  if (isCustomMode && allowCustom) {
    return (
      <div className={`customSelectGroup ${className}`}>
        <div style={{ position: 'relative', width: '100%' }}>
          <input
            type="text"
            value={value}
            onChange={handleCustomInputChange}
            onBlur={() => {
              // Si el campo está vacío al perder el foco, volver al modo select
              if (!value || value.trim() === '') {
                setIsCustomMode(false);
              }
              // Notificar al componente padre que el campo perdió el foco
              onBlur?.();
            }}
            className={`customSelectTrigger ${hasError ? 'error' : ''}`}
            data-has-value={hasValue ? 'true' : undefined}
            aria-label={label}
            name={name}
            placeholder=""
            autoFocus
            style={{
              color: 'var(--register-text-dark)',
              cursor: 'text',
              paddingRight: '45px',
            }}
          />
          
          {/* Botón para volver al modo select y abrirlo automáticamente */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // Cambiar al modo select y abrirlo
              setIsCustomMode(false);
              setIsOpen(true);
              // NO limpiar el valor - mantener lo que el usuario escribió
            }}
            aria-label="Abrir lista de opciones"
            title="Abrir lista de opciones"
            style={{
              position: 'absolute',
              right: '15px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#666',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px',
              transition: 'color 0.2s ease',
              zIndex: 10,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--register-border-focus)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#666';
            }}
          >
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
        </div>

        {/* Floating Label */}
        <label
          className={`customSelectLabel ${hasValue || isCustomMode ? 'floated' : ''} ${hasError ? 'error' : ''}`}
        >
          {label}{required && ' *'}
        </label>

        {/* Error Message */}
        {hasError && (
          <div className="customSelectError">
            <svg
              className="customSelectErrorIcon"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Círculo rojo relleno */}
              <circle cx="8" cy="8" r="7" fill="#d32f2f" />
              {/* Línea vertical (exclamación) */}
              <path d="M8 4V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              {/* Punto inferior (exclamación) */}
              <circle cx="8" cy="11.5" r="0.75" fill="white" />
            </svg>
            {error}
          </div>
        )}
      </div>
    );
  }

  // Modo select normal
  return (
    <div className={`customSelectGroup ${className}`}>
      <Select.Root 
        value={options.includes(value) ? value : ''} // Solo pasar valor si está en las opciones
        onValueChange={handleSelectChange} 
        name={name}
        open={isOpen}
        onOpenChange={(open) => {
          setIsOpen(open);
        }}
      >
        <Select.Trigger
          className={`customSelectTrigger ${hasError ? 'error' : ''}`}
          data-has-value={hasValue ? 'true' : undefined}
          aria-label={label}
          onBlur={() => onBlur?.()}
        >
          {/* Mostrar el valor real siempre, incluso si no está en las opciones */}
          {value ? (
            <span style={{ color: 'var(--register-text-dark)' }}>
              {value}
            </span>
          ) : (
            <Select.Value placeholder={placeholder} />
          )}
          <Select.Icon className="customSelectIcon">
            <ChevronDown size={20} />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content className="customSelectContent" position="popper" sideOffset={5}>
            <Select.Viewport className={`customSelectViewport ${enableScroll ? 'withScroll' : ''}`}>
              {options.map((option) => (
                <Select.Item key={option} value={option} className="customSelectItem">
                  <Select.ItemIndicator className="customSelectItemIndicator">
                    <Check size={16} />
                  </Select.ItemIndicator>
                  <Select.ItemText>{option}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>

      {/* Floating Label / Etiqueta Flotante */}
      <label
        className={`customSelectLabel ${hasValue ? 'floated' : ''} ${hasError ? 'error' : ''}`}
      >
        {label}{required && ' *'}
      </label>

      {/* Error Message / Mensaje de Error */}
      {hasError && (
        <div className="customSelectError">
          <svg
            className="customSelectErrorIcon"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Círculo rojo relleno */}
            <circle cx="8" cy="8" r="7" fill="#d32f2f" />
            {/* Línea vertical (exclamación) */}
            <path d="M8 4V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            {/* Punto inferior (exclamación) */}
            <circle cx="8" cy="11.5" r="0.75" fill="white" />
          </svg>
          {error}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
