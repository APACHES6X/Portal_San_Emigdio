/**
 * ReferenceDataContext - Gestión centralizada de datos de referencia
 * @module ReferenceDataContext
 * @version 2.0.0
 * @description Proporciona acceso global a datos de referencia (países, departamentos, ciudades, etc.)
 */

import React, { createContext, useContext, useMemo } from 'react';
import type { ReactNode } from 'react';
import { useReferenceData } from '../hooks/useReferenceData';

// ============================================
// TYPES
// ============================================

export type ReferenceDataContextValue = ReturnType<typeof useReferenceData>;

interface ReferenceDataProviderProps {
  children: ReactNode;
}

// ============================================
// CONTEXT CREATION
// ============================================

const ReferenceDataContext = createContext<ReferenceDataContextValue | null>(null);

// ============================================
// HOOKS
// ============================================

/**
 * Hook para consumir el contexto de datos de referencia
 * @throws Error si se usa fuera del ReferenceDataProvider
 */
export const useReferenceDataContext = (): ReferenceDataContextValue => {
  const ctx = useContext(ReferenceDataContext);
  if (!ctx) {
    throw new Error('useReferenceDataContext must be used within ReferenceDataProvider');
  }
  return ctx;
};

// ============================================
// PROVIDER
// ============================================

/**
 * Provider de datos de referencia
 * Memoiza el valor para evitar re-renders innecesarios
 */
export const ReferenceDataProvider: React.FC<ReferenceDataProviderProps> = ({ children }) => {
  const value = useReferenceData();

  // Memoizar basado en cambios reales de datos
  const memoizedValue = useMemo(
    () => value,
    [value.isLoading, value.error, value.paises?.length, value.departamentos?.length]
  );

  return (
    <ReferenceDataContext.Provider value={memoizedValue}>
      {children}
    </ReferenceDataContext.Provider>
  );
};

export default ReferenceDataContext;
