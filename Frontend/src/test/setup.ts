import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';

expect.extend(matchers);

// Mock global reference data service so tests have deterministic reference lists
vi.mock('../services/referenceDataService', () => {
  const paises = [
    { id: 1, nombre: 'Colombia', codigo_iso: 'COL', codigo_telefono: '57', bandera_url: null, formato_telefono: null, longitud_telefono: null },
  ];

  const departamentos = [
    { id: 1, nombre: 'Antioquia', codigo: '05' },
    { id: 2, nombre: 'Cundinamarca', codigo: '11' }
  ];

  const eps = [
    { id: 1, nombre: 'Salud Total', codigo: 'ST', estado: true },
    { id: 2, nombre: 'Nueva EPS', codigo: 'NE', estado: true }
  ];

  const tiposSangre = [
    { id: 1, tipo: 'O+' },
    { id: 2, tipo: 'O-' },
    { id: 3, tipo: 'A+' }
  ];

  const generos = [
    { id: 1, nombre: 'Masculino' },
    { id: 2, nombre: 'Femenino' },
    { id: 3, nombre: 'Otro' }
  ];

  const tiposDocumento = [
    { id: 1, nombre: 'Cédula de ciudadanía', codigo: 'CC' },
    { id: 2, nombre: 'Tarjeta de identidad', codigo: 'TI' }
  ];

  return {
    referenceDataService: {
      getAll: async () => ({ paises, departamentos, eps, tiposSangre, generos, tiposDocumento, ciudadesPorDepartamento: {} }),
      getPaises: async () => paises,
      getDepartamentos: async () => departamentos,
      getCiudadesPorDepartamento: async (_: number) => [],
      getEPS: async () => eps,
      createEPS: async (nombre: string) => ({ id: 99, nombre, codigo: null, estado: true }),
      getTiposSangre: async () => tiposSangre,
      getGeneros: async () => generos,
      getTiposDocumento: async () => tiposDocumento,
      formatPhoneNumber: (_phone: string) => _phone
    }
  };
});

afterEach(() => {
  cleanup();
});

// During tests some components use CSS that sets `pointer-events: none` on
// decorative wrappers. `@testing-library/user-event` performs a pointer
// visibility check which fails in those cases. Add a minimal override so
// interactive form controls are always pointer-interactable in jsdom tests.
const __testStyle = document.createElement('style');
__testStyle.setAttribute('data-test-pointer-fix', 'true');
__testStyle.innerHTML = `
  input, textarea, select, button {
    pointer-events: auto !important;
  }
`;
document.head.appendChild(__testStyle);
