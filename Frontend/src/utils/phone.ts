/**
 * Phone utilities - Formateo y validación de números telefónicos
 * 
 * FUENTE DE DATOS CENTRALIZADA:
 * - PHONE_LENGTHS importado desde Countries.tsx (fuente única de verdad)
 * - PHONE_FORMATS específico de formateo visual
 * 
 * @module phone
 * @version 2.0.0
 */

// ============================================
// IMPORTS - Centralized data
// ============================================

/**
 * Importar PHONE_LENGTHS desde Countries.tsx
 * Evita duplicación y mantiene una única fuente de verdad
 */
import { PHONE_LENGTHS as LENGTHS } from './Countries';

// Re-exportar para compatibilidad con imports existentes
export { PHONE_LENGTHS } from './Countries';

// ============================================
// PHONE VALIDATION MESSAGES - Mensajes personalizables
// ============================================

/**
 * Mensajes de validación de teléfono
 * EDITABLE: Cambia estos textos para personalizar los mensajes de error
 */
export const PHONE_VALIDATION_MESSAGES = {
  /** Mensaje cuando el número no tiene la longitud correcta */
  invalid: (pais: string, total: number): string => 
    `${pais} requiere ${total} dígitos`,
  
  /** Mensaje cuando no hay país seleccionado */
  defaultCountry: 'Este país',
  
  /** Mensaje cuando el campo está vacío */
  required: 'Campo obligatorio',
  
  /** Mensaje cuando el número tiene un patrón sospechoso (dígitos repetidos) */
  invalidPattern: 'Número no válido (dígitos repetitivos)',
} as const;

// ============================================
// PHONE FORMATS - Formateo visual de números
// ============================================

/**
 * Formatos de visualización de números telefónicos por país
 * Usa 'X' como placeholder para dígitos
 * IMPORTANTE: Claves SIN comillas para coincidir con codigo_iso del backend
 * Actualizado 2025 para coincidir con PHONE_LENGTHS
 */
export const PHONE_FORMATS: Record<string, string> = {
  CO: 'XXX XXX XXXX',AR: 'XX XXXX-XXXX',BO: 'X XXX XXXX',BR: 'XX XXXXX-XXXX',CL: 'X XXXX XXXX',CR: 'XXXX XXXX',CU: 'X XXX XXXX',EC: 'XX XXX XXXX',SV: 'XXXX XXXX',GT: 'XXXX XXXX',HN: 'XXXX XXXX',MX: 'XX XXXX XXXX',NI: 'XXXX XXXX',PA: 'XXXX XXXX',PY: 'XXX XXX XXX',PE: 'XXX XXX XXX',DO: 'XXX XXX-XXXX',UY: 'XXX XXX XXX',VE: 'XXX XXXXXXX',US: 'XXX-XXX-XXXX',CA: 'XXX-XXX-XXXX',ES: 'XXX XX XX XX',FR: 'XX XX XX XX XX',IT: 'XXX XXX XXXX',PT: 'XXX XXX XXX',GB: 'XXXXX XXXXXX',DE: 'XXXX XXXXXXX',AT: 'XXXX XXXXXXX',BE: 'XXXX XX XX XX',CH: 'XXX XXX XX XX',HR: 'XXX XXX XXX',CZ: 'XXX XXX XXX',SK: 'XXX XXX XXX',SI: 'XXX XXX XX',BG: 'XXX XXX XXX',RO: 'XXX XXX XXXX',HU: 'XX XXX XXXX',LV: 'XX XXX XXX',LT: 'XXX XXXXX',EE: 'XXX XXXX',CN: 'XXX XXXX XXXX',IN: 'XXXXX XXXXX',JP: 'XXX-XXXX-XXXX',KR: 'XXX-XXXX-XXXX',KZ: 'XXX XXX XXXX',UZ: 'XX XXX XXXX',KG: 'XXX XXX XXX',TJ: 'XXX XXX XXX',TW: 'XXX XXX XXX',MN: 'XXXX XXXX',BN: 'XXX XXXX',KH: 'XXX XXX XXX',LA: 'XXX XXX XXXX',MM: 'XXX XXX XXX',AU: 'XXXX XXX XXX',NZ: 'XXX XXX XXX',SB: 'XXX XXXX',VU: 'XXX XXXX',NC: 'XXXXXX',PF: 'XX XXX XXX',WS: 'XXX XXXX',TO: 'XXX XXXX',RU: 'XXX XXX-XX-XX',BY: 'XX XXX-XX-XX',AM: 'XX XXXXXX',AZ: 'XX XXX-XX-XX',MD: 'XX XXXXXX',GE: 'XXX XX-XX-XX',FI: 'XXX XXX XXXX',SE: 'XXX XXX XXXX'
};

