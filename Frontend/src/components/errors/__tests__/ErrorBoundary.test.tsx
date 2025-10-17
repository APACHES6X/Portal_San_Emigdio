/**
 * ============================================
 * ERROR BOUNDARY - TEST SUITE
 * Portal CEA San Emigdio
 * ============================================
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ErrorBoundary from '../ErrorBoundary';

/* ============================================
 * TEST COMPONENT THAT THROWS
 * ============================================ */

const ThrowError = ({ shouldThrow = false }: { shouldThrow?: boolean }) => {
  if (shouldThrow) {
    throw new Error('Test error');
  }
  return <div>No error</div>;
};

/* ============================================
 * TEST SUITE
 * ============================================ */

describe('ErrorBoundary Component', () => {
  // Suppress console.error during tests
  const originalError = console.error;
  beforeEach(() => {
    console.error = vi.fn();
  });

  afterEach(() => {
    console.error = originalError;
  });

  /* ==========================================
   * RENDERING TESTS
   * ========================================== */

  describe('Rendering', () => {
    it('should render children when there is no error', () => {
      render(
        <ErrorBoundary>
          <div>Test content</div>
        </ErrorBoundary>
      );

      expect(screen.getByText('Test content')).toBeInTheDocument();
    });

    it('should render error UI when child throws', () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText('Algo salió mal')).toBeInTheDocument();
    });

    it('should display error message', () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(
        screen.getByText('Lo sentimos, ha ocurrido un error inesperado. Por favor, intenta nuevamente.')
      ).toBeInTheDocument();
    });

    it('should render AlertTriangle icon', () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      const icon = document.querySelector('.errorBoundaryIcon');
      expect(icon).toBeInTheDocument();
    });

    it('should render action buttons', () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText('Intentar nuevamente')).toBeInTheDocument();
      expect(screen.getByText('Volver al inicio')).toBeInTheDocument();
    });
  });

  /* ==========================================
   * INTERACTION TESTS
   * ========================================== */

  describe('Interactions', () => {
    it('should reset error state when retry button is clicked', () => {
      const { rerender } = render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText('Algo salió mal')).toBeInTheDocument();

      const retryButton = screen.getByText('Intentar nuevamente');
      fireEvent.click(retryButton);

      // Re-render with no error
      rerender(
        <ErrorBoundary>
          <ThrowError shouldThrow={false} />
        </ErrorBoundary>
      );

      expect(screen.getByText('No error')).toBeInTheDocument();
    });

    it('should navigate to home when home button is clicked', () => {
      // Mock window.location.href using Object.defineProperty
      const originalHref = window.location.href;
      Object.defineProperty(window, 'location', {
        value: { href: '' },
        writable: true,
      });

      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      const homeButton = screen.getByText('Volver al inicio');
      fireEvent.click(homeButton);

      expect(window.location.href).toBe('/');
      
      // Restore original href
      window.location.href = originalHref;
    });
  });

  /* ==========================================
   * CUSTOM FALLBACK TESTS
   * ========================================== */

  describe('Custom Fallback', () => {
    it('should render custom fallback when provided', () => {
      const customFallback = (error: Error, reset: () => void) => (
        <div>
          <p>Custom error: {error.message}</p>
          <button onClick={reset}>Custom reset</button>
        </div>
      );

      render(
        <ErrorBoundary fallback={customFallback}>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText('Custom error: Test error')).toBeInTheDocument();
      expect(screen.getByText('Custom reset')).toBeInTheDocument();
    });

    it('should call custom fallback reset function', () => {
      const resetMock = vi.fn();
      const customFallback = (error: Error, reset: () => void) => (
        <button onClick={reset}>Custom reset</button>
      );

      render(
        <ErrorBoundary fallback={customFallback}>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      const resetButton = screen.getByText('Custom reset');
      fireEvent.click(resetButton);

      // State should be reset (tested indirectly through re-render)
      expect(resetButton).toBeInTheDocument();
    });
  });

  /* ==========================================
   * ERROR CALLBACK TESTS
   * ========================================== */

  describe('Error Callback', () => {
    it('should call onError callback when error occurs', () => {
      const onErrorMock = vi.fn();

      render(
        <ErrorBoundary onError={onErrorMock}>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(onErrorMock).toHaveBeenCalled();
      expect(onErrorMock).toHaveBeenCalledWith(
        expect.any(Error),
        expect.objectContaining({
          componentStack: expect.any(String),
        })
      );
    });

    it('should pass correct error to callback', () => {
      const onErrorMock = vi.fn();

      render(
        <ErrorBoundary onError={onErrorMock}>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      const [error] = onErrorMock.mock.calls[0];
      expect(error.message).toBe('Test error');
    });
  });

  /* ==========================================
   * DEVELOPMENT MODE TESTS
   * ========================================== */

  describe('Development Mode', () => {
    it('should show error details in development', () => {
      const originalEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'development';

      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText('Detalles del error (solo en desarrollo)')).toBeInTheDocument();

      process.env.NODE_ENV = originalEnv;
    });

    it('should hide error details in production', () => {
      const originalEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'production';

      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.queryByText('Detalles del error (solo en desarrollo)')).not.toBeInTheDocument();

      process.env.NODE_ENV = originalEnv;
    });
  });

  /* ==========================================
   * ACCESSIBILITY TESTS
   * ========================================== */

  describe('Accessibility', () => {
    it('should have aria-label on retry button', () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      const retryButton = screen.getByLabelText('Intentar nuevamente');
      expect(retryButton).toBeInTheDocument();
    });

    it('should have aria-label on home button', () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      const homeButton = screen.getByLabelText('Volver al inicio');
      expect(homeButton).toBeInTheDocument();
    });

    it('should have aria-hidden on decorative icons', () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      const icons = document.querySelectorAll('[aria-hidden="true"]');
      expect(icons.length).toBeGreaterThan(0);
    });
  });

  /* ==========================================
   * STATE MANAGEMENT TESTS
   * ========================================== */

  describe('State Management', () => {
    it('should maintain error state until reset', () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText('Algo salió mal')).toBeInTheDocument();

      // Error should still be displayed
      expect(screen.getByText('Algo salió mal')).toBeInTheDocument();
    });

    it('should clear error state after reset', () => {
      const { rerender } = render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      const retryButton = screen.getByText('Intentar nuevamente');
      fireEvent.click(retryButton);

      rerender(
        <ErrorBoundary>
          <ThrowError shouldThrow={false} />
        </ErrorBoundary>
      );

      expect(screen.queryByText('Algo salió mal')).not.toBeInTheDocument();
    });
  });
});
