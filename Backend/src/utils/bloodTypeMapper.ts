/**
 * 🩸 Mapeador de Tipos de Sangre
 * Convierte entre el formato de texto (A+, B-, etc.) y el ID numérico en la BD
 */

// ========================================
// 🔹 MAPEO DE TIPOS DE SANGRE
// ========================================

/**
 * Mapeo de tipo de sangre (string) a ID (number)
 * Basado en la tabla tipos_sangre de PostgreSQL
 */
export const BLOOD_TYPE_TO_ID: { [key: string]: number } = {
  'A+': 1,
  'A-': 2,
  'B-': 3,
  'B+': 4,
  'O+': 5,
  'O-': 6,
  'AB+': 7,
  'AB-': 8
};

/**
 * Mapeo inverso: ID (number) a tipo de sangre (string)
 */
export const ID_TO_BLOOD_TYPE: { [key: number]: string } = {
  1: 'A+',
  2: 'A-',
  3: 'B-',
  4: 'B+',
  5: 'O+',
  6: 'O-',
  7: 'AB+',
  8: 'AB-'
};

/**
 * Lista de todos los tipos de sangre válidos
 */
export const VALID_BLOOD_TYPES = Object.keys(BLOOD_TYPE_TO_ID);

// ========================================
// 🔹 FUNCIONES HELPER
// ========================================

/**
 * Convierte tipo de sangre de string a ID numérico
 * @param bloodType - Tipo de sangre en formato string (ej: 'O+', 'A-')
 * @returns ID numérico o null si es inválido
 */
export function bloodTypeToId(bloodType: string | number): number | null {
  // Si ya es un número, validar que esté en el rango
  if (typeof bloodType === 'number') {
    return bloodType >= 1 && bloodType <= 8 ? bloodType : null;
  }

  // Si es string, buscar en el mapeo
  if (typeof bloodType === 'string') {
    return BLOOD_TYPE_TO_ID[bloodType.toUpperCase()] || null;
  }

  return null;
}

/**
 * Convierte ID numérico a tipo de sangre string
 * @param id - ID del tipo de sangre (1-8)
 * @returns Tipo de sangre en formato string o null si es inválido
 */
export function idToBloodType(id: number): string | null {
  return ID_TO_BLOOD_TYPE[id] || null;
}

/**
 * Valida si un tipo de sangre es válido
 * @param bloodType - Tipo de sangre a validar (string o number)
 * @returns true si es válido, false si no
 */
export function isValidBloodType(bloodType: string | number): boolean {
  if (typeof bloodType === 'number') {
    return bloodType >= 1 && bloodType <= 8;
  }
  
  if (typeof bloodType === 'string') {
    return BLOOD_TYPE_TO_ID.hasOwnProperty(bloodType.toUpperCase());
  }
  
  return false;
}

/**
 * Obtiene mensaje de error con tipos válidos
 * @param invalidValue - Valor inválido recibido
 * @returns Mensaje de error formateado
 */
export function getBloodTypeErrorMessage(invalidValue: any): string {
  return `Tipo de sangre inválido: "${invalidValue}". Valores permitidos: ${VALID_BLOOD_TYPES.join(', ')} o IDs numéricos 1-8`;
}

// ========================================
// 🔹 EXPORTS
// ========================================

export default {
  BLOOD_TYPE_TO_ID,
  ID_TO_BLOOD_TYPE,
  VALID_BLOOD_TYPES,
  bloodTypeToId,
  idToBloodType,
  isValidBloodType,
  getBloodTypeErrorMessage
};
