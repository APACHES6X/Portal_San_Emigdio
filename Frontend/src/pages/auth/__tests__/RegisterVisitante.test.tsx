/**
 * RegisterVisitante Component Tests - ELITE TEST SUITE
 * 
 * Test suite exhaustivo para el componente RegisterVisitante
 * 
 * Coverage:
 * - ✅ Rendering (inicial y por pasos)
 * - ✅ Navigation (entre pasos y back)
 * - ✅ Form validation (completa con Zod)
 * - ✅ User interactions (inputs, selects, toggles)
 * - ✅ Error handling (validación en tiempo real)
 * - ✅ Accessibility (ARIA, keyboard navigation)
 * - ✅ Loading states (isSubmitting)
 * - ✅ Integration (flujo completo)
 * - ✅ Edge cases (límites, formato incorrecto)
 * 
 * @module RegisterVisitante.test
 * @version 2.0.0
 */

import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import RegisterVisitante from '../register/RegisterVisitante';
import ReferenceDataContext from '../../../contexts/ReferenceDataContext';
import AuthContext from '../../../contexts/AuthContext';

// ============================================
// MOCKS
// ============================================

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock de console.error para verificar errores sin contaminar logs
const originalError = console.error;
beforeEach(() => {
  console.error = vi.fn();
});

afterEach(() => {
  console.error = originalError;
});

// ============================================
// HELPERS
// ============================================

/**
 * Mocks compartidos de contexto para las pruebas de RegisterVisitante
 */
const mockRef = {
  isLoading: false,
  paises: [{ nombre: 'Colombia', id: 1, codigo_iso: 'COL' }],
  departamentos: [],
  tiposDocumento: [],
  generos: [],
  tiposSangre: [],
  eps: [],
  ciudadesPorDepartamento: {},
  addEPS: vi.fn()
};

const mockAuth = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  login: vi.fn(),
  register: vi.fn(),
  forgotPassword: vi.fn(),
  resetPassword: vi.fn(),
  logout: vi.fn(),
  clearError: vi.fn()
};

/**
 * Helper para renderizar el componente con router y providers mockeados
 */
const renderRegisterVisitante = (props = {}) => {
  return render(
    <AuthContext.Provider value={mockAuth as any}>
      <ReferenceDataContext.Provider value={mockRef as any}>
        <BrowserRouter>
          <RegisterVisitante {...props} />
        </BrowserRouter>
      </ReferenceDataContext.Provider>
    </AuthContext.Provider>
  );
};

/**
 * Helper para completar el paso 1 (Información Personal)
 */
const completeStep1 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByTestId('input-primerNombre'), 'Juan');
  await user.type(screen.getByTestId('input-primerApellido'), 'Pérez');
  
  // Seleccionar género
  const generoSelect = screen.getByTestId('select-genero');
  await user.selectOptions(generoSelect, 'Masculino');
  
  await user.type(screen.getByTestId('input-eps'), 'Salud Total');
  
  // Seleccionar tipo de sangre
  const tipoSangreSelect = screen.getByTestId('select-tipoSangre');
  await user.selectOptions(tipoSangreSelect, 'O+');
};

/**
 * Helper para completar el paso 2 (Documentación)
 */
const completeStep2 = async (user: ReturnType<typeof userEvent.setup>) => {
  // Seleccionar tipo de documento
  const tipoDocumentoSelect = screen.getByTestId('select-tipoDocumento');
  await user.selectOptions(tipoDocumentoSelect, 'CC');
  
  await user.type(screen.getByTestId('input-numeroDocumento'), '1234567890');
  await user.type(screen.getByTestId('input-diaNacimiento'), '15');
  await user.type(screen.getByTestId('input-mesNacimiento'), '05');
  await user.type(screen.getByTestId('input-añoNacimiento'), '1990');
  await user.type(screen.getByTestId('input-telefono'), '3001234567');
};

/**
 * Helper para completar el paso 3 (Ubicación)
 */
const completeStep3 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByTestId('input-pais'), 'Colombia');
  await user.type(screen.getByTestId('input-ciudad'), 'Cali');
  await user.type(screen.getByTestId('input-direccion'), 'Calle 123 #45-67');
};

/**
 * Helper para completar el paso 4 (Cuenta)
 */
const completeStep4 = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByTestId('input-email'), 'juan.perez@example.com');
  await user.type(screen.getByTestId('input-password'), 'Password123!');
};