// ============================================
// VALIDATION HELPERS
// ============================================

/**
 * Valida que un número telefónico no tenga patrones sospechosos
 * @param phoneNumber - Número telefónico (solo dígitos)
 * @returns true si el número es válido, false si tiene patrones sospechosos
 * 
 * Detecta:
 * - Todos los dígitos iguales (11111111, 88888888)
 * - Secuencias ascendentes (12345678)
 * - Secuencias descendentes (87654321)
 */
export const isValidPhonePattern = (phoneNumber: string): boolean => {
  const numbers = String(phoneNumber || '').replace(/\D/g, '');
  
  if (numbers.length < 6) return true; // Números cortos no se validan
  
  // Detectar todos los dígitos iguales (ej: 11111111, 88888888)
  const allSameDigit = /^(\d)\1+$/.test(numbers);
  if (allSameDigit) return false;
  
  // Detectar secuencias ascendentes largas (ej: 12345678, 01234567)
  let isAscending = true;
  let isDescending = true;
  
  for (let i = 1; i < numbers.length; i++) {
    const current = parseInt(numbers[i]);
    const previous = parseInt(numbers[i - 1]);
    
    if (current !== previous + 1) isAscending = false;
    if (current !== previous - 1) isDescending = false;
    
    if (!isAscending && !isDescending) break;
  }
  
  // Si es una secuencia completa ascendente o descendente, rechazar
  if (isAscending || isDescending) return false;
  
  return true;
};

// ============================================
// FORMATTING FUNCTIONS
// ============================================

/**
 * Formatea un número telefónico según el país
 * @param value - Número telefónico sin formato
 * @param countryCode - Código ISO del país (case-insensitive)
 * @returns Número formateado con espacios/guiones según el país
 */
