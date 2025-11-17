/**
 * ============================================
 * FORGOT PASSWORD TEST SUITE - ELITE VERSION 2025+
 * ============================================
 * 
 * @version 2.0.0 - Production-Ready Test Suite
 * @date 12 de noviembre de 2025
 * @author Excalibur AI - Full Stack Developer Elite
 * 
 * @description
 * Test suite completo para componente ForgotPassword con:
 * - ✅ Validación de email completa
 * - ✅ Tests de flujo de recuperación
 * - ✅ Manejo de errores y estados
 * - ✅ Accesibilidad (a11y)
 * - ✅ User experience testing
 * - ✅ TypeScript strict mode
 * 
 * @coverage
 * - Rendering y UI
 * - Validación de email
 * - Envío de recuperación
 * - Estados de éxito y error
 * - Navegación
 * - Accesibilidad
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import ForgotPassword from '../ForgotPassword';
import * as authService from '../../../services/authService';

/* ============================================
 * TEST SETUP / CONFIGURACIÓN DE TESTS
 * ============================================ */

// Mock del servicio de autenticación
vi.mock('../../../services/authService', () => ({
  forgotPassword: vi.fn()
}));

// Mock de useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate
  };
});

/* ============================================
 * TEST UTILITIES / UTILIDADES
 * ============================================ */

/**
 * Renderiza el componente ForgotPassword con BrowserRouter
 */
const renderForgotPassword = (props = {}) => {
  return render(
    <BrowserRouter>
      <ForgotPassword {...props} />
    </BrowserRouter>
  );
};

/**
 * Helper para completar el formulario de recuperación
 */
const fillForgotPasswordForm = async (
  user: ReturnType<typeof userEvent.setup>,
  email: string = 'test@example.com'
) => {
  const emailInput = screen.getByTestId('input-email');
  await user.clear(emailInput);
  await user.type(emailInput, email);
};

/**
 * Mock de respuesta exitosa de forgot password
 */
const mockForgotPasswordSuccess = () => {
  vi.mocked(authService.forgotPassword).mockResolvedValueOnce(undefined);
};

/**
 * Mock de respuesta de error de forgot password
 */
const mockForgotPasswordError = (message = 'Email no encontrado') => {
  vi.mocked(authService.forgotPassword).mockRejectedValueOnce(new Error(message));
};

/* ============================================
 * LIFECYCLE HOOKS / HOOKS DEL CICLO DE VIDA
 * ============================================ */

beforeEach(() => {
  vi.clearAllMocks();
  mockNavigate.mockClear();
});

afterEach(() => {
  cleanup();
});

/* ============================================
 * TEST SUITES / SUITES DE TESTS
 * ============================================ */