/**
 * Helper para completar todo el formulario
 */
const completeAllSteps = async (user: ReturnType<typeof userEvent.setup>) => {
  // Paso 1
  await completeStep1(user);
  await user.click(screen.getByTestId('btn-next-step'));
  
  // Esperar transición
  await waitFor(() => {
    expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument();
  });
  
  // Paso 2
  await completeStep2(user);
  await user.click(screen.getByTestId('btn-next-step'));
  
  // Esperar transición
  await waitFor(() => {
    expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument();
  });
  
  // Paso 3
  await completeStep3(user);
  await user.click(screen.getByTestId('btn-next-step'));
  
  // Esperar transición
  await waitFor(() => {
    expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument();
  });
  
  // Paso 4
  await completeStep4(user);
};

// ============================================
// TESTS
// ============================================

describe('RegisterVisitante Component', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  // ==========================================
  // RENDERING TESTS
  // ==========================================

  describe('Rendering', () => {
    it('should render the registration container', () => {
      renderRegisterVisitante();
      
      expect(screen.getByTestId('register-visitante-container')).toBeInTheDocument();
      expect(screen.getByTestId('register-form')).toBeInTheDocument();
    });

    it('should render logo with correct attributes', () => {
      renderRegisterVisitante();
      
      const logo = screen.getByAltText('Logo Parque San Emigdio');
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveClass('parkLogo');
    });

    it('should render title', () => {
      renderRegisterVisitante();
      
      expect(screen.getByTestId('register-title')).toBeInTheDocument();
      expect(screen.getByText('Registro de Visitante')).toBeInTheDocument();
    });

    it('should render progress indicator', () => {
      renderRegisterVisitante();
      
      expect(screen.getByRole('navigation', { name: /progreso de registro/i })).toBeInTheDocument();
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });

    it('should render all 4 steps in progress indicator', () => {
      renderRegisterVisitante();
      
      expect(screen.getByTestId('step-indicator-1')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-2')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-3')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-4')).toBeInTheDocument();
    });

    it('should render step 1 (Personal Info) by default', () => {
      renderRegisterVisitante();
      
      expect(screen.getByTestId('step-1-personal-info')).toBeInTheDocument();
      expect(screen.getByText('Información Personal')).toBeInTheDocument();
    });

    it('should render all fields of step 1', () => {
      renderRegisterVisitante();
      
      expect(screen.getByTestId('input-primerNombre')).toBeInTheDocument();
      expect(screen.getByTestId('input-segundoNombre')).toBeInTheDocument();
      expect(screen.getByTestId('input-primerApellido')).toBeInTheDocument();
      expect(screen.getByTestId('input-segundoApellido')).toBeInTheDocument();
      expect(screen.getByTestId('select-genero')).toBeInTheDocument();
      expect(screen.getByTestId('input-eps')).toBeInTheDocument();
      expect(screen.getByTestId('select-tipoSangre')).toBeInTheDocument();
    });

    it('should render navigation buttons on step 1', () => {
      renderRegisterVisitante();
      
      expect(screen.getByTestId('btn-back-to-types')).toBeInTheDocument();
      expect(screen.getByTestId('btn-next-step')).toBeInTheDocument();
      expect(screen.queryByTestId('btn-submit-form')).not.toBeInTheDocument();
    });
  });

  // ==========================================
  // NAVIGATION TESTS
  // ==========================================

  describe('Navigation', () => {
    it('should navigate back to user type selection from step 1', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      const backButton = screen.getByTestId('btn-back-to-types');
      await user.click(backButton);
      
      expect(mockNavigate).toHaveBeenCalledWith('/register');
    });

    it('should advance to step 2 when step 1 is valid', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Completar paso 1
      await completeStep1(user);
      
      // Avanzar
      const nextButton = screen.getByTestId('btn-next-step');
      await user.click(nextButton);
      
      // Verificar que estamos en paso 2
      await waitFor(() => {
        expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument();
        expect(screen.getByText('Documentación')).toBeInTheDocument();
      });
    });

    it('should show validation errors when advancing with incomplete step', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Intentar avanzar sin completar
      const nextButton = screen.getByTestId('btn-next-step');
      await user.click(nextButton);
      
      // Verificar errores
      await waitFor(() => {
        expect(screen.getAllByRole('alert')).toHaveLength(5); // 5 campos requeridos en paso 1
      });
    });

    it('should navigate back from step 2 to step 1', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Avanzar a paso 2
      await completeStep1(user);
      await user.click(screen.getByTestId('btn-next-step'));
      
      await waitFor(() => {
        expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument();
      });
      
      // Retroceder
      const backButton = screen.getByTestId('btn-prev-step');
      await user.click(backButton);
      
      // Verificar que estamos en paso 1
      await waitFor(() => {
        expect(screen.getByTestId('step-1-personal-info')).toBeInTheDocument();
      });
    });

    it('should navigate through all 4 steps', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Paso 1 -> 2
      await completeStep1(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
      
      // Paso 2 -> 3
      await completeStep2(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
      
      // Paso 3 -> 4
      await completeStep3(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
    });

    it('should show submit button on last step', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Navegar a paso 4
      await completeStep1(user);
      await user.click(screen.getByTestId('btn-next-step'));
      
      await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
      await completeStep2(user);
      await user.click(screen.getByTestId('btn-next-step'));
      
      await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
      await completeStep3(user);
      await user.click(screen.getByTestId('btn-next-step'));
      
      // Verificar botón submit
      await waitFor(() => {
        expect(screen.getByTestId('btn-submit-form')).toBeInTheDocument();
        expect(screen.queryByTestId('btn-next-step')).not.toBeInTheDocument();
      });
    });
  });

  // ==========================================
  // FORM VALIDATION TESTS
  // ==========================================

  describe('Form Validation', () => {
    describe('Step 1 - Personal Info', () => {
      it('should validate primerNombre is required', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        const input = screen.getByTestId('input-primerNombre');
        await user.click(input);
        await user.tab(); // Trigger blur
        
        await waitFor(() => {
          expect(screen.getByTestId('error-primerNombre')).toBeInTheDocument();
        });
      });

      it('should validate primerNombre min length', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        const input = screen.getByTestId('input-primerNombre');
        await user.type(input, 'J'); // Solo 1 carácter
        await user.tab();
        
        await waitFor(() => {
          const error = screen.getByTestId('error-primerNombre');
          expect(error).toHaveTextContent(/al menos 2 caracteres/i);
        });
      });

      it('should validate primerNombre only accepts letters', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        const input = screen.getByTestId('input-primerNombre');
        await user.type(input, 'Juan123'); // Con números
        
        // Completar otros campos
        await user.type(screen.getByTestId('input-primerApellido'), 'Pérez');
        const generoSelect = screen.getByTestId('select-genero');
        await user.selectOptions(generoSelect, 'Masculino');
        await user.type(screen.getByTestId('input-eps'), 'EPS Test');
        const tipoSangreSelect = screen.getByTestId('select-tipoSangre');
        await user.selectOptions(tipoSangreSelect, 'O+');
        
        // Intentar avanzar
        await user.click(screen.getByTestId('btn-next-step'));
        
        await waitFor(() => {
          expect(screen.getByTestId('error-primerNombre')).toHaveTextContent(/solo letras/i);
        });
      });

      it('should validate segundoNombre is optional', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        // Completar sin segundo nombre
        await user.type(screen.getByTestId('input-primerNombre'), 'Juan');
        await user.type(screen.getByTestId('input-primerApellido'), 'Pérez');
        
        // No debe haber error en segundoNombre
        expect(screen.queryByTestId('error-segundoNombre')).not.toBeInTheDocument();
      });

      it('should validate genero is required', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        // Completar otros campos pero no género
        await user.type(screen.getByTestId('input-primerNombre'), 'Juan');
        await user.type(screen.getByTestId('input-primerApellido'), 'Pérez');
        await user.type(screen.getByTestId('input-eps'), 'EPS Test');
        const tipoSangreSelect = screen.getByTestId('select-tipoSangre');
        await user.selectOptions(tipoSangreSelect, 'O+');
        
        // Intentar avanzar
        await user.click(screen.getByTestId('btn-next-step'));
        
        await waitFor(() => {
          expect(screen.getByTestId('error-genero')).toBeInTheDocument();
        });
      });
    });

    describe('Step 2 - Documentation', () => {
      it('should validate numeroDocumento format', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        // Avanzar a paso 2
        await completeStep1(user);
        await user.click(screen.getByTestId('btn-next-step'));
        
        await waitFor(() => {
          expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument();
        });
        
        // Ingresar documento con letras
        const tipoDocumentoSelect = screen.getByTestId('select-tipoDocumento');
        await user.selectOptions(tipoDocumentoSelect, 'CC');
        await user.type(screen.getByTestId('input-numeroDocumento'), 'ABC123');
        
        // Completar otros campos
        await user.type(screen.getByTestId('input-diaNacimiento'), '15');
        await user.type(screen.getByTestId('input-mesNacimiento'), '05');
        await user.type(screen.getByTestId('input-añoNacimiento'), '1990');
        await user.type(screen.getByTestId('input-telefono'), '3001234567');
        
        // Intentar avanzar
        await user.click(screen.getByTestId('btn-next-step'));
        
        await waitFor(() => {
          expect(screen.getByTestId('error-numeroDocumento')).toHaveTextContent(/solo números/i);
        });
      });

      it('should validate birth date format', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        // Avanzar a paso 2
        await completeStep1(user);
        await user.click(screen.getByTestId('btn-next-step'));
        
        await waitFor(() => {
          expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument();
        });
        
        // Ingresar fecha inválida
        const tipoDocumentoSelect = screen.getByTestId('select-tipoDocumento');
        await user.selectOptions(tipoDocumentoSelect, 'CC');
        await user.type(screen.getByTestId('input-numeroDocumento'), '1234567890');
        await user.type(screen.getByTestId('input-diaNacimiento'), '35'); // Día inválido
        await user.type(screen.getByTestId('input-mesNacimiento'), '13'); // Mes inválido
        await user.type(screen.getByTestId('input-añoNacimiento'), '2050'); // Año futuro
        await user.type(screen.getByTestId('input-telefono'), '3001234567');
        
        // Intentar avanzar
        await user.click(screen.getByTestId('btn-next-step'));
        
        await waitFor(() => {
          expect(screen.getByTestId('error-diaNacimiento')).toBeInTheDocument();
          expect(screen.getByTestId('error-mesNacimiento')).toBeInTheDocument();
          expect(screen.getByTestId('error-añoNacimiento')).toBeInTheDocument();
        });
      });

      it('should validate telefono format', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        // Avanzar a paso 2
        await completeStep1(user);
        await user.click(screen.getByTestId('btn-next-step'));
        
        await waitFor(() => {
          expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument();
        });
        
        // Ingresar teléfono muy corto
        const tipoDocumentoSelect = screen.getByTestId('select-tipoDocumento');
        await user.selectOptions(tipoDocumentoSelect, 'CC');
        await user.type(screen.getByTestId('input-numeroDocumento'), '1234567890');
        await user.type(screen.getByTestId('input-diaNacimiento'), '15');
        await user.type(screen.getByTestId('input-mesNacimiento'), '05');
        await user.type(screen.getByTestId('input-añoNacimiento'), '1990');
        await user.type(screen.getByTestId('input-telefono'), '123'); // Muy corto
        
        // Intentar avanzar
        await user.click(screen.getByTestId('btn-next-step'));
        
        await waitFor(() => {
          expect(screen.getByTestId('error-telefono')).toHaveTextContent(/7-15 caracteres/i);
        });
      });
    });

    describe('Step 3 - Location', () => {
      it('should validate direccion min length', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        // Navegar a paso 3
        await completeStep1(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
        
        await completeStep2(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
        
        // Ingresar dirección muy corta
        await user.type(screen.getByTestId('input-pais'), 'Colombia');
        await user.type(screen.getByTestId('input-ciudad'), 'Cali');
        await user.type(screen.getByTestId('input-direccion'), 'Cr1'); // Muy corta
        
        // Intentar avanzar
        await user.click(screen.getByTestId('btn-next-step'));
        
        await waitFor(() => {
          expect(screen.getByTestId('error-direccion')).toHaveTextContent(/al menos 5 caracteres/i);
        });
      });
    });

    describe('Step 4 - Account', () => {
      it('should validate email format', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        // Navegar a paso 4
        await completeStep1(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
        
        await completeStep2(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
        
        await completeStep3(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
        
        // Ingresar email inválido
        await user.type(screen.getByTestId('input-email'), 'correo-invalido');
        await user.type(screen.getByTestId('input-password'), 'Password123!');
        
        // Blur del email para trigger validación
        await user.tab();
        
        await waitFor(() => {
          expect(screen.getByTestId('error-email')).toHaveTextContent(/email inválido/i);
        });
      });

      it('should validate password requirements', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        // Navegar a paso 4
        await completeStep1(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
        
        await completeStep2(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
        
        await completeStep3(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
        
        // Ingresar contraseña débil
        await user.type(screen.getByTestId('input-email'), 'test@example.com');
        await user.type(screen.getByTestId('input-password'), 'weak'); // Sin mayúscula, número, especial
        
        // Intentar enviar
        await user.click(screen.getByTestId('btn-submit-form'));
        
        await waitFor(() => {
          const errorElement = screen.getByTestId('error-password');
          expect(errorElement).toBeInTheDocument();
          // Puede mostrar cualquiera de los errores de contraseña
          expect(errorElement.textContent).toMatch(/al menos (8 caracteres|una mayúscula|un número|un carácter especial)/i);
        });
      });

      it('should show password requirements list', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        // Navegar a paso 4
        await completeStep1(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
        
        await completeStep2(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
        
        await completeStep3(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
        
        // Verificar que se muestra la lista de requisitos
        expect(screen.getByText(/la contraseña debe contener/i)).toBeInTheDocument();
        expect(screen.getByText(/al menos 8 caracteres/i)).toBeInTheDocument();
        expect(screen.getByText(/una letra mayúscula/i)).toBeInTheDocument();
        expect(screen.getByText(/una letra minúscula/i)).toBeInTheDocument();
        expect(screen.getByText(/un número/i)).toBeInTheDocument();
        expect(screen.getByText(/un carácter especial/i)).toBeInTheDocument();
      });

      it('should mark password requirements as met when typing', async () => {
        const user = userEvent.setup();
        renderRegisterVisitante();
        
        // Navegar a paso 4
        await completeStep1(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
        
        await completeStep2(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
        
        await completeStep3(user);
        await user.click(screen.getByTestId('btn-next-step'));
        await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
        
        // Ingresar contraseña fuerte
        const passwordInput = screen.getByTestId('input-password');
        await user.type(passwordInput, 'Password123!');
        
        // Verificar que los requisitos se marquen como cumplidos
        const requirementsList = screen.getByRole('list', { hidden: false });
        const requirements = within(requirementsList).getAllByRole('listitem');
        
        requirements.forEach((req) => {
          expect(req).toHaveClass('met');
        });
      });
    });
  });

  // ==========================================
  // USER INTERACTION TESTS
  // ==========================================

  describe('User Interactions', () => {
    it('should update input values on change', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      const input = screen.getByTestId('input-primerNombre');
      await user.type(input, 'Juan');
      
      expect(input).toHaveValue('Juan');
    });

    it('should toggle password visibility', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Navegar a paso 4
      await completeStep1(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
      
      await completeStep2(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
      
      await completeStep3(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
      
      const passwordInput = screen.getByTestId('input-password');
      const toggleButton = screen.getByTestId('toggle-password-visibility');
      
      // Verificar tipo inicial
      expect(passwordInput).toHaveAttribute('type', 'password');
      
      // Click en toggle
      await user.click(toggleButton);
      
      // Verificar cambio a texto
      expect(passwordInput).toHaveAttribute('type', 'text');
      
      // Click nuevamente
      await user.click(toggleButton);
      
      // Verificar vuelta a password
      expect(passwordInput).toHaveAttribute('type', 'password');
    });

    it('should mark field as touched on blur', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      const input = screen.getByTestId('input-primerNombre');
      
      // Focus y blur sin ingresar valor
      await user.click(input);
      await user.tab();
      
      // Verificar que muestra error (porque está touched y vacío)
      await waitFor(() => {
        expect(screen.getByTestId('error-primerNombre')).toBeInTheDocument();
      });
    });

    it('should clear error when field is corrected', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      const input = screen.getByTestId('input-primerNombre');
      
      // Trigger error
      await user.click(input);
      await user.tab();
      
      await waitFor(() => {
        expect(screen.getByTestId('error-primerNombre')).toBeInTheDocument();
      });
      
      // Corregir
      await user.type(input, 'Juan');
      
      // Verificar que el error desaparece
      await waitFor(() => {
        expect(screen.queryByTestId('error-primerNombre')).not.toBeInTheDocument();
      });
    });
  });

  // ==========================================
  // ACCESSIBILITY TESTS
  // ==========================================

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      renderRegisterVisitante();
      
      expect(screen.getByRole('navigation', { name: /progreso de registro/i })).toBeInTheDocument();
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
      expect(screen.getByRole('form')).toBeInTheDocument();
    });

    it('should mark required fields with aria-required', () => {
      renderRegisterVisitante();
      
      const primerNombre = screen.getByTestId('input-primerNombre');
      expect(primerNombre).toHaveAttribute('aria-required', 'true');
    });

    it('should associate error messages with fields', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      const input = screen.getByTestId('input-primerNombre');
      
      // Trigger error
      await user.click(input);
      await user.tab();
      
      await waitFor(() => {
        expect(input).toHaveAttribute('aria-invalid', 'true');
        expect(input).toHaveAttribute('aria-describedby', 'primerNombre-error');
        expect(screen.getByTestId('error-primerNombre')).toHaveAttribute('id', 'primerNombre-error');
      });
    });

    it('should announce current step to screen readers', () => {
      renderRegisterVisitante();
      
      const announcement = screen.getByRole('status');
      expect(announcement).toHaveTextContent(/paso 1 de 4/i);
      expect(announcement).toHaveTextContent(/información personal/i);
    });

    it('should allow keyboard navigation', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Tab through fields
      await user.tab();
      expect(screen.getByTestId('input-primerNombre')).toHaveFocus();
      
      await user.tab();
      expect(screen.getByTestId('input-segundoNombre')).toHaveFocus();
    });
  });

  // ==========================================
  // LOADING STATE TESTS
  // ==========================================

  describe('Loading States', () => {
    it('should disable buttons while submitting', async () => {
      const user = userEvent.setup();
      const onSuccess = vi.fn();
      renderRegisterVisitante({ onSuccess });
      
      // Completar todo el formulario
      await completeAllSteps(user);
      
      // Submit
      const submitButton = screen.getByTestId('btn-submit-form');
      await user.click(submitButton);
      
      // Verificar que el botón se deshabilita
      expect(submitButton).toBeDisabled();
      expect(submitButton).toHaveAttribute('aria-busy', 'true');
    });

    it('should show loading text while submitting', async () => {
      const user = userEvent.setup();
      const onSuccess = vi.fn();
      renderRegisterVisitante({ onSuccess });
      
      // Completar todo el formulario
      await completeAllSteps(user);
      
      // Submit
      await user.click(screen.getByTestId('btn-submit-form'));
      
      // Verificar texto de carga
      expect(screen.getByText(/registrando/i)).toBeInTheDocument();
    });
  });

  // ==========================================
  // INTEGRATION TESTS
  // ==========================================

  describe('Integration - Full Flow', () => {
    it('should complete full registration flow successfully', async () => {
      const user = userEvent.setup();
      const onSuccess = vi.fn();
      renderRegisterVisitante({ onSuccess, redirectPath: '/dashboard' });
      
      // Completar todo el formulario
      await completeAllSteps(user);
      
      // Submit
      await user.click(screen.getByTestId('btn-submit-form'));
      
      // Esperar callback y navegación
      await waitFor(() => {
        expect(onSuccess).toHaveBeenCalled();
        expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
      }, { timeout: 3000 });
    });

    it('should call onSuccess with correct data format', async () => {
      const user = userEvent.setup();
      const onSuccess = vi.fn();
      renderRegisterVisitante({ onSuccess });
      
      // Completar todo el formulario
      await completeAllSteps(user);
      
      // Submit
      await user.click(screen.getByTestId('btn-submit-form'));
      
      // Verificar datos
      await waitFor(() => {
        expect(onSuccess).toHaveBeenCalledWith(
          expect.objectContaining({
            primerNombre: 'Juan',
            primerApellido: 'Pérez',
            genero: 'Masculino',
            eps: 'Salud Total',
            numeroDocumento: '1234567890',
            fechaNacimiento: '1990-05-15', // Formato YYYY-MM-DD
            telefono: '3001234567',
            pais: 'Colombia',
            ciudad: 'Cali',
            direccion: 'Calle 123 #45-67',
          })
        );
      }, { timeout: 3000 });
    });

    it('should preserve form data when navigating between steps', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Completar paso 1
      await user.type(screen.getByTestId('input-primerNombre'), 'Juan');
      await user.type(screen.getByTestId('input-primerApellido'), 'Pérez');
      
      // Avanzar y retroceder
      await completeStep1(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
      
      await user.click(screen.getByTestId('btn-prev-step'));
      await waitFor(() => expect(screen.getByTestId('step-1-personal-info')).toBeInTheDocument());
      
      // Verificar que los datos se preservaron
      expect(screen.getByTestId('input-primerNombre')).toHaveValue('Juan');
      expect(screen.getByTestId('input-primerApellido')).toHaveValue('Pérez');
    });
  });

  // ==========================================
  // EDGE CASES
  // ==========================================

  describe('Edge Cases', () => {
    it('should handle maxLength attribute correctly', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Navegar a paso 2
      await completeStep1(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
      
      // Intentar ingresar más caracteres del permitido
      const diaInput = screen.getByTestId('input-diaNacimiento');
      await user.type(diaInput, '123456'); // maxLength es 2
      
      // Verificar que solo se ingresaron 2
      expect(diaInput).toHaveValue('12');
    });

    it('should handle special characters in text fields', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Navegar a paso 3
      await completeStep1(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
      
      await completeStep2(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
      
      // Ingresar dirección con caracteres especiales
      await user.type(screen.getByTestId('input-direccion'), 'Calle 123 #45-67 Apto 8B');
      
      expect(screen.getByTestId('input-direccion')).toHaveValue('Calle 123 #45-67 Apto 8B');
    });

    it('should handle empty optional fields', async () => {
      const user = userEvent.setup();
      const onSuccess = vi.fn();
      renderRegisterVisitante({ onSuccess });
      
      // Completar solo campos requeridos (sin segundoNombre ni segundoApellido)
      await user.type(screen.getByTestId('input-primerNombre'), 'Juan');
      await user.type(screen.getByTestId('input-primerApellido'), 'Pérez');
      const generoSelect = screen.getByTestId('select-genero');
      await user.selectOptions(generoSelect, 'Masculino');
      await user.type(screen.getByTestId('input-eps'), 'Salud Total');
      const tipoSangreSelect = screen.getByTestId('select-tipoSangre');
      await user.selectOptions(tipoSangreSelect, 'O+');
      
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument());
      
      await completeStep2(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-3-ubicacion')).toBeInTheDocument());
      
      await completeStep3(user);
      await user.click(screen.getByTestId('btn-next-step'));
      await waitFor(() => expect(screen.getByTestId('step-4-cuenta')).toBeInTheDocument());
      
      await completeStep4(user);
      await user.click(screen.getByTestId('btn-submit-form'));
      
      // Verificar que se envía correctamente
      await waitFor(() => {
        expect(onSuccess).toHaveBeenCalled();
      }, { timeout: 3000 });
    });

    it('should handle rapid navigation clicks', async () => {
      const user = userEvent.setup();
      renderRegisterVisitante();
      
      // Completar paso 1
      await completeStep1(user);
      
      // Hacer múltiples clicks rápidos en siguiente
      const nextButton = screen.getByTestId('btn-next-step');
      await user.click(nextButton);
      await user.click(nextButton);
      await user.click(nextButton);
      
      // Debe estar solo en paso 2, no más adelante
      await waitFor(() => {
        expect(screen.getByTestId('step-2-documentacion')).toBeInTheDocument();
        expect(screen.queryByTestId('step-3-ubicacion')).not.toBeInTheDocument();
      });
    });
  });

  // ==========================================
  // PROPS TESTS
  // ==========================================

  describe('Props', () => {
    it('should use custom redirectPath', async () => {
      const user = userEvent.setup();
      const onSuccess = vi.fn();
      renderRegisterVisitante({ onSuccess, redirectPath: '/custom-path' });
      
      // Completar formulario
      await completeAllSteps(user);
      await user.click(screen.getByTestId('btn-submit-form'));
      
      // Verificar redirección personalizada
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/custom-path');
      }, { timeout: 3000 });
    });

    it('should use initialData when provided', () => {
      const initialData = {
        primerNombre: 'Carlos',
        primerApellido: 'Gómez',
      };
      
      renderRegisterVisitante({ initialData });
      
      // Verificar que los valores iniciales se cargaron
      expect(screen.getByTestId('input-primerNombre')).toHaveValue('Carlos');
      expect(screen.getByTestId('input-primerApellido')).toHaveValue('Gómez');
    });

    it('should respect maxSteps prop', () => {
      renderRegisterVisitante({ maxSteps: 4 });
      
      // Verificar que se muestran 4 pasos
      expect(screen.getByTestId('step-indicator-1')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-2')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-3')).toBeInTheDocument();
      expect(screen.getByTestId('step-indicator-4')).toBeInTheDocument();
    });
  });
});
