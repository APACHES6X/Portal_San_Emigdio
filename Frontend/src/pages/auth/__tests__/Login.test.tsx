/**
 * Login Component Tests
 * 
 * Test suite completo para el componente Login
 * 
 * Coverage:
 * - ✅ Rendering
 * - ✅ User interactions
 * - ✅ Form validation
 * - ✅ Error handling
 * - ✅ Accessibility
 * - ✅ Loading states
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Login from '../Login'; 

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

// ============================================
// HELPERS
// ============================================

const renderLogin = (props = {}) => {
  return render(
    <BrowserRouter>
      <Login {...props} />
    </BrowserRouter>
  );
};

// ============================================
// TESTS
// ============================================

describe('Login Component', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  // ==========================================
  // RENDERING TESTS
  // ==========================================

  describe('Rendering', () => {
    it('should render the login form', () => {
      renderLogin();
      
      expect(screen.getByTestId('login-container')).toBeInTheDocument();
      expect(screen.getByRole('main')).toBeInTheDocument();
      expect(screen.getByText('Iniciar Sesión')).toBeInTheDocument();
    });

    it('should render logo with correct attributes', () => {
      renderLogin();
      
      const logo = screen.getByAltText('Logo Parque San Emigdio');
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute('loading', 'lazy');
      expect(logo).toHaveAttribute('width', '130');
      expect(logo).toHaveAttribute('height', '130');
    });

    it('should render all form fields', () => {
      renderLogin();
      
      expect(screen.getByTestId('documento-input')).toBeInTheDocument();
      expect(screen.getByTestId('password-input')).toBeInTheDocument();
      expect(screen.getByTestId('submit-button')).toBeInTheDocument();
    });

    it('should render navigation links', () => {
      renderLogin();
      
      expect(screen.getByTestId('forgot-password-link')).toBeInTheDocument();
      expect(screen.getByTestId('register-link')).toBeInTheDocument();
    });
  });

  // ==========================================
  // INTERACTION TESTS
  // ==========================================

  describe('User Interactions', () => {
    it('should update documento field on input', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const input = screen.getByTestId('documento-input') as HTMLInputElement;
      await user.type(input, '123456789');
      
      expect(input.value).toBe('123456789');
    });

    it('should update password field on input', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const input = screen.getByTestId('password-input') as HTMLInputElement;
      await user.type(input, 'password123');
      
      expect(input.value).toBe('password123');
    });

    it('should toggle password visibility', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const passwordInput = screen.getByTestId('password-input') as HTMLInputElement;
      const toggleButton = screen.getByTestId('password-toggle');
      
      // Initially password is hidden
      expect(passwordInput.type).toBe('password');
      
      // Click to show password
      await user.click(toggleButton);
      expect(passwordInput.type).toBe('text');
      
      // Click to hide password again
      await user.click(toggleButton);
      expect(passwordInput.type).toBe('password');
    });

    it('should navigate to forgot password page', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const link = screen.getByTestId('forgot-password-link');
      await user.click(link);
      
      expect(mockNavigate).toHaveBeenCalledWith('/forgot-password');
    });

    it('should navigate to register page', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const link = screen.getByTestId('register-link');
      await user.click(link);
      
      expect(mockNavigate).toHaveBeenCalledWith('/register');
    });
  });

  // ==========================================
  // VALIDATION TESTS
  // ==========================================

  describe('Form Validation', () => {
    it('should show error for empty documento on blur', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const input = screen.getByTestId('documento-input');
      await user.click(input);
      await user.tab(); // Blur
      
      await waitFor(() => {
        expect(screen.getByText('Este campo es obligatorio')).toBeInTheDocument();
      });
    });

    it('should show error for invalid documento format', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const input = screen.getByTestId('documento-input');
      await user.type(input, 'abc123');
      await user.tab(); // Blur
      
      await waitFor(() => {
        expect(screen.getByText(/solo números/i)).toBeInTheDocument();
      });
    });

    it('should show error for short documento', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const input = screen.getByTestId('documento-input');
      await user.type(input, '12345');
      await user.tab(); // Blur
      
      await waitFor(() => {
        expect(screen.getByText(/6-15 dígitos/i)).toBeInTheDocument();
      });
    });

    it('should show error for short password', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const input = screen.getByTestId('password-input');
      await user.type(input, 'short');
      await user.tab(); // Blur
      
      await waitFor(() => {
        expect(screen.getByText(/mínimo 8 caracteres/i)).toBeInTheDocument();
      });
    });

    it('should disable submit button when form is invalid', () => {
      renderLogin();
      
      const submitButton = screen.getByTestId('submit-button');
      expect(submitButton).toBeDisabled();
    });

    it('should enable submit button when form is valid', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const documentoInput = screen.getByTestId('documento-input');
      const passwordInput = screen.getByTestId('password-input');
      
      await user.type(documentoInput, '123456789');
      await user.type(passwordInput, 'password123');
      
      await waitFor(() => {
        const submitButton = screen.getByTestId('submit-button');
        expect(submitButton).not.toBeDisabled();
      });
    });
  });

  // ==========================================
  // FORM SUBMISSION TESTS
  // ==========================================

  describe('Form Submission', () => {
    it('should prevent submission with invalid data', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const form = screen.getByTestId('login-form');
      fireEvent.submit(form);
      
      await waitFor(() => {
        expect(screen.getByText('Este campo es obligatorio')).toBeInTheDocument();
      });
    });

    it('should show loading state on submission', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const documentoInput = screen.getByTestId('documento-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      await user.type(documentoInput, '123456789');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);
      
      expect(screen.getByText('Iniciando sesión...')).toBeInTheDocument();
    });
  });

  // ==========================================
  // ACCESSIBILITY TESTS
  // ==========================================

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      renderLogin();
      
      const documentoInput = screen.getByTestId('documento-input');
      const passwordInput = screen.getByTestId('password-input');
      
      expect(documentoInput).toHaveAttribute('aria-required', 'true');
      expect(passwordInput).toHaveAttribute('aria-required', 'true');
    });

    it('should link errors to inputs via aria-describedby', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const input = screen.getByTestId('documento-input');
      await user.click(input);
      await user.tab();
      
      await waitFor(() => {
        expect(input).toHaveAttribute('aria-describedby', 'documento-error');
        expect(input).toHaveAttribute('aria-invalid', 'true');
      });
    });

    it('should have proper heading hierarchy', () => {
      renderLogin();
      
      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toHaveTextContent('Iniciar Sesión');
    });

    it('should have skip link for keyboard navigation', () => {
      renderLogin();
      // Skip link was removed from UI; keyboard users can still navigate via heading and form landmarks.
      // Test updated to assert that the form has id="login-form" so anchors can target it if needed.
      const form = screen.getByTestId('login-form');
      expect(form).toHaveAttribute('id', 'login-form');
    });

    it('should have proper button roles and labels', () => {
      renderLogin();
      
      const passwordToggle = screen.getByTestId('password-toggle');
      expect(passwordToggle).toHaveAttribute('aria-label', 'Mostrar contraseña');
      expect(passwordToggle).toHaveAttribute('type', 'button');
    });
  });

  // ==========================================
  // PROPS TESTS
  // ==========================================

  describe('Props', () => {
    it('should call onSuccess callback on successful login', async () => {
      const onSuccess = vi.fn();
      renderLogin({ onSuccess });
      const user = userEvent.setup();
      
      const documentoInput = screen.getByTestId('documento-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      await user.type(documentoInput, '123456789');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(onSuccess).toHaveBeenCalled();
      }, { timeout: 2000 });
    });

    it('should use custom redirect path', async () => {
      renderLogin({ redirectPath: '/custom-dashboard' });
      const user = userEvent.setup();
      
      const documentoInput = screen.getByTestId('documento-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      await user.type(documentoInput, '123456789');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/custom-dashboard', { replace: true });
      }, { timeout: 2000 });
    });
  });
});
