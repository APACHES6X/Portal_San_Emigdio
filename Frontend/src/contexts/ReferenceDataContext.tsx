import React, { createContext, useContext, ReactNode, useMemo } from 'react';
import { useReferenceData } from '../hooks/useReferenceData';

export type ReferenceDataContextValue = ReturnType<typeof useReferenceData>;

const ReferenceDataContext = createContext<ReferenceDataContextValue | null>(null);

export const ReferenceDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const value = useReferenceData();

  const memo = useMemo(() => value, [value.isLoading, value.error, value.paises?.length]);

  return (
    <ReferenceDataContext.Provider value={memo}>
      {children}
    </ReferenceDataContext.Provider>
  );
};

export const useReferenceDataContext = (): ReferenceDataContextValue => {
  const ctx = useContext(ReferenceDataContext);
  if (!ctx) throw new Error('useReferenceDataContext must be used within ReferenceDataProvider');
  return ctx;
};

export default ReferenceDataContext;