export const formatPhoneNumber = (value: string, countryCode: string): string => {
  const numbers = String(value || '').replace(/\D/g, '');
  
  // Normalizar countryCode a uppercase para ser case-insensitive
  const normalizedCode = String(countryCode || '').toUpperCase().trim();

  const formats: Record<string, (nums: string) => string> = {
    CO: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,10)}`; },
    AR: (nums) => { if (nums.length <= 2) return nums; if (nums.length <= 6) return `${nums.slice(0,2)} ${nums.slice(2)}`; return `${nums.slice(0,2)} ${nums.slice(2,6)}-${nums.slice(6,10)}`; },
    BO: (nums) => { if (nums.length <= 1) return nums; if (nums.length <= 4) return `${nums.slice(0,1)} ${nums.slice(1)}`; return `${nums.slice(0,1)} ${nums.slice(1,4)} ${nums.slice(4,8)}`; },
    BR: (nums) => { if (nums.length <= 2) return nums.length > 0 ? `(${nums}` : ''; if (nums.length <= 7) return `(${nums.slice(0,2)}) ${nums.slice(2)}`; return `(${nums.slice(0,2)}) ${nums.slice(2,7)}-${nums.slice(7,11)}`; },
    CL: (nums) => { if (nums.length <= 1) return nums; if (nums.length <= 5) return `${nums.slice(0,1)} ${nums.slice(1)}`; return `${nums.slice(0,1)} ${nums.slice(1,5)} ${nums.slice(5,9)}`; },
    CR: (nums) => { if (nums.length <= 4) return nums; return `${nums.slice(0,4)} ${nums.slice(4,8)}`; },
    CU: (nums) => { if (nums.length <= 1) return nums; if (nums.length <= 4) return `${nums.slice(0,1)} ${nums.slice(1)}`; return `${nums.slice(0,1)} ${nums.slice(1,4)} ${nums.slice(4,8)}`; },
    EC: (nums) => { if (nums.length <= 2) return nums; if (nums.length <= 5) return `${nums.slice(0,2)} ${nums.slice(2)}`; return `${nums.slice(0,2)} ${nums.slice(2,5)} ${nums.slice(5,9)}`; },
    SV: (nums) => { if (nums.length <= 4) return nums; return `${nums.slice(0,4)} ${nums.slice(4,8)}`; },
    GT: (nums) => { if (nums.length <= 4) return nums; return `${nums.slice(0,4)} ${nums.slice(4,8)}`; },
    HN: (nums) => { if (nums.length <= 4) return nums; return `${nums.slice(0,4)} ${nums.slice(4,8)}`; },
    MX: (nums) => { if (nums.length <= 2) return nums; if (nums.length <= 6) return `${nums.slice(0,2)} ${nums.slice(2)}`; return `${nums.slice(0,2)} ${nums.slice(2,6)} ${nums.slice(6,10)}`; },
    NI: (nums) => { if (nums.length <= 4) return nums; return `${nums.slice(0,4)} ${nums.slice(4,8)}`; },
    PA: (nums) => { if (nums.length <= 4) return nums; return `${nums.slice(0,4)} ${nums.slice(4,8)}`; },
    PY: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,9)}`; },
    PE: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,9)}`; },
    DO: (nums) => { if (nums.length <= 3) return nums.length > 0 ? `(${nums}` : ''; if (nums.length <= 6) return `(${nums.slice(0,3)}) ${nums.slice(3)}`; return `(${nums.slice(0,3)}) ${nums.slice(3,6)}-${nums.slice(6,10)}`; },
    UY: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,9)}`; },
    VE: (nums) => { if (nums.length <= 3) return nums; return `${nums.slice(0,3)} ${nums.slice(3,10)}`; },
    US: (nums) => { if (nums.length <= 3) return nums.length > 0 ? `(${nums}` : ''; if (nums.length <= 6) return `(${nums.slice(0,3)}) ${nums.slice(3)}`; return `(${nums.slice(0,3)}) ${nums.slice(3,6)}-${nums.slice(6,10)}`; },
    CA: (nums) => { if (nums.length <= 3) return nums.length > 0 ? `(${nums}` : ''; if (nums.length <= 6) return `(${nums.slice(0,3)}) ${nums.slice(3)}`; return `(${nums.slice(0,3)}) ${nums.slice(3,6)}-${nums.slice(6,10)}`; },
    ES: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 5) return `${nums.slice(0,3)} ${nums.slice(3)}`; if (nums.length <= 7) return `${nums.slice(0,3)} ${nums.slice(3,5)} ${nums.slice(5)}`; return `${nums.slice(0,3)} ${nums.slice(3,5)} ${nums.slice(5,7)} ${nums.slice(7,9)}`; },
    FR: (nums) => { if (nums.length <= 2) return nums; if (nums.length <= 4) return `${nums.slice(0,2)} ${nums.slice(2)}`; if (nums.length <= 6) return `${nums.slice(0,2)} ${nums.slice(2,4)} ${nums.slice(4)}`; if (nums.length <= 8) return `${nums.slice(0,2)} ${nums.slice(2,4)} ${nums.slice(4,6)} ${nums.slice(6)}`; return `${nums.slice(0,2)} ${nums.slice(2,4)} ${nums.slice(4,6)} ${nums.slice(6,8)} ${nums.slice(8,10)}`; },
    IT: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,10)}`; },
    PT: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,9)}`; },
    GB: (nums) => { if (nums.length <= 5) return nums; return `${nums.slice(0,5)} ${nums.slice(5,11)}`; },
    DE: (nums) => { if (nums.length <= 4) return nums; return `${nums.slice(0,4)} ${nums.slice(4,11)}`; },
    AT: (nums) => { if (nums.length <= 4) return nums; return `${nums.slice(0,4)} ${nums.slice(4,11)}`; },
    BE: (nums) => { if (nums.length <= 4) return nums; if (nums.length <= 6) return `${nums.slice(0,4)} ${nums.slice(4)}`; if (nums.length <= 8) return `${nums.slice(0,4)} ${nums.slice(4,6)} ${nums.slice(6)}`; return `${nums.slice(0,4)} ${nums.slice(4,6)} ${nums.slice(6,8)} ${nums.slice(8,9)}`; },
    CH: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; if (nums.length <= 8) return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,8)} ${nums.slice(8,10)}`; },
    FI: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,10)}`; },
    SE: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,10)}`; },
    LT: (nums) => { if (nums.length <= 3) return nums; return `${nums.slice(0,3)} ${nums.slice(3,8)}`; },
    SI: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,8)}`; },
    EE: (nums) => { if (nums.length <= 3) return nums; return `${nums.slice(0,3)} ${nums.slice(3,7)}`; },
    BG: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,9)}`; },
    LA: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,10)}`; },
    MM: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,9)}`; },
    PF: (nums) => { if (nums.length <= 2) return nums; if (nums.length <= 5) return `${nums.slice(0,2)} ${nums.slice(2)}`; return `${nums.slice(0,2)} ${nums.slice(2,5)} ${nums.slice(5,8)}`; },
    TO: (nums) => { if (nums.length <= 3) return nums; return `${nums.slice(0,3)} ${nums.slice(3,7)}`; },
    CN: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 7) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,7)} ${nums.slice(7,11)}`; },
    IN: (nums) => { if (nums.length <= 5) return nums; return `${nums.slice(0,5)} ${nums.slice(5,10)}`; },
    JP: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 7) return `${nums.slice(0,3)}-${nums.slice(3)}`; return `${nums.slice(0,3)}-${nums.slice(3,7)}-${nums.slice(7,11)}`; },
    KR: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 7) return `${nums.slice(0,3)}-${nums.slice(3)}`; return `${nums.slice(0,3)}-${nums.slice(3,7)}-${nums.slice(7,11)}`; },
    AU: (nums) => { if (nums.length <= 4) return nums; if (nums.length <= 7) return `${nums.slice(0,4)} ${nums.slice(4)}`; return `${nums.slice(0,4)} ${nums.slice(4,7)} ${nums.slice(7,10)}`; },
    NZ: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)} ${nums.slice(6,9)}`; },
    SB: (nums) => { if (nums.length <= 3) return nums; return `${nums.slice(0,3)} ${nums.slice(3,7)}`; },
    VU: (nums) => { if (nums.length <= 3) return nums; return `${nums.slice(0,3)} ${nums.slice(3,7)}`; },
    NC: (nums) => nums,
    WS: (nums) => { if (nums.length <= 3) return nums; return `${nums.slice(0,3)} ${nums.slice(3,7)}`; },
    RU: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 6) return `${nums.slice(0,3)} ${nums.slice(3)}`; if (nums.length <= 8) return `${nums.slice(0,3)} ${nums.slice(3,6)}-${nums.slice(6)}`; return `${nums.slice(0,3)} ${nums.slice(3,6)}-${nums.slice(6,8)}-${nums.slice(8,10)}`; },
    BY: (nums) => { if (nums.length <= 2) return nums; if (nums.length <= 5) return `${nums.slice(0,2)} ${nums.slice(2)}`; if (nums.length <= 7) return `${nums.slice(0,2)} ${nums.slice(2,5)}-${nums.slice(5)}`; return `${nums.slice(0,2)} ${nums.slice(2,5)}-${nums.slice(5,7)}-${nums.slice(7,9)}`; },
    AM: (nums) => { if (nums.length <= 2) return nums; return `${nums.slice(0,2)} ${nums.slice(2,8)}`; },
    AZ: (nums) => { if (nums.length <= 2) return nums; if (nums.length <= 5) return `${nums.slice(0,2)} ${nums.slice(2)}`; if (nums.length <= 7) return `${nums.slice(0,2)} ${nums.slice(2,5)}-${nums.slice(5)}`; return `${nums.slice(0,2)} ${nums.slice(2,5)}-${nums.slice(5,7)}-${nums.slice(7,9)}`; },
    MD: (nums) => { if (nums.length <= 2) return nums; return `${nums.slice(0,2)} ${nums.slice(2,8)}`; },
    GE: (nums) => { if (nums.length <= 3) return nums; if (nums.length <= 5) return `${nums.slice(0,3)} ${nums.slice(3)}`; if (nums.length <= 7) return `${nums.slice(0,3)} ${nums.slice(3,5)}-${nums.slice(5)}`; return `${nums.slice(0,3)} ${nums.slice(3,5)}-${nums.slice(5,7)}-${nums.slice(7,9)}`; }
  };

  const fn = formats[normalizedCode];
  return fn ? fn(numbers) : numbers;
};

// ============================================
// PLACEHOLDER & VALIDATION
// ============================================

/**
 * Obtiene el placeholder de ejemplo para un país
 * @param countryCode - Código ISO del país (case-insensitive)
 * @returns Número de ejemplo formateado
 */
export const getPhonePlaceholder = (countryCode?: string): string => {
  // Normalizar countryCode a uppercase
  const normalizedCode = String(countryCode || '').toUpperCase().trim();
  
  const examples: Record<string, string> = {
    CO: '314 865 7680',AR: '11 1234-5678',BO: '7 123 4567',BR: '11 91234-5678',CL: '9 1234 5678',CR: '8765 4321',CU: '5 123 4567',EC: '98 765 4321',SV: '7654 3210',GT: '5123 4567',HN: '9876 5432',MX: '55 1234 5678',NI: '8765 4321',PA: '6123 4567',PY: '981 234 567',PE: '987 654 321',DO: '809 234-5678',UY: '094 123 456',VE: '414 1234567',US: '555-123-4567',CA: '416-123-4567',ES: '612 34 56 78',FR: '06 12 34 56 78',IT: '320 123 4567',PT: '912 345 678',GB: '07700 900123',DE: '0151 2345678',AT: '0664 1234567',BE: '0470 12 34 5',CH: '079 123 45 67',HR: '091 234 567',CZ: '601 234 567',SK: '901 234 567',SI: '031 23 45',BG: '087 234 567',RO: '072 345 6789',HU: '20 123 4567',LV: '21 234 567',LT: '612 34567',EE: '5123 456',RU: '912 345-67-89',BY: '29 491-19-11',AM: '91 123456',AZ: '40 123-45-67',MD: '22 123456',GE: '555 12-34-56',CN: '138 0013 8000',IN: '98765 43210',JP: '090-1234-5678',KR: '010-1234-5678',KZ: '701 234 5678',UZ: '91 234 5678',KG: '700 123 456',TJ: '917 123 456',TW: '912 345 678',MN: '8812 3456',BN: '712 3456',KH: '012 345 678',LA: '020 123 4567',MM: '091 234 567',AU: '0412 345 678',NZ: '021 123 456',SB: '747 1234',VU: '595 1234',NC: '751234',PF: '87 123 456',WS: '601 2345',TO: '771 234',FI: '041 234 5678',SE: '070 123 4567'
  };
  return examples[normalizedCode] || '123 456 7890';
};

/**
 * Genera mensaje de validación para un país
 * @param countryCode - Código ISO del país (case-insensitive)
 * @returns Mensaje con longitud y formato esperados
 */
export const getPhoneValidationMessage = (countryCode?: string): string => {
  const normalizedCode = String(countryCode || '').toUpperCase().trim();
  const length = LENGTHS[normalizedCode] || 10;
  const format = PHONE_FORMATS[normalizedCode] || 'XXXXXXXXXX';
  return `Debe tener ${length} dígitos. Formato: ${format}`;
};
