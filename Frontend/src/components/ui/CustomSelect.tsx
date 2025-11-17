/**
 * ============================================
 * CUSTOM SELECT COMPONENT - Radix UI
 * Portal CEA San Emigdio
 * Select dropdown con control total de estilos
 * Full control over dropdown styling
 * ============================================
 */

import React, { useEffect, useRef } from 'react';
import * as Select from '@radix-ui/react-select';
import { ChevronDown, Check } from 'lucide-react';
import '../../styles/auth/CustomSelect.css';

/**
 * Props for CustomSelect component
 * Props para el componente CustomSelect
 */
interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Array<string | { value: string; label: React.ReactNode }>;
  renderOption?: (option: any) => React.ReactNode;
  getValue?: (option: any) => string;
  label: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  name?: string;
  className?: string;
  enableScroll?: boolean; // Nueva prop para habilitar scroll
  disabled?: boolean;
  allowCustom?: boolean; // Permite entrada personalizada cuando se selecciona "Otro"
  customTrigger?: string; // Valor que activa el modo de entrada personalizada (por defecto "Otro")
  onBlur?: () => void; // Callback cuando el campo pierde el foco
    renderValue?: (option: any) => React.ReactNode; // Función para renderizar el valor seleccionado
  hideIconInitially?: boolean; // Ocultar ícono hasta interacción inicial
  triggerTitle?: string; // Título (tooltip nativo) para el trigger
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
  enableScroll = false,
  disabled = false,
  allowCustom = false,
  customTrigger = 'Otro',
  onBlur,
  hideIconInitially = false,
  renderOption,
  getValue,
  renderValue,
  triggerTitle,
}) => {
  const [isCustomMode, setIsCustomMode] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const hasValue = value && value.trim() !== '';
  const hasError = error && error.trim() !== '';
  // Refs to the trigger and the portal content so we can detect outside clicks
  // even when Radix renders the list in a portal.
  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLElement | null>(null);
  
  // Funciones auxiliares para manejar opciones complejas
  const getOptionValue = (option: any): string => {
    if (getValue) return getValue(option);
    if (typeof option === 'string') return option;
    return option.value || '';
  };

  // Normalizar opciones: si el valor actual no está presente en las opciones
  // añadimos una opción sintética para evitar que el Select muestre el
  // placeholder brevemente al recargar cuando las opciones se cargan
  const normalizedOptions = React.useMemo(() => {
    try {
      const exists = options.some(opt => getOptionValue(opt) === value);
      if (!exists && value && String(value).trim() !== '') {
        // Crear opción sintética. Si las opciones son strings, crear un string.
        if (options.length > 0 && typeof options[0] === 'string') {
          // Insertamos string vacío como etiqueta sintética para evitar mostrar
          // el id numérico crudo mientras las opciones reales cargan.
          return [String(''), ...options];
        }
        // Usar label null y marcar como sintética para evitar el "flash" del id en el trigger
        return [{ value: String(value), label: null, __synthetic: true }, ...options];
      }
    } catch (e) {
      // en caso de error, devolvemos las opciones tal cual
    }
    return options;
  }, [options, value, getOptionValue]);

  // Indica si la opción sintética fue añadida (es decir: el value no estaba
  // presente originalmente en `options`). Esto nos ayudará a evitar mostrar
  // un label numérico (p.ej. "1") mientras las opciones reales aún no han
  // llegado (flash de número). Si options está vacío y añadimos sintética,
  // preferimos mostrar el placeholder hasta que las opciones reales existan.
  const syntheticAdded = React.useMemo(() => {
    try {
      const exists = options.some(opt => getOptionValue(opt) === value);
      return !exists && value && String(value).trim() !== '';
    } catch (e) {
      return false;
    }
  }, [options, value, getOptionValue]);
  
  const renderOptionContent = (option: any, forValue: boolean = false, renderValueProp?: (option: any) => React.ReactNode): React.ReactNode => {
    if (forValue && renderValueProp) return renderValueProp(option);
    if (renderOption) return renderOption(option);
    if (typeof option === 'string') return option;
    // Si la opción es sintética (label null o marcada), no devolver el value
    if ((option as any).__synthetic) return '';
    // Devolver label si existe y no es cadena vacía
    if (option.label !== undefined && option.label !== null && String(option.label).trim() !== '') return option.label;
    // No devolver el value crudo para evitar mostrar ids numéricos
    return '';
  };
  
  // Determinar si el ícono debe estar visible
  // Solo mostrar cuando hay un valor seleccionado
  // Mostrar ícono si hay valor, o si se solicita mostrar siempre (hideIconInitially === false)
  const shouldShowIcon = hasValue || !hideIconInitially;

  // Detectar si el valor actual es personalizado (no está en las opciones)
  React.useEffect(() => {
    if (allowCustom && value && !isOpen) {
      // Usar las opciones normalizadas (incluye opción sintética) para decidir
      // si el valor está presente. Esto evita activar el modo 'custom' cuando
      // el valor existe pero aún no estuvo en `options` original (p. ej. tras refresh).
      const exists = normalizedOptions.some(option => getOptionValue(option) === value);
      if (!exists) {
        setIsCustomMode(true);
      }
    }
  }, [allowCustom, value, options, isOpen, getOptionValue]);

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

  // Cerrar el dropdown si el usuario hace clic fuera del trigger y del contenido
  // Usar fase de captura para que otros componentes que llamen stopPropagation
  // no impidan el cierre.
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDownOutside = (e: Event) => {
      try {
        const target = e.target as Node | null;
        if (!target) return;
        if (triggerRef.current && triggerRef.current.contains(target)) return;
        if (contentRef.current && contentRef.current.contains(target)) return;

        // Detectar si el click está dirigido a un elemento que va a recibir foco
        // (input, textarea, select, button, enlace, contenteditable, elemento con tabindex)
        // o a una etiqueta <label> que enlaza a un input. Si es así, deferimos el cierre
        // para permitir que el navegador aplique el foco primero y evitar que el cierre
        // del dropdown re-focalice el trigger.
        const el = target as HTMLElement | null;
        const closest = el?.closest && (el.closest('input, textarea, select, button, a[href], [contenteditable], [tabindex], label') as HTMLElement | null);

        let willFocus = false;
        if (closest) {
          const tag = closest.tagName?.toLowerCase();
          if (tag === 'label') {
            const forId = closest.getAttribute('for');
            if (forId) {
              if (document.getElementById(forId)) willFocus = true;
            } else {
              // label que contiene input
              if (closest.querySelector && closest.querySelector('input, textarea, select')) willFocus = true;
            }
          } else {
            const tab = closest.getAttribute && closest.getAttribute('tabindex');
            if (tab === '-1') {
              willFocus = false;
            } else {
              willFocus = true;
            }
          }
        }

        if (willFocus) {
          // Resolve actual focus target (if clicked a label, find the associated control)
          let focusTarget: HTMLElement | null = null;
          if (closest?.tagName?.toLowerCase() === 'label') {
            const forId = closest.getAttribute('for');
            if (forId) focusTarget = document.getElementById(forId) as HTMLElement | null;
            else focusTarget = closest.querySelector('input, textarea, select, [contenteditable]') as HTMLElement | null;
          } else {
            focusTarget = closest as HTMLElement | null;
          }

          // Cerrar dropdown inmediatamente
          setIsOpen(false);
          
          // Usar setTimeout una sola vez con delay mínimo para re-enfocar
          setTimeout(() => {
            try { 
              if (focusTarget && focusTarget.focus) {
                focusTarget.focus();
              }
            } catch (e) { /* ignore */ }
          }, 1);
        } else {
          setIsOpen(false);
        }
      } catch (err) {
        // ignorar errores
      }
    };

    document.addEventListener('pointerdown', handlePointerDownOutside, { capture: true });
    document.addEventListener('touchstart', handlePointerDownOutside, { capture: true });
    document.addEventListener('mousedown', handlePointerDownOutside, { capture: true });

    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside, { capture: true });
      document.removeEventListener('touchstart', handlePointerDownOutside, { capture: true });
      document.removeEventListener('mousedown', handlePointerDownOutside, { capture: true });
    };
  }, [isOpen]);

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
            disabled={disabled}
            data-has-value={hasValue ? 'true' : undefined}
            aria-label={label}
            name={name}
            placeholder=""
            autoFocus
            style={{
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
          title={disabled && triggerTitle ? triggerTitle : undefined}
        >
          {label}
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
        // Solo pasar valor si está en las opciones normalizadas (incluye opción sintética)
        value={normalizedOptions.some(opt => getOptionValue(opt) === value) ? value : ''}
        onValueChange={handleSelectChange} 
        name={name}
        open={isOpen}
        onOpenChange={(open) => {
          setIsOpen(open);
        }}
      >
        <Select.Trigger
          ref={(el) => { triggerRef.current = el as any; }}
          className={`customSelectTrigger ${hasError ? 'error' : ''}`}
          data-has-value={hasValue ? 'true' : undefined}
          aria-label={label}
          onBlur={() => onBlur?.()}
          disabled={disabled}
          title={triggerTitle}
        >
          {/* Mostrar la bandera y el nombre del país */}
          {/*
            Evitar mostrar el valor 'crudo' cuando añadimos una opción sintética
            y las opciones reales todavía no están presentes (esto provoca un
            flash donde aparece solo el id numérico). En ese caso mostramos el
            placeholder hasta que las opciones reales carguen.
          */}
          {
            (() => {
              if (!value || value.trim() === '') return <Select.Value placeholder={placeholder} />;

              // Si el caller proporcionó renderValue, intentar usarlo primero
              if (renderValue) {
                // Buscar el objeto completo de la opción en normalizedOptions
                const selectedOption = normalizedOptions.find(opt => getOptionValue(opt) === value);
                
                if (selectedOption) {
                  try {
                    const maybe = renderValue(selectedOption);
                    if (maybe !== undefined && maybe !== null && String(maybe).trim() !== '') {
                      return (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          {maybe}
                        </span>
                      );
                    }
                  } catch (e) {
                    // ignore
                  }
                }
                
                // Fallback: intentar con solo el value
                try {
                  const maybe2 = renderValue({ value });
                  if (maybe2 !== undefined && maybe2 !== null && String(maybe2).trim() !== '') {
                    return (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {maybe2}
                      </span>
                    );
                  }
                } catch (e) {
                  // ignore
                }
                // Si renderValue no devolvió algo útil y el value es sintético, mostramos placeholder
                if (syntheticAdded) return <Select.Value placeholder={placeholder} />;
              }

              // Si no hay renderValue o no devolvió nada, y añadimos opción sintética,
              // preferimos no mostrar el valor crudo hasta que las opciones reales estén disponibles.
              if (syntheticAdded) return <Select.Value placeholder={placeholder} />;

              // Por último, renderizar el label encontrado en las opciones normalizadas
              return (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {normalizedOptions.map(opt => {
                    const optValue = getOptionValue(opt);
                    if (optValue === value) {
                      return renderOptionContent(opt, true, renderValue);
                    }
                    return null;
                  }).filter(Boolean)}
                </span>
              );
            })()
          }
          <Select.Icon 
            className="customSelectIcon"
            style={{
              opacity: shouldShowIcon ? 1 : 0,
              visibility: shouldShowIcon ? 'visible' : 'hidden',
              transition: 'opacity 0.3s ease, visibility 0.3s ease',
            }}
          >
            <ChevronDown size={20} />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content 
            ref={(el) => { contentRef.current = el as any; }} 
            className="customSelectContent" 
            position="popper" 
            sideOffset={5}
            data-country-select={className.includes('custom-select-pais') ? 'true' : undefined}
          >
            <Select.Viewport className={`customSelectViewport ${enableScroll ? 'withScroll' : ''}`}>
              {normalizedOptions.map((option) => (
                <Select.Item 
                  key={typeof option === 'string' ? option : option.value} 
                  value={typeof option === 'string' ? option : option.value} 
                  className={`customSelectItem ${className}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Select.ItemIndicator className="customSelectItemIndicator">
                    <Check size={16} strokeWidth={3} className="customSelectItemIndicator" />
                  </Select.ItemIndicator>
                  <Select.ItemText style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {renderOptionContent(option, false, undefined)}
                  </Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>

      {/* Floating Label / Etiqueta Flotante */}
      <label
        className={`customSelectLabel ${hasValue ? 'floated' : ''} ${hasError ? 'error' : ''}`}
        title={disabled && triggerTitle ? triggerTitle : undefined}
      >
        {label}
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

// Memoización para prevenir re-renders innecesarios
export default React.memo(CustomSelect);
