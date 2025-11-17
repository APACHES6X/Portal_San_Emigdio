/**
 * ============================================
 * REGISTER PROMOTOR TEST SUITE - ELITE VERSION 2025+
 * ============================================
 * 
 * @version 2.0.0 - Production-Ready Multi-Step Test Suite
 * @date 12 de noviembre de 2025
 * @author Excalibur AI - Full Stack Developer Elite
 * 
 * @description
 * Test suite para registro de promotores (multi-step form)
 * Estructura idéntica a RegisterVisitante pero con userType='promotor'
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, cleanup, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import RegisterPromotor from '../RegisterPromotor';
import { ReferenceDataProvider } from '../../../../contexts/ReferenceDataContext';
import AuthContext, { AuthProvider } from '../../../../contexts/AuthContext';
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
// Provide a lightweight mock AuthContext value so tests can control `register` behavior
const mockAuthValue = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  login: vi.fn(),
  register: vi.fn(async (data: any) => (authService.registerUser as any)(data)),
  forgotPassword: vi.fn(),
  resetPassword: vi.fn(),
  logout: vi.fn(),
  clearError: vi.fn()
};

const renderRegisterPromotor = (props = {}, authValue = mockAuthValue) => {
  return render(
    <MemoryRouter>
      <ReferenceDataProvider>
        <AuthContext.Provider value={authValue as any}>
          <RegisterPromotor {...props} />
        </AuthContext.Provider>
      </ReferenceDataProvider>
    </MemoryRouter>
  );
};

const completeStep1 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByTestId('input-nombres'), 'Ana María');
  await user.type(screen.getByTestId('input-apellidos'), 'Torres Méndez');
  const generoSelect = screen.getByTestId('select-genero');
  await user.selectOptions(generoSelect, 'Femenino');
  await user.type(screen.getByTestId('input-eps'), 'Sanitas');
  const tipoSangreSelect = screen.getByTestId('select-tipoSangre');
  await user.selectOptions(tipoSangreSelect, 'A+');
  // Ensure Input component debounce flushes to parent state
  await user.tab();
};

const completeStep2 = async (user: ReturnType<typeof userEvent.setup>) => {
  const tipoDocSelect = screen.getByTestId('select-tipoDocumento');
  await user.selectOptions(tipoDocSelect, 'CC');
  await user.type(screen.getByTestId('input-numeroDocumento'), '5555666677');
  // Use native hidden controls for date fields (deterministic in jsdom)
  await user.type(screen.getByTestId('native-diaNacimiento'), '25');
  await user.selectOptions(screen.getByTestId('native-mesNacimiento'), '03');
  await user.type(screen.getByTestId('native-añoNacimiento'), '1985');
  await user.type(screen.getByTestId('input-telefono'), '3135556677');
  // Flush debounced input updates
  await user.tab();
};

const completeStep3 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByTestId('input-direccion'), 'Calle 50 #20-10');
  await user.tab();
};

const completeStep4 = async (user: ReturnType<typeof userEvent.setup>) => {
  // Clear first in case initialData already populated the inputs
  await user.clear(screen.getByTestId('input-email'));
  await user.clear(screen.getByTestId('input-password'));
  await user.type(screen.getByTestId('input-email'), 'promotor@example.com');
  await user.type(screen.getByTestId('input-password'), 'PromotorPass123!');
  await user.tab();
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
  mockAuthValue.register = vi.fn().mockResolvedValueOnce({
    token: 'mock-token',
    user: { id: 1, nombres: 'Ana María', userType: 'promotor' }
  } as any);
};

const mockRegisterError = (message = 'Error') => {
  mockAuthValue.register = vi.fn().mockRejectedValueOnce(new Error(message));
};

beforeEach(() => {
  vi.clearAllMocks();
  mockNavigate.mockClear();
});

afterEach(() => {
  cleanup();
  // Clear storages to avoid cross-test state pollution
  try {
    sessionStorage.clear();
  } catch (e) {
    // ignore in non-browser env
  }
  try {
    localStorage.clear();
  } catch (e) {
    // ignore in non-browser env
  }
});

/* TEST SUITES */
describe('RegisterPromotor Component', () => {
  
  describe('Rendering', () => {
    it('should render registration form for promotor', () => {
      renderRegisterPromotor();
      expect(screen.getByText(/registro promotor/i)).toBeInTheDocument();
      expect(screen.getByTestId('step-1-personal-info')).toBeInTheDocument();
    });

    it('should render progress indicators', () => {
      renderRegisterPromotor();
      expect(screen.getByTestId('step-indicator-1')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-2')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-3')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-4')).toBeInTheDocument();
    });

    it('should render all step 1 fields', () => {
      renderRegisterPromotor();
      expect(screen.getByTestId('input-nombres')).toBeInTheDocument();
      expect(screen.getByTestId('input-apellidos')).toBeInTheDocument();
      expect(screen.getByTestId('select-genero')).toBeInTheDocument();
    });
  });

  describe('Step Navigation', () => {
    it('should navigate to step 2 after completing step 1', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      renderRegisterPromotor();
      
      await completeStep1(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
    });
  });

  describe('Form Validation', () => {
    it('should validate required fields in step 1', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      renderRegisterPromotor();
      
      await user.click(screen.getByTestId('btn-next-step'));
      
      await waitFor(() => {
        expect(screen.getByTestId('error-nombres')).toBeInTheDocument();
      });
    });

    it('should validate email in step 4', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      // Render directly at step 4 with valid initial data
      renderRegisterPromotor({
        initialData: {
          nombres: 'Ana María',
          apellidos: 'Torres Méndez',
          genero: 'Femenino',
          eps: 'Sanitas',
          tipoSangre: 'A+',
          tipoDocumento: 'CC',
          numeroDocumento: '5555666677',
          diaNacimiento: '25',
          mesNacimiento: '03',
          añoNacimiento: '1985',
          telefono: '3135556677',
          pais: 'Colombia',
          departamento: '1',
          ciudad: '1',
          direccion: 'Calle 50 #20-10',
          email: 'promotor@example.com',
          password: 'PromotorPass123!',
          
          _testInitialStep: 4
        }
      });

      const emailInput = screen.getByTestId('input-email');
      await user.clear(emailInput);
      await user.type(emailInput, 'invalid-email');
      await user.tab();

      // Trigger submit so the step validation runs. Since email is invalid,
      // register should not be called and submission blocked.
      fireEvent.submit(screen.getByTestId('register-form'));

      await waitFor(() => {
        expect(mockAuthValue.register).not.toHaveBeenCalled();
      });
    });
  });

  describe('Registration', () => {
    it('should register promotor successfully', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      mockRegisterSuccess();
      renderRegisterPromotor({
        initialData: {
          nombres: 'Ana María',
          apellidos: 'Torres Méndez',
          genero: 'Femenino',
          eps: 'Sanitas',
          tipoSangre: 'A+',
          tipoDocumento: 'CC',
          numeroDocumento: '5555666677',
          diaNacimiento: '25',
          mesNacimiento: '03',
          añoNacimiento: '1985',
          telefono: '3135556677',
          pais: 'Colombia',
          departamento: '1',
          ciudad: '1',
          direccion: 'Calle 50 #20-10',
          email: 'promotor@example.com',
          password: 'PromotorPass123!',
          
          _testInitialStep: 4
        }
      });
      
      // Component already rendered at step 4 via _testInitialStep
      await completeStep4(user);
      await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
      // Ensure debounced/uncontrolled inputs have propagated to form state
      await waitFor(() => expect(screen.getByTestId('input-email')).toHaveValue('promotor@example.com'));
      fireEvent.submit(screen.getByTestId('register-form'));
      
      await waitFor(() => {
        expect(mockAuthValue.register).toHaveBeenCalled();
        expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
      });
    });

    it('should handle registration error', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      mockRegisterError('Email ya existe');
      renderRegisterPromotor({
        initialData: {
          nombres: 'Ana María',
          apellidos: 'Torres Méndez',
          genero: 'Femenino',
          eps: 'Sanitas',
          tipoSangre: 'A+',
          tipoDocumento: 'CC',
          numeroDocumento: '5555666677',
          diaNacimiento: '25',
          mesNacimiento: '03',
          añoNacimiento: '1985',
          telefono: '3135556677',
          pais: 'Colombia',
          departamento: '1',
          ciudad: '1',
          direccion: 'Calle 50 #20-10',
          email: 'promotor@example.com',
          password: 'PromotorPass123!',
          
          _testInitialStep: 4
        }
      });
      
      // Component already rendered at step 4 via _testInitialStep
      await completeStep4(user);
      await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
      // Ensure inputs propagated before submitting
      await waitFor(() => expect(screen.getByTestId('input-email')).toHaveValue('promotor@example.com'));
      fireEvent.submit(screen.getByTestId('register-form'));
      
      await waitFor(() => {
        expect(screen.getByTestId('error-general')).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('should have keyboard navigation', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      renderRegisterPromotor();
      
      await user.tab();
      expect(screen.getByTestId('input-nombres')).toHaveFocus();
    });
  });
});
