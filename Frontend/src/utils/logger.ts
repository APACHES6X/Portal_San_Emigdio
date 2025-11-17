/**
 * Logger Utility - Production-Safe Logging
 * 
 * Sistema de logging condicional que:
 * - Solo muestra logs en desarrollo
 * - Mantiene errores en producción para debugging
 * - Previene exposición de información sensible
 * 
 * @module logger
 * @version 1.0.0
 */

const isDevelopment = import.meta.env.DEV;

/**
 * Logger condicional para desarrollo/producción
 * 
 * @example
 * // En desarrollo: muestra el log
 * // En producción: silencioso
 * logger.log('Usuario autenticado:', user);
 * 
 * @example
 * // Siempre muestra errores (incluso en producción)
 * logger.error('Error crítico:', error);
 */
export const logger = {
  /**
   * Log informativo (solo desarrollo)
   */
  log: isDevelopment 
    ? console.log.bind(console) 
    : (..._args: any[]) => {},

  /**
   * Log de advertencia (solo desarrollo)
   */
  warn: isDevelopment 
    ? console.warn.bind(console) 
    : (..._args: any[]) => {},

  /**
   * Log de error (siempre activo para debugging)
   */
  error: console.error.bind(console),

  /**
   * Log de debug (solo desarrollo)
   */
  debug: isDevelopment 
    ? console.debug.bind(console) 
    : (..._args: any[]) => {},

  /**
   * Log de información (solo desarrollo)
   */
  info: isDevelopment 
    ? console.info.bind(console) 
    : (..._args: any[]) => {},

  /**
   * Log de tabla (solo desarrollo)
   */
  table: isDevelopment 
    ? console.table.bind(console) 
    : (..._args: any[]) => {},
};

/**
 * Helper para logging condicional basado en flags
 * 
 * @example
 * const ENABLE_PERFORMANCE_LOGS = true;
 * conditionalLog(ENABLE_PERFORMANCE_LOGS, 'Render time:', time);
 */
export const conditionalLog = (
  condition: boolean,
  ...args: any[]
): void => {
  if (isDevelopment && condition) {
    console.log(...args);
  }
};

export default logger;
