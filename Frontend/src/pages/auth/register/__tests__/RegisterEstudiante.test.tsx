/**
 * ============================================
 * REGISTER ESTUDIANTE TEST SUITE - ELITE VERSION 2025+
 * ============================================
 * 
 * @version 2.0.0 - Production-Ready Multi-Step Test Suite
 * @date 12 de noviembre de 2025
 * @author Excalibur AI - Full Stack Developer Elite
 * 
 * @description
 * Test suite para registro de estudiantes (multi-step form)
 * Estructura idéntica a RegisterVisitante pero con userType='estudiante'
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import RegisterEstudiante from '../RegisterEstudiante';
import { ReferenceDataProvider } from '../../../../contexts/ReferenceDataContext';
import { AuthProvider } from '../../../../contexts/AuthContext';
import * as authService from '../../../../services/authService';

/* TEST SETUP */
vi.mock('../../../../services/authService', () => ({
  registerUser: vi.fn()
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate
  };
});

/* UTILITIES */
const renderRegisterEstudiante = (props = {}) => {
  return render(
    <MemoryRouter>
      <ReferenceDataProvider>
        <AuthProvider>
          <RegisterEstudiante {...props} />
        </AuthProvider>
      </ReferenceDataProvider>
    </MemoryRouter>
  );
};

const completeStep1 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByTestId('input-nombres'), 'María José');
  await user.type(screen.getByTestId('input-apellidos'), 'García López');
  const generoSelect = screen.getByTestId('select-genero');
  await user.selectOptions(generoSelect, 'Femenino');
  await user.type(screen.getByTestId('input-eps'), 'Nueva EPS');
  const tipoSangreSelect = screen.getByTestId('select-tipoSangre');
  await user.selectOptions(tipoSangreSelect, 'A+');
};

const completeStep2 = async (user: ReturnType<typeof userEvent.setup>) => {
  const tipoDocSelect = screen.getByTestId('select-tipoDocumento');
  await user.selectOptions(tipoDocSelect, 'TI');
  await user.type(screen.getByTestId('input-numeroDocumento'), '1098765432');
  await user.type(screen.getByTestId('input-diaNacimiento'), '20');
  // Use native select for jsdom-friendly interactions
  const nativeMes = screen.getByTestId('native-mesNacimiento');
  await user.selectOptions(nativeMes, '08');
  await user.type(screen.getByTestId('input-añoNacimiento'), '2005');
  await user.type(screen.getByTestId('input-telefono'), '3159876543');
};

const completeStep3 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByTestId('input-direccion'), 'Carrera 5 #10-20');
};

const completeStep4 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByTestId('input-email'), 'estudiante@example.com');
  await user.type(screen.getByTestId('input-password'), 'EstudiantePass123!');
};

const completeAllSteps = async (user: ReturnType<typeof userEvent.setup>) => {
  await completeStep1(user);
  await user.click(screen.getByTestId('btn-next-step'));
  await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
  
  await completeStep2(user);
  await user.click(screen.getByTestId('btn-next-step'));
  await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
  
  await completeStep3(user);
  await user.click(screen.getByTestId('btn-next-step'));
  await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
  
  await completeStep4(user);
};

const mockRegisterSuccess = () => {
  vi.spyOn(authService, 'registerUser').mockResolvedValueOnce({
    token: 'mock-token',
    user: { id: 1, nombres: 'María José', userType: 'estudiante' }
  } as any);
};

const mockRegisterError = (message = 'Error') => {
  vi.spyOn(authService, 'registerUser').mockRejectedValueOnce(new Error(message));
};

beforeEach(() => {
  vi.clearAllMocks();
  mockNavigate.mockClear();
});

afterEach(() => {
  cleanup();
});

/* TEST SUITES */
describe('RegisterEstudiante Component', () => {
  
  describe('Rendering', () => {
    it('should render registration form for estudiante', () => {
      renderRegisterEstudiante();
      expect(screen.getByText(/registro estudiante/i)).toBeInTheDocument();
      expect(screen.getByTestId('step-1-personal-info')).toBeInTheDocument();
    });

    it('should render progress indicators', () => {
      renderRegisterEstudiante();
      expect(screen.getByTestId('step-indicator-1')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-2')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-3')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-4')).toBeInTheDocument();
    });

    it('should render all step 1 fields', () => {
      renderRegisterEstudiante();
      expect(screen.getByTestId('input-nombres')).toBeInTheDocument();
      expect(screen.getByTestId('input-apellidos')).toBeInTheDocument();
      expect(screen.getByTestId('select-genero')).toBeInTheDocument();
    });
  });

  describe('Step Navigation', () => {
    it('should navigate to step 2 after completing step 1', async () => {
      const user = userEvent.setup();
      renderRegisterEstudiante();
      
      await completeStep1(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
    });
  });

  describe('Form Validation', () => {
    it('should validate required fields in step 1', async () => {
      const user = userEvent.setup();
      renderRegisterEstudiante();
      
      await user.click(screen.getByTestId('btn-next-step'));
      
      await waitFor(() => {
        expect(screen.getByTestId('error-nombres')).toBeInTheDocument();
      });
    });

    it('should validate email in step 4', async () => {
      const user = userEvent.setup();
      renderRegisterEstudiante();
      
      await completeAllSteps(user);
      
      const emailInput = screen.getByTestId('input-email');
      await user.clear(emailInput);
      await user.type(emailInput, 'invalid-email');
      await user.tab();
      
      await waitFor(() => {
        expect(screen.getByTestId('error-email')).toBeInTheDocument();
      });
    });
  });

  describe('Registration', () => {
    it('should register estudiante successfully', async () => {
      const user = userEvent.setup();
      mockRegisterSuccess();
      renderRegisterEstudiante();
      
      await completeAllSteps(user);
      await user.click(screen.getByTestId('btn-submit-form'));
      
      await waitFor(() => {
        expect(authService.registerUser).toHaveBeenCalled();
        expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
      });
    });

    it('should handle registration error', async () => {
      const user = userEvent.setup();
      mockRegisterError('Email ya existe');
      renderRegisterEstudiante();
      
      await completeAllSteps(user);
      await user.click(screen.getByTestId('btn-submit-form'));
      
      await waitFor(() => {
        expect(screen.getByTestId('error-general')).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('should have keyboard navigation', async () => {
      const user = userEvent.setup();
      renderRegisterEstudiante();
      
      await user.tab();
      expect(screen.getByTestId('input-nombres')).toHaveFocus();
    });
  });
});