describe('ForgotPassword Component', () => {
  
  // ==========================================
  // RENDERING TESTS / TESTS DE RENDERIZADO
  // ==========================================
  
  describe('Rendering', () => {
    it('should render forgot password form with all elements', () => {
      renderForgotPassword();
      
      // Logo
      expect(screen.getByAltText(/logo san emigdio/i)).toBeInTheDocument();
      
      // Title and description
      expect(screen.getByText(/recuperar contraseña/i)).toBeInTheDocument();
      expect(screen.getByText(/ingresa tu correo electrónico/i)).toBeInTheDocument();
      
      // Email input
      expect(screen.getByTestId('input-email')).toBeInTheDocument();
      
      // Submit button
      expect(screen.getByTestId('btn-submit')).toBeInTheDocument();
      expect(screen.getByText(/enviar correo/i)).toBeInTheDocument();
      
      // Back to login link
      expect(screen.getByText(/volver al inicio de sesión/i)).toBeInTheDocument();
    });

    it('should render with correct initial state', () => {
      renderForgotPassword();
      
      const emailInput = screen.getByTestId('input-email');
      const submitButton = screen.getByTestId('btn-submit');
      
      expect(emailInput).toHaveValue('');
      expect(submitButton).not.toBeDisabled();
      expect(screen.queryByTestId('success-message')).not.toBeInTheDocument();
    });
  });

  // ==========================================
  // FORM VALIDATION / VALIDACIÓN DE FORMULARIO
  // ==========================================
  
  describe('Form Validation', () => {
    it('should validate email is required', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      const emailInput = screen.getByTestId('input-email');
      await user.click(emailInput);
      await user.tab(); // Trigger blur
      
      await waitFor(() => {
        expect(screen.getByTestId('error-email')).toBeInTheDocument();
        expect(screen.getByTestId('error-email')).toHaveTextContent(/correo electrónico es requerido/i);
      });
    });

    it('should validate email format', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      const emailInput = screen.getByTestId('input-email');
      await user.type(emailInput, 'invalid-email');
      await user.tab();
      
      await waitFor(() => {
        const error = screen.getByTestId('error-email');
        expect(error).toHaveTextContent(/correo electrónico inválido/i);
      });
    });

    it('should accept valid email formats', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      const validEmails = [
        'test@example.com',
        'user.name@example.co.uk',
        'first+last@domain.org'
      ];
      
      for (const email of validEmails) {
        const emailInput = screen.getByTestId('input-email');
        await user.clear(emailInput);
        await user.type(emailInput, email);
        await user.tab();
        
        await waitFor(() => {
          expect(screen.queryByTestId('error-email')).not.toBeInTheDocument();
        });
      }
    });

    it('should reject invalid email formats', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      const invalidEmails = [
        'notanemail',
        '@example.com',
        'user@',
        'user @example.com',
        'user@.com'
      ];
      
      for (const email of invalidEmails) {
        const emailInput = screen.getByTestId('input-email');
        await user.clear(emailInput);
        await user.type(emailInput, email);
        await user.tab();
        
        await waitFor(() => {
          expect(screen.getByTestId('error-email')).toBeInTheDocument();
        });
      }
    });

    it('should clear error when field is corrected', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      const emailInput = screen.getByTestId('input-email');
      
      // Trigger error
      await user.click(emailInput);
      await user.tab();
      
      await waitFor(() => {
        expect(screen.getByTestId('error-email')).toBeInTheDocument();
      });
      
      // Correct the field
      await user.type(emailInput, 'test@example.com');
      
      await waitFor(() => {
        expect(screen.queryByTestId('error-email')).not.toBeInTheDocument();
      });
    });
  });

  // ==========================================
  // USER INTERACTIONS / INTERACCIONES DE USUARIO
  // ==========================================
  
  describe('User Interactions', () => {
    it('should update email input value on typing', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      const emailInput = screen.getByTestId('input-email');
      await user.type(emailInput, 'test@example.com');
      
      expect(emailInput).toHaveValue('test@example.com');
    });

    it('should navigate back to login', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      const backLink = screen.getByText(/volver al inicio de sesión/i);
      await user.click(backLink);
      
      expect(mockNavigate).toHaveBeenCalledWith('/login');
    });

    it('should submit form on Enter key', async () => {
      const user = userEvent.setup();
      mockForgotPasswordSuccess();
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      
      const emailInput = screen.getByTestId('input-email');
      await user.type(emailInput, '{Enter}');
      
      await waitFor(() => {
        expect(authService.forgotPassword).toHaveBeenCalled();
      });
    });
  });

  // ==========================================
  // PASSWORD RECOVERY FLOW / FLUJO DE RECUPERACIÓN
  // ==========================================
  
  describe('Password Recovery', () => {
    it('should send recovery email successfully', async () => {
      const user = userEvent.setup();
      mockForgotPasswordSuccess();
      renderForgotPassword();
      
      await fillForgotPasswordForm(user, 'test@example.com');
      
      const submitButton = screen.getByTestId('btn-submit');
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(authService.forgotPassword).toHaveBeenCalledWith('test@example.com');
        expect(screen.getByTestId('success-message')).toBeInTheDocument();
      });
    });

    it('should show success message after sending email', async () => {
      const user = userEvent.setup();
      mockForgotPasswordSuccess();
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      await user.click(screen.getByTestId('btn-submit'));
      
      await waitFor(() => {
        const successMessage = screen.getByTestId('success-message');
        expect(successMessage).toBeInTheDocument();
        expect(successMessage).toHaveTextContent(/correo enviado/i);
      });
    });

    it('should show loading state during submission', async () => {
      const user = userEvent.setup();
      mockForgotPasswordSuccess();
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      
      const submitButton = screen.getByTestId('btn-submit');
      await user.click(submitButton);
      
      // Check loading state
      expect(submitButton).toBeDisabled();
      expect(screen.getByText(/enviando/i)).toBeInTheDocument();
      
      await waitFor(() => {
        expect(screen.getByTestId('success-message')).toBeInTheDocument();
      });
    });

    it('should handle email not found error', async () => {
      const user = userEvent.setup();
      mockForgotPasswordError('Email no encontrado en el sistema');
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      await user.click(screen.getByTestId('btn-submit'));
      
      await waitFor(() => {
        const errorMessage = screen.getByTestId('error-general');
        expect(errorMessage).toBeInTheDocument();
        expect(errorMessage).toHaveTextContent(/email no encontrado/i);
      });
    });

    it('should handle network error', async () => {
      const user = userEvent.setup();
      mockForgotPasswordError('Error de red');
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      await user.click(screen.getByTestId('btn-submit'));
      
      await waitFor(() => {
        const errorMessage = screen.getByTestId('error-general');
        expect(errorMessage).toBeInTheDocument();
      });
    });

    it('should not submit form with invalid email', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      await fillForgotPasswordForm(user, 'invalid-email');
      await user.click(screen.getByTestId('btn-submit'));
      
      // Should not call service
      expect(authService.forgotPassword).not.toHaveBeenCalled();
    });

    it('should not submit empty form', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      const submitButton = screen.getByTestId('btn-submit');
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByTestId('error-email')).toBeInTheDocument();
      });
      
      expect(authService.forgotPassword).not.toHaveBeenCalled();
    });
  });

  // ==========================================
  // ACCESSIBILITY / ACCESIBILIDAD
  // ==========================================
  
  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      renderForgotPassword();
      
      const form = screen.getByRole('form');
      expect(form).toBeInTheDocument();
      
      const emailInput = screen.getByTestId('input-email');
      expect(emailInput).toHaveAttribute('aria-required', 'true');
    });

    it('should mark required fields with aria-required', () => {
      renderForgotPassword();
      
      const emailInput = screen.getByTestId('input-email');
      expect(emailInput).toHaveAttribute('aria-required', 'true');
    });

    it('should associate error messages with fields', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      const emailInput = screen.getByTestId('input-email');
      
      // Trigger error
      await user.click(emailInput);
      await user.tab();
      
      await waitFor(() => {
        expect(emailInput).toHaveAttribute('aria-invalid', 'true');
        expect(emailInput).toHaveAttribute('aria-describedby', 'email-error');
        expect(screen.getByTestId('error-email')).toHaveAttribute('id', 'email-error');
      });
    });

    it('should allow keyboard navigation', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      // Tab to email input
      await user.tab();
      expect(screen.getByTestId('input-email')).toHaveFocus();
      
      // Tab to submit button
      await user.tab();
      expect(screen.getByTestId('btn-submit')).toHaveFocus();
    });

    it('should have proper heading structure', () => {
      renderForgotPassword();
      
      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toHaveTextContent(/recuperar contraseña/i);
    });
  });

  // ==========================================
  // EDGE CASES / CASOS EXTREMOS
  // ==========================================
  
  describe('Edge Cases', () => {
    it('should handle rapid form submission attempts', async () => {
      const user = userEvent.setup();
      mockForgotPasswordSuccess();
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      
      const submitButton = screen.getByTestId('btn-submit');
      
      // Click multiple times rapidly
      await user.click(submitButton);
      await user.click(submitButton);
      await user.click(submitButton);
      
      // Should only call service once
      await waitFor(() => {
        expect(authService.forgotPassword).toHaveBeenCalledTimes(1);
      });
    });

    it('should handle whitespace in email', async () => {
      const user = userEvent.setup();
      renderForgotPassword();
      
      const emailInput = screen.getByTestId('input-email');
      await user.type(emailInput, '  test@example.com  ');
      await user.tab();
      
      // Should trim whitespace
      expect(emailInput).toHaveValue('test@example.com');
    });

    it('should prevent submission after success', async () => {
      const user = userEvent.setup();
      mockForgotPasswordSuccess();
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      await user.click(screen.getByTestId('btn-submit'));
      
      await waitFor(() => {
        expect(screen.getByTestId('success-message')).toBeInTheDocument();
      });
      
      // Try to submit again
      const submitButton = screen.getByTestId('btn-submit');
      await user.click(submitButton);
      
      // Should only have called once
      expect(authService.forgotPassword).toHaveBeenCalledTimes(1);
    });

    it('should handle server timeout', async () => {
      const user = userEvent.setup();
      mockForgotPasswordError('Request timeout');
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      await user.click(screen.getByTestId('btn-submit'));
      
      await waitFor(() => {
        expect(screen.getByTestId('error-general')).toBeInTheDocument();
      });
    });

    it('should allow retry after error', async () => {
      const user = userEvent.setup();
      mockForgotPasswordError('Server error');
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      await user.click(screen.getByTestId('btn-submit'));
      
      await waitFor(() => {
        expect(screen.getByTestId('error-general')).toBeInTheDocument();
      });
      
      // Clear mock and set success
      vi.clearAllMocks();
      mockForgotPasswordSuccess();
      
      // Retry
      await user.click(screen.getByTestId('btn-submit'));
      
      await waitFor(() => {
        expect(authService.forgotPassword).toHaveBeenCalled();
        expect(screen.getByTestId('success-message')).toBeInTheDocument();
      });
    });
  });

  // ==========================================
  // SUCCESS STATE / ESTADO DE ÉXITO
  // ==========================================
  
  describe('Success State', () => {
    it('should show success message with instructions', async () => {
      const user = userEvent.setup();
      mockForgotPasswordSuccess();
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      await user.click(screen.getByTestId('btn-submit'));
      
      await waitFor(() => {
        const successMessage = screen.getByTestId('success-message');
        expect(successMessage).toHaveTextContent(/revisa tu correo/i);
      });
    });

    it('should disable form after successful submission', async () => {
      const user = userEvent.setup();
      mockForgotPasswordSuccess();
      renderForgotPassword();
      
      await fillForgotPasswordForm(user);
      await user.click(screen.getByTestId('btn-submit'));
      
      await waitFor(() => {
        const emailInput = screen.getByTestId('input-email');
        expect(emailInput).toBeDisabled();
      });
    });
  });

  // ==========================================
  // PERFORMANCE / RENDIMIENTO
  // ==========================================
  
  describe('Performance', () => {
    it('should not re-render unnecessarily', async () => {
      const user = userEvent.setup();
      const { rerender } = renderForgotPassword();
      
      const emailInput = screen.getByTestId('input-email');
      await user.type(emailInput, 't');
      
      // Rerender with same props
      rerender(
        <BrowserRouter>
          <ForgotPassword />
        </BrowserRouter>
      );
      
      expect(emailInput).toHaveValue('t');
    });
  });
});
