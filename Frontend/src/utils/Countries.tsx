/**
 * Countries.tsx - Sistema centralizado de países y banderas
 * 
 * ✅ ÚNICO PUNTO DE VERDAD para:
 * - Códigos de país (ISO 3166-1 alpha-2)
 * - Nombres de países (en español)
 * - Códigos de marcación telefónica
 * - Componentes de banderas SVG
 * - Longitudes de números telefónicos
 * 
 * @module Countries
 * @version 1.0.0
 * @author Sistema CEA San Emigdio
 */

import * as CountryFlags from 'country-flag-icons/react/3x2';

// ============================================
// TYPES & INTERFACES
// ============================================

/**
 * Interfaz para país con bandera SVG
 */
export interface Country {
  /** Código ISO 3166-1 alpha-2 */
  code: string;
  /** Nombre del país en español */
  name: string;
  /** Código de marcación telefónica (con +) */
  dialCode: string;
  /** Componente React de la bandera SVG */
  FlagComponent: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

// ============================================
// COUNTRIES DATA - Lista completa de países
// ============================================

/**
 * Lista completa de países con banderas SVG
 * Organizados por región geográfica
 */
export const COUNTRIES: Country[] = [
  // América Latina
  { code: 'AR', name: 'Argentina', dialCode: '+54', FlagComponent: CountryFlags.AR },
  { code: 'BO', name: 'Bolivia', dialCode: '+591', FlagComponent: CountryFlags.BO },
  { code: 'BR', name: 'Brasil', dialCode: '+55', FlagComponent: CountryFlags.BR },
  { code: 'CL', name: 'Chile', dialCode: '+56', FlagComponent: CountryFlags.CL },
  { code: 'CO', name: 'Colombia', dialCode: '+57', FlagComponent: CountryFlags.CO },
  { code: 'CR', name: 'Costa Rica', dialCode: '+506', FlagComponent: CountryFlags.CR },
  { code: 'CU', name: 'Cuba', dialCode: '+53', FlagComponent: CountryFlags.CU },
  { code: 'EC', name: 'Ecuador', dialCode: '+593', FlagComponent: CountryFlags.EC },
  { code: 'SV', name: 'El Salvador', dialCode: '+503', FlagComponent: CountryFlags.SV },
  { code: 'GT', name: 'Guatemala', dialCode: '+502', FlagComponent: CountryFlags.GT },
  { code: 'HN', name: 'Honduras', dialCode: '+504', FlagComponent: CountryFlags.HN },
  { code: 'MX', name: 'México', dialCode: '+52', FlagComponent: CountryFlags.MX },
  { code: 'NI', name: 'Nicaragua', dialCode: '+505', FlagComponent: CountryFlags.NI },
  { code: 'PA', name: 'Panamá', dialCode: '+507', FlagComponent: CountryFlags.PA },
  { code: 'PY', name: 'Paraguay', dialCode: '+595', FlagComponent: CountryFlags.PY },
  { code: 'PE', name: 'Perú', dialCode: '+51', FlagComponent: CountryFlags.PE },
  { code: 'DO', name: 'República Dominicana', dialCode: '+1', FlagComponent: CountryFlags.DO },
  { code: 'UY', name: 'Uruguay', dialCode: '+598', FlagComponent: CountryFlags.UY },
  { code: 'VE', name: 'Venezuela', dialCode: '+58', FlagComponent: CountryFlags.VE },

  // América del Norte
  { code: 'CA', name: 'Canadá', dialCode: '+1', FlagComponent: CountryFlags.CA },
  { code: 'US', name: 'Estados Unidos', dialCode: '+1', FlagComponent: CountryFlags.US },

  // Europa Occidental
  { code: 'DE', name: 'Alemania', dialCode: '+49', FlagComponent: CountryFlags.DE },
  { code: 'AT', name: 'Austria', dialCode: '+43', FlagComponent: CountryFlags.AT },
  { code: 'BE', name: 'Bélgica', dialCode: '+32', FlagComponent: CountryFlags.BE },
  { code: 'ES', name: 'España', dialCode: '+34', FlagComponent: CountryFlags.ES },
  { code: 'FR', name: 'Francia', dialCode: '+33', FlagComponent: CountryFlags.FR },
  { code: 'IT', name: 'Italia', dialCode: '+39', FlagComponent: CountryFlags.IT },
  { code: 'PT', name: 'Portugal', dialCode: '+351', FlagComponent: CountryFlags.PT },
  { code: 'GB', name: 'Reino Unido', dialCode: '+44', FlagComponent: CountryFlags.GB },
  { code: 'CH', name: 'Suiza', dialCode: '+41', FlagComponent: CountryFlags.CH },

  // Europa del Este
  { code: 'AM', name: 'Armenia', dialCode: '+374', FlagComponent: CountryFlags.AM },
  { code: 'AZ', name: 'Azerbaiyán', dialCode: '+994', FlagComponent: CountryFlags.AZ },
  { code: 'BY', name: 'Bielorrusia', dialCode: '+375', FlagComponent: CountryFlags.BY },
  { code: 'BG', name: 'Bulgaria', dialCode: '+359', FlagComponent: CountryFlags.BG },
  { code: 'HR', name: 'Croacia', dialCode: '+385', FlagComponent: CountryFlags.HR },
  { code: 'SK', name: 'Eslovaquia', dialCode: '+421', FlagComponent: CountryFlags.SK },
  { code: 'SI', name: 'Eslovenia', dialCode: '+386', FlagComponent: CountryFlags.SI },
  { code: 'EE', name: 'Estonia', dialCode: '+372', FlagComponent: CountryFlags.EE },
  { code: 'GE', name: 'Georgia', dialCode: '+995', FlagComponent: CountryFlags.GE },
  { code: 'HU', name: 'Hungría', dialCode: '+36', FlagComponent: CountryFlags.HU },
  { code: 'LV', name: 'Letonia', dialCode: '+371', FlagComponent: CountryFlags.LV },
  { code: 'LT', name: 'Lituania', dialCode: '+370', FlagComponent: CountryFlags.LT },
  { code: 'MD', name: 'Moldavia', dialCode: '+373', FlagComponent: CountryFlags.MD },
  { code: 'CZ', name: 'República Checa', dialCode: '+420', FlagComponent: CountryFlags.CZ },
  { code: 'RO', name: 'Rumanía', dialCode: '+40', FlagComponent: CountryFlags.RO },
  { code: 'RU', name: 'Rusia', dialCode: '+7', FlagComponent: CountryFlags.RU },

  // Europa Nórdica
  { code: 'DK', name: 'Dinamarca', dialCode: '+45', FlagComponent: CountryFlags.DK },
  { code: 'FI', name: 'Finlandia', dialCode: '+358', FlagComponent: CountryFlags.FI },
  { code: 'IS', name: 'Islandia', dialCode: '+354', FlagComponent: CountryFlags.IS },
  { code: 'NO', name: 'Noruega', dialCode: '+47', FlagComponent: CountryFlags.NO },
  { code: 'SE', name: 'Suecia', dialCode: '+46', FlagComponent: CountryFlags.SE },

  // Asia Oriental
  { code: 'CN', name: 'China', dialCode: '+86', FlagComponent: CountryFlags.CN },
  { code: 'KR', name: 'Corea del Sur', dialCode: '+82', FlagComponent: CountryFlags.KR },
  { code: 'JP', name: 'Japón', dialCode: '+81', FlagComponent: CountryFlags.JP },
  { code: 'MN', name: 'Mongolia', dialCode: '+976', FlagComponent: CountryFlags.MN },
  { code: 'TW', name: 'Taiwán', dialCode: '+886', FlagComponent: CountryFlags.TW },

  // Asia Central
  { code: 'KZ', name: 'Kazajistán', dialCode: '+7', FlagComponent: CountryFlags.KZ },
  { code: 'KG', name: 'Kirguistán', dialCode: '+996', FlagComponent: CountryFlags.KG },
  { code: 'TJ', name: 'Tayikistán', dialCode: '+992', FlagComponent: CountryFlags.TJ },
  { code: 'UZ', name: 'Uzbekistán', dialCode: '+998', FlagComponent: CountryFlags.UZ },

  // Asia del Sur
  { code: 'IN', name: 'India', dialCode: '+91', FlagComponent: CountryFlags.IN },

  // Sudeste Asiático
  { code: 'BN', name: 'Brunéi', dialCode: '+673', FlagComponent: CountryFlags.BN },
  { code: 'KH', name: 'Camboya', dialCode: '+855', FlagComponent: CountryFlags.KH },
  { code: 'LA', name: 'Laos', dialCode: '+856', FlagComponent: CountryFlags.LA },
  { code: 'MM', name: 'Myanmar', dialCode: '+95', FlagComponent: CountryFlags.MM },

  // Oceanía
  { code: 'AU', name: 'Australia', dialCode: '+61', FlagComponent: CountryFlags.AU },
  { code: 'SB', name: 'Islas Salomón', dialCode: '+677', FlagComponent: CountryFlags.SB },
  { code: 'NC', name: 'Nueva Caledonia', dialCode: '+687', FlagComponent: CountryFlags.NC },
  { code: 'NZ', name: 'Nueva Zelanda', dialCode: '+64', FlagComponent: CountryFlags.NZ },
  { code: 'PF', name: 'Polinesia Francesa', dialCode: '+689', FlagComponent: CountryFlags.PF },
  { code: 'WS', name: 'Samoa', dialCode: '+685', FlagComponent: CountryFlags.WS },
  { code: 'TO', name: 'Tonga', dialCode: '+676', FlagComponent: CountryFlags.TO },
  { code: 'VU', name: 'Vanuatu', dialCode: '+678', FlagComponent: CountryFlags.VU },
];

// ============================================
// PHONE LENGTHS - Longitudes de números por país
// ============================================

/**
 * Longitudes exactas de números telefónicos por país (solo dígitos, sin formato)
 * Basado en estándares internacionales de telecomunicaciones 2025 (ITU-T E.164)
 * 
 * NOTA: Estas longitudes son para números móviles/celulares modernos.
 * Algunos países pueden aceptar rangos (ej: 8-10 dígitos), aquí usamos la longitud más común.
 */
export const PHONE_LENGTHS: Record<string, number> = {
  // América Latina
  AR: 10, // Argentina (sin 0 ni 15 del prefijo)
  BO: 8,  // Bolivia
  BR: 11, // Brasil (2 dígitos código área + 9 dígitos)
  CL: 9,  // Chile
  CO: 10, // Colombia
  CR: 8,  // Costa Rica
  CU: 8,  // Cuba
  EC: 9,  // Ecuador (1 dígito código + 8 dígitos)
  SV: 8,  // El Salvador
  GT: 8,  // Guatemala
  HN: 8,  // Honduras
  MX: 10, // México
  NI: 8,  // Nicaragua
  PA: 8,  // Panamá
  PY: 9,  // Paraguay
  PE: 9,  // Perú
  DO: 10, // República Dominicana
  UY: 9,  // Uruguay (actualizado: 9 dígitos con el 0 inicial)
  VE: 10, // Venezuela

  // América del Norte
  CA: 10, // Canadá
  US: 10, // Estados Unidos

  // Europa Occidental
  DE: 11, // Alemania (puede variar 10-11, usamos 11)
  AT: 11, // Austria (actualizado: puede ser 10-11, usamos 11)
  BE: 9,  // Bélgica
  ES: 9,  // España
  FR: 10, // Francia (actualizado: 10 dígitos incluyendo el 0 inicial)
  IT: 10, // Italia (puede variar 9-10, usamos 10)
  PT: 9,  // Portugal
  GB: 11, // Reino Unido (actualizado: 11 dígitos incluyendo el 0 inicial)
  CH: 10, // Suiza (actualizado: 10 dígitos incluyendo el 0 inicial)

  // Europa del Este
  AM: 8,  // Armenia
  AZ: 9,  // Azerbaiyán
  BY: 9,  // Bielorrusia
  BG: 9,  // Bulgaria
  HR: 9,  // Croacia
  SK: 9,  // Eslovaquia
  SI: 8,  // Eslovenia
  EE: 7,  // Estonia (puede ser 7-8, usamos 7)
  GE: 9,  // Georgia
  HU: 9,  // Hungría
  LV: 8,  // Letonia
  LT: 8,  // Lituania
  MD: 8,  // Moldavia
  CZ: 9,  // República Checa
  RO: 10, // Rumanía
  RU: 10, // Rusia

  // Europa Nórdica
  DK: 8,  // Dinamarca
  FI: 10, // Finlandia (actualizado: 10 dígitos incluyendo prefijos)
  IS: 7,  // Islandia
  NO: 8,  // Noruega
  SE: 10, // Suecia (actualizado: 10 dígitos incluyendo el 0 inicial)

  // Asia Oriental
  CN: 11, // China
  KR: 10, // Corea del Sur (puede ser 9-10, usamos 10)
  JP: 10, // Japón (puede variar 10-11, usamos 10)
  MN: 8,  // Mongolia
  TW: 9,  // Taiwán

  // Asia Central
  KZ: 10, // Kazajistán
  KG: 9,  // Kirguistán
  TJ: 9,  // Tayikistán
  UZ: 9,  // Uzbekistán

  // Asia del Sur
  IN: 10, // India

  // Sudeste Asiático
  BN: 7,  // Brunéi
  KH: 9,  // Camboya (actualizado: puede ser 8-9, usamos 9)
  LA: 10, // Laos (actualizado: 10 dígitos incluyendo prefijos)
  MM: 9,  // Myanmar (puede variar 7-9, usamos 9)

  // Oceanía
  AU: 9,  // Australia
  SB: 7,  // Islas Salomón
  NC: 6,  // Nueva Caledonia
  NZ: 9,  // Nueva Zelanda (actualizado: 9 dígitos incluyendo el 0 inicial)
  PF: 8,  // Polinesia Francesa (actualizado: 8 dígitos)
  WS: 7,  // Samoa
  TO: 7,  // Tonga (actualizado: 7 dígitos)
  VU: 7,  // Vanuatu
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Busca un país por código ISO
 */
export const getCountryByCode = (code: string): Country | undefined => {
  return COUNTRIES.find(c => c.code === code);
};

/**
 * Busca un país por nombre (case-insensitive)
 */
export const getCountryByName = (name: string): Country | undefined => {
  const normalized = name.toLowerCase().trim();
  return COUNTRIES.find(c => c.name.toLowerCase() === normalized);
};

/**
 * Busca un país por código de marcación
 */
export const getCountryByDialCode = (dialCode: string): Country | undefined => {
  const normalized = dialCode.replace(/\D/g, '');
  return COUNTRIES.find(c => c.dialCode.replace(/\D/g, '') === normalized);
};

/**
 * Obtiene la longitud esperada del número telefónico para un país
 */
export const getPhoneLength = (countryCode: string): number => {
  return PHONE_LENGTHS[countryCode] || 10; // Default: 10 dígitos
};

/**
 * Valida si un número telefónico tiene la longitud correcta para su país
 */
export const isValidPhoneLength = (phoneNumber: string, countryCode: string): boolean => {
  const digits = phoneNumber.replace(/\D/g, '');
  const expectedLength = getPhoneLength(countryCode);
  return digits.length === expectedLength;
};

/**
 * 🎯 SOLUCIÓN DE MAPEO: Obtiene el código ISO a partir del nombre del país
 * 
 * Esta función mapea los nombres de países devueltos por el backend
 * (que no incluye codigo_iso en la BD) a los códigos ISO estándar.
 * 
 * @param nombrePais - Nombre del país como viene del backend (ej: "Colombia", "Argentina")
 * @returns Código ISO 3166-1 alpha-2 en mayúsculas (ej: "CO", "AR") o string vacío si no se encuentra
 * 
 * @example
 * getCodigoIsoByNombre('Colombia') // 'CO'
 * getCodigoIsoByNombre('argentina') // 'AR' (case-insensitive)
 * getCodigoIsoByNombre('República Dominicana') // 'DO'
 */
export const getCodigoIsoByNombre = (nombrePais: string): string => {
  const normalized = String(nombrePais || '').toLowerCase().trim();
  
  // Mapeo completo basado en los datos del backend (database.sql líneas 1868-1920+)
  const mapping: Record<string, string> = {
    // América Latina
    'argentina': 'AR',
    'bolivia': 'BO',
    'brasil': 'BR',
    'chile': 'CL',
    'colombia': 'CO',
    'costa rica': 'CR',
    'cuba': 'CU',
    'ecuador': 'EC',
    'el salvador': 'SV',
    'guatemala': 'GT',
    'honduras': 'HN',
    'méxico': 'MX',
    'mexico': 'MX', // Variante sin acento
    'nicaragua': 'NI',
    'panamá': 'PA',
    'panama': 'PA', // Variante sin acento
    'paraguay': 'PY',
    'perú': 'PE',
    'peru': 'PE', // Variante sin acento
    'república dominicana': 'DO',
    'republica dominicana': 'DO', // Variante sin acento
    'uruguay': 'UY',
    'venezuela': 'VE',
    
    // América del Norte
    'canadá': 'CA',
    'canada': 'CA', // Variante sin acento
    'estados unidos': 'US',
    
    // Europa Occidental
    'alemania': 'DE',
    'austria': 'AT',
    'bélgica': 'BE',
    'belgica': 'BE', // Variante sin acento
    'españa': 'ES',
    'espana': 'ES', // Variante sin acento
    'francia': 'FR',
    'italia': 'IT',
    'portugal': 'PT',
    'reino unido': 'GB',
    'suiza': 'CH',
    
    // Europa del Este
    'armenia': 'AM',
    'azerbaiyán': 'AZ',
    'azerbaiyan': 'AZ', // Variante sin acento
    'bielorrusia': 'BY',
    'bulgaria': 'BG',
    'croacia': 'HR',
    'eslovaquia': 'SK',
    'eslovenia': 'SI',
    'estonia': 'EE',
    'georgia': 'GE',
    'hungría': 'HU',
    'hungria': 'HU', // Variante sin acento
    'letonia': 'LV',
    'lituania': 'LT',
    'moldavia': 'MD',
    'república checa': 'CZ',
    'republica checa': 'CZ', // Variante sin acento
    'rumania': 'RO',
    'rumanía': 'RO',
    'rusia': 'RU',
    
    // Europa Nórdica
    'dinamarca': 'DK',
    'finlandia': 'FI',
    'islandia': 'IS',
    'noruega': 'NO',
    'suecia': 'SE',
    
    // Asia Oriental
    'china': 'CN',
    'corea del sur': 'KR',
    'japón': 'JP',
    'japon': 'JP', // Variante sin acento
    'mongolia': 'MN',
    'taiwán': 'TW',
    'taiwan': 'TW', // Variante sin acento
    
    // Asia Central
    'kazajistán': 'KZ',
    'kazajistan': 'KZ', // Variante sin acento
    'kirguistán': 'KG',
    'kirguistan': 'KG', // Variante sin acento
    'tayikistán': 'TJ',
    'tayikistan': 'TJ', // Variante sin acento
    'uzbekistán': 'UZ',
    'uzbekistan': 'UZ', // Variante sin acento
    
    // Asia del Sur
    'india': 'IN',
    
    // Sudeste Asiático
    'brunéi': 'BN',
    'brunei': 'BN', // Variante sin acento
    'camboya': 'KH',
    'laos': 'LA',
    'myanmar': 'MM',
    
    // Oceanía
    'australia': 'AU',
    'islas salomón': 'SB',
    'islas salomon': 'SB', // Variante sin acento
    'nueva caledonia': 'NC',
    'nueva zelanda': 'NZ',
    'polinesia francesa': 'PF',
    'samoa': 'WS',
    'tonga': 'TO',
    'vanuatu': 'VU',
  };
  
  return mapping[normalized] || '';
};
