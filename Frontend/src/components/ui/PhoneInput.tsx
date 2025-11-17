import React, { useEffect, useRef, useState } from 'react';
import { useReferenceDataContext } from '../../contexts/ReferenceDataContext';
import { Check, ChevronDown } from 'lucide-react'; // 🎯 Mismo ícono SVG que CustomSelect
// Import centralized countries data with flag components
import { COUNTRIES, getCodigoIsoByNombre } from '../../utils/Countries';
import { formatPhoneNumber, getPhonePlaceholder, PHONE_LENGTHS, PHONE_VALIDATION_MESSAGES, isValidPhonePattern } from '../../utils/phone';
import logger from '../../utils/logger';

interface PhoneInputProps {
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  onBlur: (name: string) => void;
  label?: string;
  required?: boolean;
  maxLength?: number;
  error?: string | undefined;
  showError?: boolean;
  autoComplete?: string;
  /** Fuerza Colombia como país por defecto, ignorando localStorage (útil para primera visita) */
  forceDefaultCountry?: boolean;
  /** Callback opcional que se ejecuta cuando el campo se limpia por cambio de país */
  onCountryChange?: (name: string) => void;
}

// Empty countries list as requested (markup + styles kept, no options)
// We'll derive countries from reference data context at runtime
// PHONE_LENGTHS provided by utilities (imported from '../../utils/phone')

