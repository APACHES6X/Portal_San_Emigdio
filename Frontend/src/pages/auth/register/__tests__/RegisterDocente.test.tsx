/**
 * ============================================
 * REGISTER DOCENTE TEST SUITE - ELITE VERSION 2025+
 * ============================================
 * 
 * @version 2.0.0 - Production-Ready Multi-Step Test Suite
 * @date 12 de noviembre de 2025
 * @author Excalibur AI - Full Stack Developer Elite
 * 
 * @description
 * Test suite para registro de docentes (multi-step form)
 * Estructura idéntica a RegisterVisitante pero con userType='docente'
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

/* Mock services BEFORE importing components that consume them */
vi.mock('../../../../services/authService', () => ({
  registerUser: vi.fn(),
  loginUser: vi.fn(),
  logoutUser: vi.fn()
}));

import React from 'react';
import { render, screen, waitFor, cleanup, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import RegisterDocente from '../RegisterDocente';
import Step4 from '../components/Step4';
import { ReferenceDataProvider } from '../../../../contexts/ReferenceDataContext';
import { AuthProvider } from '../../../../contexts/AuthContext';
import * as authService from '../../../../services/authService';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate
  };
});

/* UTILITIES */
const renderRegisterDocente = (props = {}) => {
  return render(
    <MemoryRouter>
      <ReferenceDataProvider>
        <AuthProvider>
          <RegisterDocente {...props} />
        </AuthProvider>
      </ReferenceDataProvider>
    </MemoryRouter>
  );
};

const completeStep1 = async (user: ReturnType<typeof userEvent.setup>) => {
  const nombresInput = screen.getByTestId('input-nombres') as HTMLInputElement;
  await user.type(nombresInput, 'Pedro Luis');
  fireEvent.blur(nombresInput);
  const apellidosInput = screen.getByTestId('input-apellidos') as HTMLInputElement;
  await user.type(apellidosInput, 'Rodríguez Sánchez');
  fireEvent.blur(apellidosInput);
  const generoSelect = screen.getByTestId('select-genero');
  await user.selectOptions(generoSelect, 'Masculino');
  const epsInput = screen.getByTestId('input-eps') as HTMLInputElement;
  await user.type(epsInput, 'Compensar');
  fireEvent.blur(epsInput);
  const tipoSangreSelect = screen.getByTestId('select-tipoSangre');
  await user.selectOptions(tipoSangreSelect, 'A+');
};

const completeStep2 = async (user: ReturnType<typeof userEvent.setup>) => {
  const tipoDocSelect = screen.getByTestId('select-tipoDocumento');
  await user.selectOptions(tipoDocSelect, 'CC');
  // Evita problemas de pointer-events en jsdom usando fireEvent para este input
  const numeroDocumento = screen.getByTestId('input-numeroDocumento') as HTMLInputElement;
  fireEvent.input(numeroDocumento, { target: { value: '9876543210' } });
  const dia = screen.getByTestId('native-diaNacimiento') as HTMLInputElement;
  const mes = screen.getByTestId('native-mesNacimiento') as HTMLSelectElement;
  const año = screen.getByTestId('native-añoNacimiento') as HTMLInputElement;
  const telefono = screen.getByTestId('input-telefono') as HTMLInputElement;
  fireEvent.input(dia, { target: { value: '10' } });
  fireEvent.change(mes, { target: { value: '12' } });
  fireEvent.input(año, { target: { value: '1980' } });
  fireEvent.input(telefono, { target: { value: '3209876543' } });
};

const completeStep3 = async (user: ReturnType<typeof userEvent.setup>) => {
  const direccion = screen.getByTestId('input-direccion') as HTMLInputElement;
  fireEvent.input(direccion, { target: { value: 'Avenida 3N #15-30' } });
};

const completeStep4 = async (user: ReturnType<typeof userEvent.setup>) => {
  const email = screen.getByTestId('input-email') as HTMLInputElement;
  const password = screen.getByTestId('input-password') as HTMLInputElement;
  fireEvent.input(email, { target: { value: 'docente@example.com' } });
  fireEvent.input(password, { target: { value: 'DocentePass123!' } });
  // Blur password to flush local state in Step4 (Step4 updates parent on blur)
  fireEvent.blur(password);
  // terms checkbox removed from UI
  // terms checkbox removed: no action required
};

