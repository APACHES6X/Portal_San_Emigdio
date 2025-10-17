# Error Boundary - Guía de Uso

## 📋 Descripción

El componente `ErrorBoundary` captura errores de JavaScript en el árbol de componentes hijos y muestra una UI de fallback amigable.

## ✨ Características

- ✅ Captura de errores en render
- ✅ UI de fallback personalizable
- ✅ Logging de errores
- ✅ Botones de retry y navegación
- ✅ Type-safe con TypeScript
- ✅ Accesibilidad WCAG 2.1 AA
- ✅ Responsive design

## 🚀 Uso Básico

### Envolver un componente individual

```tsx
import { ErrorBoundary } from '@/components/errors';
import Login from '@/pages/auth/Login';

function App() {
  return (
    <ErrorBoundary>
      <Login />
    </ErrorBoundary>
  );
}
```

### Envolver múltiples rutas

```tsx
import { ErrorBoundary } from '@/components/errors';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<UserTypeSelect />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
```

## 🎨 Fallback Personalizado

```tsx
import { ErrorBoundary } from '@/components/errors';

const customFallback = (error: Error, reset: () => void) => (
  <div style={{ padding: '2rem', textAlign: 'center' }}>
    <h1>¡Ups! Algo salió mal</h1>
    <p>{error.message}</p>
    <button onClick={reset}>Reintentar</button>
  </div>
);

function App() {
  return (
    <ErrorBoundary fallback={customFallback}>
      <MyComponent />
    </ErrorBoundary>
  );
}
```

## 📊 Logging de Errores

```tsx
import { ErrorBoundary } from '@/components/errors';
import * as Sentry from '@sentry/react';

const handleError = (error: Error, errorInfo: ErrorInfo) => {
  // Log to Sentry
  Sentry.captureException(error, {
    contexts: {
      react: {
        componentStack: errorInfo.componentStack,
      },
    },
  });
  
  // Log to custom service
  console.error('Error caught by boundary:', error);
};

function App() {
  return (
    <ErrorBoundary onError={handleError}>
      <MyComponent />
    </ErrorBoundary>
  );
}
```

## 🏗️ Estructura de Archivos

```
components/
└── errors/
    ├── ErrorBoundary.tsx       # Componente principal
    ├── ErrorBoundary.css       # Estilos
    ├── index.ts                # Barrel export
    └── __tests__/
        └── ErrorBoundary.test.tsx  # Tests
```

## 🎯 Props

| Prop | Tipo | Descripción | Requerido |
|------|------|-------------|-----------|
| `children` | `ReactNode` | Componentes hijos a proteger | ✅ |
| `fallback` | `(error: Error, reset: () => void) => ReactNode` | UI personalizada de error | ❌ |
| `onError` | `(error: Error, errorInfo: ErrorInfo) => void` | Callback cuando ocurre error | ❌ |

## 🧪 Testing

```tsx
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from '@/components/errors';

const ThrowError = () => {
  throw new Error('Test error');
};

test('should catch errors', () => {
  render(
    <ErrorBoundary>
      <ThrowError />
    </ErrorBoundary>
  );
  
  expect(screen.getByText('Algo salió mal')).toBeInTheDocument();
});
```

## 🎨 Personalización de Estilos

Los estilos usan variables CSS que puedes sobrescribir:

```css
:root {
  --error-boundary-danger: #dc2626;
  --error-boundary-bg: #ffffff;
  --error-boundary-text-primary: #1f2937;
}
```

## 📱 Responsive

El componente es totalmente responsive:

- Desktop: Layout horizontal con espacio
- Tablet: Ajuste de espaciado
- Mobile: Layout vertical, botones apilados

## ♿ Accesibilidad

- ✅ ARIA labels en todos los botones
- ✅ Iconos decorativos con `aria-hidden`
- ✅ Contraste de color WCAG AA
- ✅ Navegación por teclado
- ✅ Focus visible

## 🚀 Integración en Producción

### Con Sentry

```tsx
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: 'YOUR_SENTRY_DSN',
  integrations: [new Sentry.BrowserTracing()],
});

function App() {
  return (
    <ErrorBoundary
      onError={(error, errorInfo) => {
        Sentry.captureException(error, {
          contexts: { react: errorInfo },
        });
      }}
    >
      <Routes />
    </ErrorBoundary>
  );
}
```

### Con LogRocket

```tsx
import LogRocket from 'logrocket';

LogRocket.init('your-app/project');

function App() {
  return (
    <ErrorBoundary
      onError={(error, errorInfo) => {
        LogRocket.captureException(error, {
          extra: { componentStack: errorInfo.componentStack },
        });
      }}
    >
      <Routes />
    </ErrorBoundary>
  );
}
```

## 🎯 Mejores Prácticas

1. **Colocar en el nivel más alto posible** de tu árbol de componentes
2. **Usar múltiples boundaries** para diferentes secciones de la app
3. **Implementar logging** en producción (Sentry, LogRocket, etc.)
4. **Personalizar fallback** según el contexto de la aplicación
5. **Testear exhaustivamente** los escenarios de error

## 📝 Notas

- Solo captura errores en **render**, **lifecycle methods** y **constructors**
- No captura errores en:
  - Event handlers (usar try-catch)
  - Código asíncrono (promises)
  - Server-side rendering
  - Errores en el propio boundary

## 🔗 Referencias

- [React Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
- [Error Handling in React](https://react.dev/learn/error-boundaries)
