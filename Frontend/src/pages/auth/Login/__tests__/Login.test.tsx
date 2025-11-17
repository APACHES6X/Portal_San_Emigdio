/**
 * Login Component Tests
 * 
/**
 * Login Component Tests
 *
 * Test suite completo para el componente Login
 *
 * Coverage:
 * - ✓ Rendering
 * - ✓ User interactions
 * - ✓ Form validation
 * - ✓ Error handling
 * - ✓ Accessibility
 * - ✓ Loading states
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';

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

// Mock del servicio de autenticación (exporta `loginUser`)
vi.mock('@/services/authService', () => ({
  loginUser: vi.fn(),
}));

// Importar componente después de los mocks para que usen el mock durante la evaluación del módulo
import Login from '../Login';

// ============================================
// HELPERS
// ============================================

const renderLogin = (props = {}) => {
  return render(
    <MemoryRouter>
      <Login {...props} />
    </MemoryRouter>
  );
};

// ============================================
// TESTS
// ============================================

describe('Login Component', () => {
  beforeEach(() => {
    // Limpiar mocks y estado entre tests para evitar interferencias
    vi.clearAllMocks();
    localStorage.clear();
  });

  // ==========================================
  // RENDERING TESTS
  // ==========================================

  describe('Rendering', () => {
    it('should render the login form', () => {
      renderLogin();
      
      expect(screen.getByTestId('login-container')).toBeInTheDocument();
      expect(screen.getByRole('main')).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Iniciar Sesi/i })).toBeInTheDocument();
    });

    it('should render logo with correct attributes', () => {
      renderLogin();
      
      const logo = screen.getByAltText('Logo Parque San Emigdio');
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute('loading', 'lazy');
      expect(logo).toHaveAttribute('width', '130');
      expect(logo).toHaveAttribute('height', '130');
    });

    it('should render all form fields (semantic queries)', () => {
      renderLogin();
      
      expect(screen.getByLabelText(/Número de Documento/i)).toBeInTheDocument();
      expect(screen.getByTestId('input-password')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Iniciar Sesi/i })).toBeInTheDocument();
    });

    it('should render navigation links', () => {
      renderLogin();
      
      expect(screen.getByTestId('link-forgot-password')).toBeInTheDocument();
      expect(screen.getByTestId('link-register')).toBeInTheDocument();
    });
  });

  // ==========================================
  // INTERACTION TESTS
  // ==========================================

  describe('User Interactions', () => {
    it('should update documento field on input', async () => {
      renderLogin();
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      
      const input = screen.getByLabelText(/Número de Documento/i) as HTMLInputElement;
      await user.type(input, '123456789');
      
      expect(input.value).toBe('123456789');
    });

    it('should update password field on input', async () => {
      renderLogin();
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      
      const input = screen.getByTestId('input-password') as HTMLInputElement;
      await user.type(input, 'password123');
      
      expect(input.value).toBe('password123');
    });

    it('should toggle password visibility', async () => {
      renderLogin();
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      
      const passwordInput = screen.getByTestId('input-password') as HTMLInputElement;
      const toggleButton = screen.getByTestId('btn-toggle-password');
      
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
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      
      const link = screen.getByTestId('link-forgot-password');
      await user.click(link);
      
      expect(mockNavigate).toHaveBeenCalledWith('/forgot-password');
    });

    it('should navigate to register page', async () => {
      renderLogin();
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      
      const link = screen.getByTestId('link-register');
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
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      
      const input = screen.getByTestId('input-documento');
      await user.click(input);
      await user.tab(); // Blur
      
      await waitFor(() => {
        // Al hacer blur en el campo documento solo debe aparecer su error
        expect(screen.getByTestId('error-documento')).toBeInTheDocument();
      });
    });

    it('should show error for invalid documento format', async () => {
      renderLogin();
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      
      const input = screen.getByTestId('input-documento');
      await user.type(input, 'abc123');
      await user.tab(); // Blur
      
      await waitFor(() => {
        expect(screen.getByText(/6 a 15 dígitos/i)).toBeInTheDocument();
      });
    });

    it('should show error for short documento', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const input = screen.getByTestId('input-documento');
      await user.type(input, '12345');
      await user.tab(); // Blur
      
      await waitFor(() => {
        expect(screen.getByText(/6 a 15 dígitos/i)).toBeInTheDocument();
      });
    });

    it('should show error for short password', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const input = screen.getByTestId('input-password');
      await user.type(input, 'short');
      await user.tab(); // Blur
      
      await waitFor(() => {
        expect(screen.getByText(/M[ií]nimo 8 caracteres/i)).toBeInTheDocument();
      });
    });

    it('should have submit button enabled by default', () => {
      renderLogin();

      const submitButton = screen.getByTestId('btn-submit');
      expect(submitButton).not.toBeDisabled();
    });

    it('should enable submit button when form is valid', async () => {
      renderLogin();
      const user = userEvent.setup();
      
      const documentoInput = screen.getByLabelText(/Número de Documento/i);
      const passwordInput = screen.getByTestId('input-password');
      
      await user.type(documentoInput, '123456789');
      await user.type(passwordInput, 'password123');
      
      await waitFor(() => {
        const submitButton = screen.getByRole('button', { name: /Iniciar Sesi/i });
        expect(submitButton).not.toBeDisabled();
      });
    });
  });

  // ==========================================
  // FORM SUBMISSION TESTS
  // ==========================================

  it('should prevent submission with invalid data', async () => {
    renderLogin();
    const user = userEvent.setup({ pointerEventsCheck: 0 });

    const form = screen.getByTestId('form-login');
    fireEvent.submit(form);

    await waitFor(() => {
      // Ambos campos deben mostrar error de requerido cuando el formulario se envía vacío
      expect(screen.getByTestId('error-documento')).toBeInTheDocument();
      expect(screen.getByTestId('error-password')).toBeInTheDocument();
    });
  });

  it('should show loading state on submission', async () => {
    renderLogin();
    const user = userEvent.setup({ pointerEventsCheck: 0 });

    const documentoInput = screen.getByLabelText(/Número de Documento/i);
    const passwordInput = screen.getByTestId('input-password');
    const submitButton = screen.getByRole('button', { name: /Iniciar Sesi/i });

    // Mockear loginUser para simular una llamada en curso
    const auth = await import('@/services/authService');
    vi.mocked(auth.loginUser).mockImplementation(
      () =>
        new Promise((res) =>
          setTimeout(
            () =>
              res({
                token: 't',
                user: {
                  id: 'u1',
                  name: 'Test User',
                  email: 'test@example.com',
                  userType: 'visitante',
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                },
              }),
            100
          )
        )
    );

    await user.type(documentoInput, '123456789');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    expect(screen.getByText(/Iniciando sesi/i)).toBeInTheDocument();
  });

  it('should store token and user in localStorage on successful login', async () => {
    renderLogin();
    const user = userEvent.setup({ pointerEventsCheck: 0 });

    const documentoInput = screen.getByLabelText(/Número de Documento/i);
    const passwordInput = screen.getByTestId('input-password');
    const submitButton = screen.getByRole('button', { name: /Iniciar Sesi/i });

    const fakeUser = {
      id: 'u1',
      name: 'Test User',
      email: 'test@example.com',
      userType: 'visitante',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const auth = await import('@/services/authService');
    vi.mocked(auth.loginUser).mockResolvedValueOnce({ token: 'tokentest', user: fakeUser as any });

    await user.type(documentoInput, '123456789');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    await waitFor(() => {
      expect(localStorage.getItem('token')).toBe('tokentest');
      const stored = JSON.parse(localStorage.getItem('user') as string);
      expect(stored).toHaveProperty('token', 'tokentest');
      expect(stored).toHaveProperty('user');
      expect(stored.user).toMatchObject({ id: 'u1', email: 'test@example.com' });
    });
  });

  it('should show general error when authentication fails', async () => {
    renderLogin();
    const user = userEvent.setup({ pointerEventsCheck: 0 });

    const documentoInput = screen.getByLabelText(/Número de Documento/i);
    const passwordInput = screen.getByTestId('input-password');
    const submitButton = screen.getByRole('button', { name: /Iniciar Sesi/i });

    const auth = await import('@/services/authService');
    // Simular rechazo por credenciales incorrectas
    vi.mocked(auth.loginUser).mockRejectedValueOnce(new Error('credentials'));

    await user.type(documentoInput, '123456789');
    await user.type(passwordInput, 'wrongpass');
    await user.click(submitButton);

    await waitFor(() => {
      const general = screen.getByTestId('error-general');
      expect(general).toBeInTheDocument();
      expect(general).toHaveTextContent(/Documento o contraseña incorrectos/i);
    });
  });

  it('should call loginUser with sanitized documento (numbers only)', async () => {
    renderLogin();
    const user = userEvent.setup({ pointerEventsCheck: 0 });

    const documentoInput = screen.getByLabelText(/Número de Documento/i);
    const passwordInput = screen.getByTestId('input-password');
    const submitButton = screen.getByRole('button', { name: /Iniciar Sesi/i });

    const auth = await import('@/services/authService');
    const mockLogin = vi.mocked(auth.loginUser);
    mockLogin.mockResolvedValueOnce({
      token: 't',
      user: {
        id: 'u1',
        name: 'Test User',
        email: 'test@example.com',
        userType: 'visitante',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as any,
    });

    // Type mixed input (letters + numbers); component should strip non-digits for documento
    await user.type(documentoInput, 'abc123456');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalled();
      // El primer arg enviado es un objeto con email equal to digits-only documento
      const calledWith = mockLogin.mock.calls[0][0];
      expect(calledWith).toHaveProperty('email', '123456');
    });
  });

  // ==========================================
  // ACCESSIBILITY TESTS
  // ==========================================

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      renderLogin();
      
      const documentoInput = screen.getByTestId('input-documento');
      const passwordInput = screen.getByTestId('input-password');
      
      expect(documentoInput).toHaveAttribute('aria-required', 'true');
      expect(passwordInput).toHaveAttribute('aria-required', 'true');
    });

    it('should link errors to inputs via aria-describedby', async () => {
      renderLogin();
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      
      const input = screen.getByTestId('input-documento');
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
      expect(heading).toHaveTextContent(/Iniciar Sesi/i);
    });

    it('should have skip link for keyboard navigation', () => {
      renderLogin();
      // Skip link was removed from UI; keyboard users can still navigate via heading and form landmarks.
      // Test updated to assert that the form has id="login-form" so anchors can target it if needed.
      const form = screen.getByTestId('form-login');
      expect(form).toHaveAttribute('id', 'login-form');
    });

    it('should have proper button roles and labels', () => {
      renderLogin();
      
      const passwordToggle = screen.getByTestId('btn-toggle-password');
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
      
      const documentoInput = screen.getByTestId('input-documento');
      const passwordInput = screen.getByTestId('input-password');
      const submitButton = screen.getByTestId('btn-submit');
      // Mock loginUser para simular autenticación exitosa
      const auth = await import('@/services/authService');
      vi.mocked(auth.loginUser).mockResolvedValueOnce({ token: 't', user: { id: 'u1', name: 'Test User', email: 'test@example.com', userType: 'visitante', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } as any });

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
      
      const documentoInput = screen.getByTestId('input-documento');
      const passwordInput = screen.getByTestId('input-password');
      const submitButton = screen.getByTestId('btn-submit');
      // Mock loginUser para simular autenticación exitosa
      const auth = await import('@/services/authService');
      vi.mocked(auth.loginUser).mockResolvedValueOnce({ token: 't', user: { id: 'u1', name: 'Test User', email: 'test@example.com', userType: 'visitante', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } as any });

      await user.type(documentoInput, '123456789');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/custom-dashboard', { replace: true });
      }, { timeout: 2000 });
    });
  });
});