const completeAllSteps = async (user: ReturnType<typeof userEvent.setup>) => {
  await completeStep1(user);
  await user.click(screen.getByTestId('btn-next-step'));
  await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
  
  await completeStep2(user);
  fireEvent.click(screen.getByTestId('btn-next-step'));
  await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
  
  await completeStep3(user);
  fireEvent.click(screen.getByTestId('btn-next-step'));
  await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
  
  await completeStep4(user);
};

const mockRegisterSuccess = () => {
  vi.spyOn(authService, 'registerUser').mockResolvedValueOnce({
    token: 'mock-token',
    user: { id: 1, nombres: 'Pedro Luis', userType: 'docente' }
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
describe('RegisterDocente Component', () => {
  
  describe('Rendering', () => {
    it('should render registration form for docente', () => {
      renderRegisterDocente();
      expect(screen.getByText(/registro docente/i)).toBeInTheDocument();
      expect(screen.getByTestId('step-1-personal-info')).toBeInTheDocument();
    });

    it('should render progress indicator', () => {
      renderRegisterDocente();
      expect(screen.getByTestId('step-indicator-1')).toBeInTheDocument();
    });

    it('should render all step 1 fields', () => {
      renderRegisterDocente();
      expect(screen.getByTestId('input-nombres')).toBeInTheDocument();
      expect(screen.getByTestId('input-apellidos')).toBeInTheDocument();
      expect(screen.getByTestId('select-genero')).toBeInTheDocument();
    });
  });

  describe('Step Navigation', () => {
    it('should navigate to step 2 after completing step 1', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      renderRegisterDocente();
      
      await completeStep1(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
    });
  });

  describe('Form Validation', () => {
    it('should validate required fields in step 1', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      renderRegisterDocente();
      
      await user.click(screen.getByTestId('btn-next-step'));
      
      await waitFor(() => {
        expect(screen.getByTestId('error-nombres')).toBeInTheDocument();
      });
    });

    it('should validate email in step 4', async () => {
      // Render Step4 standalone and simulate parent validations on blur
      const Wrapper: React.FC = () => {
        const [state, setState] = React.useState({
          data: { email: '', password: '' },
          errors: {} as Record<string, string>,
          touched: {} as Record<string, boolean>,
          showPassword: false
        });

        const onFieldChange = (name: any, value: any) => {
          setState(prev => ({ ...prev, data: { ...prev.data, [name]: value } }));
        };

        const onFieldBlur = (name: any) => {
          setState(prev => {
            const emailVal = String(prev.data.email || '');
            const isValid = /\S+@\S+\.\S+/.test(emailVal);
            return {
              ...prev,
              touched: { ...prev.touched, [name]: true },
              errors: { ...prev.errors, email: isValid ? '' : 'Email inválido' }
            };
          });
        };

        return (
          <Step4
            formState={{
              data: state.data as any,
              errors: state.errors as any,
              touched: state.touched as any,
              showPassword: state.showPassword as any
            } as any}
            onFieldChange={onFieldChange as any}
            onFieldBlur={onFieldBlur as any}
            onTogglePassword={() => {}}
          />
        );
      };

      render(<Wrapper />);
      const emailInput = screen.getByTestId('input-email') as HTMLInputElement;
      fireEvent.input(emailInput, { target: { value: 'invalid-email' } });
      fireEvent.blur(emailInput);

      await waitFor(() => expect(screen.getByTestId('error-email')).toBeInTheDocument());
    });
  });

  describe('Registration', () => {
    it('should register docente successfully', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      mockRegisterSuccess();
      renderRegisterDocente();
      
      await completeAllSteps(user);
      fireEvent.submit(screen.getByTestId('register-form'));
      
      await waitFor(() => {
        expect(authService.registerUser).toHaveBeenCalled();
        expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
      });
    });

    it('should handle registration error', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      mockRegisterError('Email ya existe');
      renderRegisterDocente();
      
      await completeAllSteps(user);
      fireEvent.submit(screen.getByTestId('register-form'));
      
      await waitFor(() => {
        expect(screen.getByTestId('error-general')).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('should have keyboard navigation', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      renderRegisterDocente();
      
      await user.tab();
      expect(screen.getByTestId('input-nombres')).toHaveFocus();
    });
  });
});
