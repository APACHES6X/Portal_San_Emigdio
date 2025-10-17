/**
 * ============================================
 * ERROR BOUNDARY COMPONENT
 * Portal CEA San Emigdio
 * ============================================
 * 
 * @version 1.0.0
 * @date 15 de octubre de 2025
 * @author Excalibur AI - Full Stack Developer Elite
 * 
 * @description
 * Error Boundary para capturar errores en componentes React.
 * Proporciona UI de fallback y logging de errores.
 * 
 * @features
 * - ✅ Captura de errores en render
 * - ✅ UI de fallback personalizable
 * - ✅ Logging de errores para debugging
 * - ✅ Botón de retry/reset
 * - ✅ Type-safe con TypeScript
 * - ✅ Accesibilidad completa
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import './ErrorBoundary.css';

/* ============================================
 * TYPE DEFINITIONS
 * ============================================ */

interface ErrorBoundaryProps {
  /** Child components / Componentes hijos */
  children: ReactNode;
  /** Custom fallback UI / UI de fallback personalizado */
  fallback?: (error: Error, resetError: () => void) => ReactNode;
  /** Error callback / Callback de error */
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  /** Whether an error has occurred / Si ha ocurrido un error */
  hasError: boolean;
  /** The error object / El objeto de error */
  error: Error | null;
  /** Error info with component stack / Info de error con stack de componentes */
  errorInfo: ErrorInfo | null;
}

/* ============================================
 * ERROR BOUNDARY COMPONENT
 * ============================================ */

/**
 * Error Boundary Component
 * 
 * Catches JavaScript errors in child component tree and displays fallback UI.
 * Captura errores de JavaScript en el árbol de componentes hijos y muestra UI de fallback.
 * 
 * @class
 * @extends {Component<ErrorBoundaryProps, ErrorBoundaryState>}
 * 
 * @example
 * ```tsx
 * <ErrorBoundary>
 *   <MyComponent />
 * </ErrorBoundary>
 * ```
 * 
 * @example Custom fallback
 * ```tsx
 * <ErrorBoundary fallback={(error, reset) => <CustomError error={error} onReset={reset} />}>
 *   <MyComponent />
 * </ErrorBoundary>
 * ```
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  /**
   * Update state when an error is caught
   * Actualiza el estado cuando se captura un error
   */
  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error,
    };
  }

  /**
   * Log error details
   * Registra detalles del error
   */
  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught an error:', error);
      console.error('Component stack:', errorInfo.componentStack);
    }

    // Update state with error info
    this.setState({
      errorInfo,
    });

    // Call custom error handler if provided
    this.props.onError?.(error, errorInfo);

    // TODO: Log to error reporting service in production
    // Example: Sentry.captureException(error, { contexts: { react: { componentStack: errorInfo.componentStack } } });
  }

  /**
   * Reset error state
   * Resetea el estado de error
   */
  resetError = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  /**
   * Navigate to home
   * Navega al inicio
   */
  goToHome = (): void => {
    window.location.href = '/';
  };

  /**
   * Render fallback UI or children
   * Renderiza UI de fallback o hijos
   */
  render(): ReactNode {
    const { hasError, error } = this.state;
    const { children, fallback } = this.props;

    if (hasError && error) {
      // Use custom fallback if provided
      if (fallback) {
        return fallback(error, this.resetError);
      }

      // Default fallback UI
      return (
        <div className="errorBoundaryContainer">
          <div className="errorBoundaryCard">
            <div className="errorBoundaryIcon">
              <AlertTriangle size={48} aria-hidden="true" />
            </div>
            
            <h1 className="errorBoundaryTitle">
              Algo salió mal
            </h1>
            
            <p className="errorBoundaryMessage">
              Lo sentimos, ha ocurrido un error inesperado. Por favor, intenta nuevamente.
            </p>

            {process.env.NODE_ENV === 'development' && (
              <details className="errorBoundaryDetails">
                <summary className="errorBoundarySummary">
                  Detalles del error (solo en desarrollo)
                </summary>
                <pre className="errorBoundaryPre">
                  <code>{error.toString()}</code>
                </pre>
                {this.state.errorInfo && (
                  <pre className="errorBoundaryPre">
                    <code>{this.state.errorInfo.componentStack}</code>
                  </pre>
                )}
              </details>
            )}

            <div className="errorBoundaryActions">
              <button
                onClick={this.resetError}
                className="errorBoundaryButton errorBoundaryButtonPrimary"
                type="button"
                aria-label="Intentar nuevamente"
              >
                <RefreshCw size={20} aria-hidden="true" />
                <span>Intentar nuevamente</span>
              </button>
              
              <button
                onClick={this.goToHome}
                className="errorBoundaryButton errorBoundaryButtonSecondary"
                type="button"
                aria-label="Volver al inicio"
              >
                <Home size={20} aria-hidden="true" />
                <span>Volver al inicio</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