const PhoneInput: React.FC<PhoneInputProps> = ({
  name,
  value,
  onChange,
  onBlur,
  label = 'Teléfono',
  required = false,
  maxLength = 20,
  error,
  showError = false,
  autoComplete = 'tel',
  forceDefaultCountry = false,
  onCountryChange,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [phoneError, setPhoneError] = useState<string | undefined>(undefined);
  
  // 🚀 Estado local para fluidez (evita re-renders del padre en cada tecla)
  const [localValue, setLocalValue] = useState(value);
  const isUserTypingRef = useRef(false);
  
  const validationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const storageTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const refData = useReferenceDataContext();
  const countries = refData.paises || [];
  // selected country stored as iso code (codigo_iso) will be initialized later when countries load
  // helper to compare countries: prefer codigo_iso, fallback to id
  const getCountryKey = (p: any) => (p && (p.codigo_iso || (p.id !== undefined ? String(p.id) : '')) ) || '';

  // selected country key (codigo_iso when available, otherwise id as string)
  const [selectedCountryKey, setSelectedCountryKey] = useState<string | null>(() => {
    // Primero intentar leer de sessionStorage (persiste durante la sesión de registro)
    try {
      const sessionCountry = sessionStorage.getItem('register_phone_selected_country');
      if (sessionCountry) return sessionCountry;
    } catch (e) {
      // ignore
    }
    
    // sessionStorage vacío = primera vez en esta sesión, no cargar de localStorage
    // (localStorage solo se usa para persistir entre recargas, pero siempre se inicia con Colombia)
    return null;
  });

  // we store a stable selected country key and derive the ISO code from the selected/display country

  const selectedCountry = countries.find((p: any) => getCountryKey(p) === selectedCountryKey) || null;
  // local override so the selector shows newly-selected country immediately
  // Initialize from sessionStorage (session-scoped) - NO usar localStorage aquí
  const [displayCountryLocal, setDisplayCountryLocal] = useState<any | null>(() => {
    // Primero intentar sessionStorage (persiste durante navegación entre steps)
    try {
      const sessionData = sessionStorage.getItem('register_phone_selected_country_data');
      if (sessionData) return JSON.parse(sessionData);
    } catch (e) {
      // ignore
    }
    
    // sessionStorage vacío = primera vez, no cargar de localStorage
    return null;
  });
  // determine which country to display in the selector: prefer local override, then selected, otherwise first available
  const displayCountry = displayCountryLocal || selectedCountry || (countries && countries.length > 0 ? countries[0] : null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  // Ref para rastrear si ya se inicializó Colombia por defecto
  const hasInitializedDefaultRef = useRef(false);

  /**
   * 🎯 Helper para obtener el codigo_iso desde el país
   * 
   * SOLUCIÓN AL PROBLEMA:
   * El backend NO retorna codigo_iso en la tabla pais, solo nombre y prefijo.
   * Esta función deriva el codigo_iso desde el nombre usando el mapeo centralizado.
   * 
   * @param country - Objeto país del backend con { nombre, codigo_telefono, ... }
   * @returns Código ISO normalizado (uppercase) o string vacío
   */
  const getNormalizedIso = (country: any): string => {
    // Primero intentar usar codigo_iso si el backend lo retorna (futuro)
    if (country?.codigo_iso) {
      const iso = String(country.codigo_iso).toUpperCase().trim();
      return iso;
    }
    
    // Si no existe codigo_iso, derivarlo desde el nombre
    if (country?.nombre) {
      const iso = getCodigoIsoByNombre(country.nombre);
      // DEBUG: Log para verificar el mapeo (solo desarrollo)
      if (iso && iso !== 'CO') {
        logger.log('🌍 PhoneInput - País mapeado:', {
          nombre: country.nombre,
          codigo_iso_derivado: iso,
          codigo_telefono: country.codigo_telefono
        });
      }
      return iso;
    }
    
    return '';
  };

  // 🚀 Sincronizar con el valor externo solo cuando NO está escribiendo
  useEffect(() => {
    if (!isUserTypingRef.current) {
      setLocalValue(value);
    }
  }, [value]);

  useEffect(() => {
    // Close dropdown when clicking/tapping outside. Use capture phase so
    // other components that call stopPropagation in their handlers don't
    // prevent this handler from running.
    const handlePointerDownOutside = (e: Event) => {
      try {
        const target = e.target as Node | null;
        if (!target) return;
        if (dropdownRef.current && dropdownRef.current.contains(target)) return;

        // If clicking a focusable element (or a label pointing to one), defer closing
        // to allow the browser to move focus first and avoid stealing it back.
        const el = target as HTMLElement | null;
        const closestFocusable = el?.closest && (el.closest('input, textarea, select, button, a[href], [contenteditable], [tabindex], label') as HTMLElement | null);

        let willFocus = false;
        if (closestFocusable) {
          if (closestFocusable.tagName.toLowerCase() === 'label') {
            const forId = closestFocusable.getAttribute('for');
            if (forId) {
              const targetInput = document.getElementById(forId);
              if (targetInput) willFocus = true;
            } else {
              // label without for: may contain an input child
              if (closestFocusable.querySelector && closestFocusable.querySelector('input, textarea, select')) willFocus = true;
            }
          } else {
            // ignore tabindex="-1"
            const tab = closestFocusable.getAttribute && closestFocusable.getAttribute('tabindex');
            if (tab === '-1') {
              willFocus = false;
            } else {
              willFocus = true;
            }
          }
        }

        if (willFocus) {
          // Resolve actual focus target (if clicking a label, find the control)
          let focusTarget: HTMLElement | null = null;
          if (closestFocusable?.tagName?.toLowerCase() === 'label') {
            const forId = closestFocusable.getAttribute('for');
            if (forId) focusTarget = document.getElementById(forId) as HTMLElement | null;
            else focusTarget = closestFocusable.querySelector('input, textarea, select, [contenteditable]') as HTMLElement | null;
          } else {
            focusTarget = closestFocusable as HTMLElement | null;
          }

          window.setTimeout(() => {
            setIsDropdownOpen(false);
            window.setTimeout(() => {
              try { focusTarget && (focusTarget.focus as any)(); } catch (e) { /* ignore */ }
            }, 0);
          }, 0);
        } else {
          setIsDropdownOpen(false);
        }
      } catch (err) {
        // ignore
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('pointerdown', handlePointerDownOutside, { capture: true });
      document.addEventListener('touchstart', handlePointerDownOutside, { capture: true });
      // keep a click fallback for older browsers
      document.addEventListener('mousedown', handlePointerDownOutside, { capture: true });
    }

    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside, { capture: true });
      document.removeEventListener('touchstart', handlePointerDownOutside, { capture: true });
      document.removeEventListener('mousedown', handlePointerDownOutside, { capture: true });
    };
  }, [isDropdownOpen]);

  const toggleDropdown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Allow opening the dropdown even if the countries list is empty so styles and empty state are visible
    setIsDropdownOpen((s) => !s);
  };

  // Keep caret at end while typing/formatting so it doesn't jump to start
  useEffect(() => {
    if (isFocused && inputRef.current) {
      try {
        const len = (inputRef.current.value || '').length;
        // Use requestAnimationFrame to ensure DOM updated after value change
        requestAnimationFrame(() => {
          try { inputRef.current && inputRef.current.setSelectionRange(len, len); } catch (e) { /* ignore */ }
        });
      } catch (e) { /* ignore */ }
    }
  }, [localValue, isFocused]);

  useEffect(() => {
    // 🇨🇴 Inicializar país seleccionado cuando cargan los datos del backend
    // COMPORTAMIENTO:
    // - Si existe en sessionStorage (navegando entre steps): usa ese país
    // - Si NO existe en sessionStorage pero SÍ en localStorage (recarga de página): Colombia por defecto
    // - Si nada existe: Colombia por defecto
    
    if (countries && countries.length > 0 && !hasInitializedDefaultRef.current) {
      hasInitializedDefaultRef.current = true;
      
      // Prioridad 1: SessionStorage (navegación entre steps en la misma sesión)
      const savedInSession = selectedCountryKey && countries.find((p: any) => getCountryKey(p) === selectedCountryKey);
      
      if (savedInSession) {
        // Ya hay un país seleccionado en esta sesión, mantenerlo
        setDisplayCountryLocal(savedInSession);
        setSelectedCountryKey(getCountryKey(savedInSession));
        logger.log('📍 PhoneInput - País mantenido de sesión:', {
          nombre: savedInSession.nombre,
          codigo_iso: getCodigoIsoByNombre(savedInSession.nombre)
        });
        return;
      }
      
      // Prioridad 2: Si no hay sessionStorage, buscar Colombia (primera vez o recarga)
      const colombia = countries.find((p: any) => {
        const nombre = String(p.nombre || '').toLowerCase().trim();
        const iso = getCodigoIsoByNombre(p.nombre);
        return nombre === 'colombia' || iso === 'CO';
      });
      
      const paisPorDefecto = colombia || countries[0];
      setSelectedCountryKey(getCountryKey(paisPorDefecto));
      setDisplayCountryLocal(paisPorDefecto);
      
      logger.log('📍 PhoneInput - Colombia seleccionado por defecto:', {
        nombre: paisPorDefecto.nombre,
        codigo_iso: getCodigoIsoByNombre(paisPorDefecto.nombre),
        es_colombia: paisPorDefecto.nombre?.toLowerCase().trim() === 'colombia',
        razon: 'primera_vez_o_recarga'
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countries]);

  // Persist selected country in BOTH sessionStorage (for navigation) and localStorage (for page reload)
  useEffect(() => {
    // If nothing to persist, skip
    if (!selectedCountryKey && !displayCountryLocal) return;
    if (storageTimeoutRef.current) clearTimeout(storageTimeoutRef.current);
    storageTimeoutRef.current = setTimeout(() => {
      try {
        if (selectedCountryKey) {
          // SessionStorage: persiste durante la sesión de registro (navegación entre steps)
          sessionStorage.setItem('register_phone_selected_country', selectedCountryKey);
          // LocalStorage: persiste entre recargas de página
          localStorage.setItem('register_visitante_selected_country', selectedCountryKey);
        }
        
        if (displayCountryLocal) {
          // Persist a minimal object to avoid storing large or unexpected fields
          // FIX: Si codigo_iso viene null del backend, calcularlo desde el nombre
          const codigoIsoCalculado = displayCountryLocal.codigo_iso || getCodigoIsoByNombre(displayCountryLocal.nombre);
          
          const minimal = {
            id: displayCountryLocal.id,
            nombre: displayCountryLocal.nombre,
            codigo_iso: codigoIsoCalculado,
            codigo_telefono: displayCountryLocal.codigo_telefono,
            bandera_url: displayCountryLocal.bandera_url,
          };
          // SessionStorage: para navegación entre steps
          sessionStorage.setItem('register_phone_selected_country_data', JSON.stringify(minimal));
          // LocalStorage: para persistencia entre recargas
          localStorage.setItem('register_visitante_selected_country_data', JSON.stringify(minimal));
        }
      } catch (e) { /* ignore */ }
    }, 300);
    return () => { if (storageTimeoutRef.current) clearTimeout(storageTimeoutRef.current); };
  }, [selectedCountryKey, displayCountryLocal]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numericValue = e.target.value.replace(/\D/g, '');
    
    // 🚀 Marcar que el usuario está escribiendo
    isUserTypingRef.current = true;
    
    // Limitar a la longitud esperada del país
    const normalizedIso = getNormalizedIso(displayCountry);
    const requiredLength = PHONE_LENGTHS[normalizedIso] || 10;
    
    // Si se excede la longitud, truncar
    const limitedValue = numericValue.slice(0, requiredLength);
    
    // 🚀 Actualizar estado local
    setLocalValue(limitedValue);
    
    // 🚀 Actualizar estado padre con debounce (300ms) para mantener sincronización
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    
    debounceTimeoutRef.current = setTimeout(() => {
      onChange(name, limitedValue);
    }, 300);

    if (phoneError) setPhoneError(undefined);

    if (validationTimeoutRef.current) clearTimeout(validationTimeoutRef.current);
    validationTimeoutRef.current = setTimeout(() => {
      
      if (limitedValue.length === 0) {
        setPhoneError(undefined);
      } else if (limitedValue.length >= 6 && !isValidPhonePattern(limitedValue)) {
        // Validar patrón sospechoso PRIMERO
        setPhoneError(PHONE_VALIDATION_MESSAGES.invalidPattern);
      } else if (limitedValue.length === requiredLength) {
        setPhoneError(undefined);
      } else if (limitedValue.length > 0 && limitedValue.length !== requiredLength) {
        // Usar mensaje centralizado
        const countryName = displayCountry?.nombre || PHONE_VALIDATION_MESSAGES.defaultCountry;
        setPhoneError(PHONE_VALIDATION_MESSAGES.invalid(countryName, requiredLength));
      } else {
        setPhoneError(undefined);
      }
    }, 300);
  };

  return (
    <div className="registerInputGroup phoneInputGroup" data-testid={`input-group-${name}`} ref={dropdownRef}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {/* Country selector (populated from reference data) */}
        <button
          type="button"
          onClick={toggleDropdown}
          className={`countrySelectorButton ${isDropdownOpen ? 'open' : ''}`}
          data-state={isDropdownOpen ? 'open' : 'closed'}
          aria-haspopup="listbox"
          aria-label={selectedCountry ? `País ${selectedCountry.nombre}` : countries.length ? `País` : 'Sin códigos disponibles'}
          aria-expanded={isDropdownOpen}
          // allow the button to be interactive even when the countries list is empty
          disabled={false}
        >
          {/* Empty flag placeholder */}
          <span className="selectorFlagWrapper" aria-hidden>
            {displayCountry && (
              (() => {
                const c = displayCountry;
                // Prefer server-provided bandera_url; otherwise try centralized Countries mapping
                if (c.bandera_url) return <img src={c.bandera_url} alt={c.nombre} className="phone-country-flag" />;
                // Try to find matching country by Spanish name to render its FlagComponent
                const country = COUNTRIES.find((lc: any) => lc.name === c.nombre);
                if (country && country.FlagComponent) {
                  const Flag = country.FlagComponent as any;
                  return <Flag className="phone-country-flag" />;
                }
                return null;
              })()
            )}
          </span>
          <span className="phone-country-code selectorCountryCode">{displayCountry ? (() => {
            const c = displayCountry;
            // Normalizar: extraer solo dígitos para evitar prefijos con '+' duplicados
            const digits = String(c.codigo_telefono || '').replace(/\D/g, '');
            return digits ? `+${digits}` : '';
          })() : ''}</span>
          <ChevronDown className="countrySelectorArrow" size={18} aria-hidden="true" />
        </button>
  {/* Divider between selector and input - independent visual line */}
  <span className="phone-divider" aria-hidden />

        <input
          type="tel"
          name={name}
          id={name}
          ref={inputRef}
          value={formatPhoneNumber(localValue, getNormalizedIso(displayCountry))}
          onChange={handleInputChange}
          onFocus={(e) => {
            setIsFocused(true);
            // caret managed in effect to survive formatting re-renders
          }}
          onBlur={(e) => {
            // 🚀 Marcar que dejó de escribir
            isUserTypingRef.current = false;
            
            setIsFocused(false);
            
            // 🚀 Cancelar debounce pendiente
            if (debounceTimeoutRef.current) {
              clearTimeout(debounceTimeoutRef.current);
              debounceTimeoutRef.current = null;
            }
            
            // 🚀 Actualizar estado global con el valor local inmediatamente
            onChange(name, localValue);
            
            // Validate on blur using numeric content
            const current = e.target.value;
            const numbers = current.replace(/\D/g, '');
            const normalizedIso = getNormalizedIso(displayCountry);
            const requiredLength = PHONE_LENGTHS[normalizedIso] || 10;

            let validationError: string | undefined = undefined;
            if (numbers.length === 0) {
              validationError = required ? PHONE_VALIDATION_MESSAGES.required : undefined;
            } else if (numbers.length >= 6 && !isValidPhonePattern(numbers)) {
              // Validar patrón sospechoso PRIMERO
              validationError = PHONE_VALIDATION_MESSAGES.invalidPattern;
            } else if (numbers.length === requiredLength) {
              validationError = undefined;
            } else if (numbers.length > 0 && numbers.length !== requiredLength) {
              // Usar mensaje centralizado
              const countryName = displayCountry?.nombre || PHONE_VALIDATION_MESSAGES.defaultCountry;
              validationError = PHONE_VALIDATION_MESSAGES.invalid(countryName, requiredLength);
            }

            setPhoneError(validationError);
            onBlur(name);
          }}
          className={`registerInputField ${showError && (phoneError || error) ? 'error' : ''}`}
          placeholder={isFocused && (!localValue || localValue.trim() === '') ? getPhonePlaceholder(getNormalizedIso(displayCountry)) : ' '}
          required={required}
          maxLength={maxLength}
          autoComplete={autoComplete}
          inputMode="numeric"
          /* padding-left moved to CSS (.phoneInputGroup .registerInputField) to avoid inline styles */
          aria-required={required}
          aria-invalid={showError && Boolean(phoneError || error)}
          data-has-value={Boolean(localValue) || undefined}
          data-testid={`input-${name}`}
        />

        <label
          htmlFor={name}
          className="registerInputLabel"
        >
          {label}
          {required && <span aria-label="requerido"> *</span>}
        </label>
      </div>

      {/* Dropdown viewport (empty) */}
        {isDropdownOpen && (
        <div className="phone-country-dropdown" role="listbox" aria-label="Seleccionar país">
          <div className="phone-country-dropdown-viewport">
            {countries && countries.length > 0 ? (
              countries.map((c: any) => {
                const isSelected = getCountryKey(c) === selectedCountryKey;
                return (
                <button
                  key={c.id || c.codigo_iso}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  aria-label={`${c.nombre} ${(() => { const d = String(c.codigo_telefono || '').replace(/\D/g, ''); return d ? `+${d}` : ''; })()}`}
                  className={`phone-country-option ${isSelected ? 'selected' : ''}`}
                  onClick={() => {
                    // Si cambia de país, limpiar el campo de teléfono
                    const currentKey = getCountryKey(c);
                    if (currentKey !== selectedCountryKey && value && value.trim()) {
                      onChange(name, ''); // Limpiar el campo
                      setPhoneError(undefined); // Limpiar errores
                      
                      // Notificar al padre que se cambió de país (para limpiar touched y no mostrar error)
                      if (onCountryChange) {
                        onCountryChange(name);
                      }
                    }
                    
                    setSelectedCountryKey(currentKey);
                    setDisplayCountryLocal(c);
                    setIsDropdownOpen(false);
                  }}
                >
                      {c.bandera_url ? (
                        <img src={c.bandera_url} alt={`${c.nombre} bandera`} className="phone-country-flag" />
                      ) : (
                        (() => {
                          const country = COUNTRIES.find((lc: any) => lc.name === c.nombre);
                          if (country && country.FlagComponent) {
                            const Flag = country.FlagComponent as any;
                            return <Flag className="phone-country-flag" />;
                          }
                          return <span style={{ width: 22, height: 16, display: 'inline-block' }} aria-hidden />;
                        })()
                      )}
                      <span className="phone-country-code">
                        {(() => {
                          const digits = String(c.codigo_telefono || '').replace(/\D/g, '');
                          return digits ? `+${digits}` : '';
                        })()}
                      </span>
                      {/* 🎯 Mismo Check SVG que CustomSelect (size 18, strokeWidth controla grosor) */}
                      {isSelected && (
                        <Check size={18} strokeWidth={3} className="phone-country-check-icon" />
                      )}
                </button>
                );
              })
            ) : (
              <div className="phone-country-empty">Sin códigos disponibles</div>
            )}
          </div>
        </div>
      )}

        {/* Keep error markup compatible but prefer phoneError when present */}
      {showError && (phoneError || error) && (
        <span id={`${name}-error`} className={`registerErrorMessage ${(phoneError || error || '').length > 35 ? 'multiline' : ''}`} role="alert" data-testid={`error-${name}`}>
          <svg className="registerErrorIcon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="8" cy="8" r="7" fill="#d32f2f" />
            <path d="M8 4V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="8" cy="11.5" r="0.75" fill="white" />
          </svg>
          {phoneError || error}
        </span>
      )}
    </div>
  );
};

// Memoización para prevenir re-renders innecesarios
export default React.memo(PhoneInput);
