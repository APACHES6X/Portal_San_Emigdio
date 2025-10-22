# 🏗️ Arquitectura de Navegación por Pasos - Documentación

## 📋 Resumen

Esta documentación describe la nueva arquitectura modular para manejar navegación entre pasos en formularios multi-paso, diseñada para reemplazar la lógica compleja embebida en componentes individuales.

## 🎯 Objetivos Logrados

- ✅ **Separación de Concerns**: Lógica de navegación extraída del componente principal
- ✅ **Reutilización**: Hook personalizado reutilizable para cualquier formulario multi-paso
- ✅ **Mantenibilidad**: Código más limpio y fácil de mantener
- ✅ **Testabilidad**: Lógica separada permite testing unitario más efectivo
- ✅ **Consistencia**: Comportamiento uniforme de navegación en toda la aplicación

## 📁 Estructura de Archivos

```
src/
├── hooks/
│   └── useStepNavigation.ts          # 🆕 Hook principal de navegación
├── utils/
│   └── stepNavigationHelpers.ts      # 🆕 Utilidades y helpers
├── examples/
│   └── RegisterVisitanteRefactored.tsx # 🆕 Ejemplo de implementación
├── docs/
│   └── StepNavigationArchitecture.md  # 📚 Esta documentación
└── pages/auth/
    └── RegisterVisitante.tsx          # ✨ Componente original (mejorado)
```

## 🔧 Componentes de la Arquitectura

### 1. `useStepNavigation` Hook

**Ubicación**: `src/hooks/useStepNavigation.ts`

**Responsabilidades**:
- Manejo del estado de navegación (paso actual, dirección)
- Sincronización con historial del navegador
- Persistencia en sessionStorage
- Prevención de loops infinitos
- Validación de pasos
- Limpieza automática de datos

**API del Hook**:
```typescript
const {
  // Estado
  currentStep,      // Paso actual (1-indexed)
  direction,        // 'next' | 'prev'
  isNavigating,     // boolean
  isFirstStep,      // boolean
  isLastStep,       // boolean
  progress,         // 0-100 (porcentaje)
  
  // Acciones
  nextStep,         // () => void
  prevStep,         // () => void
  goToStep,         // (step: number) => void
  reset,            // () => void
  clearSavedData,   // () => void
  isValidStep,      // (step: number) => boolean
} = useStepNavigation(config);
```

### 2. `stepNavigationHelpers` Utilidades

**Ubicación**: `src/utils/stepNavigationHelpers.ts`

**Funciones Principales**:
- `validateStep()`: Validar paso específico
- `getMissingFields()`: Obtener campos faltantes
- `calculateProgress()`: Calcular progreso
- `getStepsInfo()`: Información detallada de pasos
- `canNavigateToStep()`: Verificar navegación permitida
- `clearStorageByPrefix()`: Limpieza de storage
- `saveNavigationState()` / `loadNavigationState()`: Persistencia

### 3. Ejemplo de Implementación

**Ubicación**: `src/examples/RegisterVisitanteRefactored.tsx`

Muestra cómo usar el hook en un componente real, con reducción significativa de código.

## 🚀 Cómo Usar la Nueva Arquitectura

### Paso 1: Configurar el Hook

```typescript
import { useStepNavigation } from '../hooks/useStepNavigation';

const navigationConfig = {
  totalSteps: 4,
  initialStep: 1,
  storagePrefix: 'mi_formulario',
  basePath: '/mi-ruta',
  onClearData: () => {
    // Limpiar datos del formulario
  },
  onValidateStep: (step) => {
    // Validar paso específico
    return validateFormStep(step);
  },
  onStepChange: (step, direction) => {
    // Callback cuando cambia el paso
    console.log(`Paso ${step}, dirección: ${direction}`);
  },
};

const navigation = useStepNavigation(navigationConfig);
```

### Paso 2: Usar en el Componente

```typescript
const MiFormulario = () => {
  const navigation = useStepNavigation(config);
  
  return (
    <div>
      {/* Indicador de progreso */}
      <div style={{ width: `${navigation.progress}%` }} />
      
      {/* Contenido del paso actual */}
      {navigation.currentStep === 1 && <Paso1 />}
      {navigation.currentStep === 2 && <Paso2 />}
      
      {/* Botones de navegación */}
      <button 
        onClick={navigation.prevStep}
        disabled={navigation.isFirstStep}
      >
        Anterior
      </button>
      
      <button 
        onClick={navigation.nextStep}
        disabled={navigation.isLastStep}
      >
        Siguiente
      </button>
    </div>
  );
};
```

## 📊 Comparación: Antes vs Después

### ❌ Antes (Código Embebido)

```typescript
// RegisterVisitante.tsx - 2981 líneas
const RegisterVisitante = () => {
  // 100+ líneas de lógica de navegación
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState('next');
  const isNavigatingRef = useRef(false);
  
  // useEffect complejo para manejar historial
  useEffect(() => {
    // 80+ líneas de lógica compleja
    const handlePopState = (event) => {
      // Lógica compleja de navegación
    };
    // ...
  }, [/* muchas dependencias */]);
  
  // Funciones de navegación embebidas
  const nextStep = useCallback(() => {
    // 50+ líneas de validación y navegación
  }, []);
  
  const prevStep = useCallback(() => {
    // 30+ líneas de navegación
  }, []);
  
  // ... resto del componente
};
```

### ✅ Después (Hook Separado)

```typescript
// RegisterVisitante.tsx - Mucho más limpio
const RegisterVisitante = () => {
  // Configuración simple
  const navigation = useStepNavigation({
    totalSteps: 4,
    storagePrefix: 'registro_visitante',
    onValidateStep: validateFormStep,
  });
  
  // Lógica de negocio enfocada en el formulario
  const handleNext = () => {
    if (validateFormStep(navigation.currentStep)) {
      navigation.nextStep();
    }
  };
  
  // ... resto del componente enfocado en UI y datos
};
```

## 📈 Beneficios Obtenidos

### 🎯 **Separación de Concerns**
- **Antes**: Navegación + Formulario + UI mezclados
- **Después**: Cada concern en su propio módulo

### 🔄 **Reutilización**
- **Antes**: Lógica duplicada en cada formulario multi-paso
- **Después**: Hook reutilizable para cualquier formulario

### 🧪 **Testabilidad**
- **Antes**: Difícil testear lógica de navegación embebida
- **Después**: Hook testeable independientemente

### 📏 **Mantenibilidad**
- **Antes**: 2981 líneas en un solo archivo
- **Después**: Lógica distribuida en módulos especializados

### 🐛 **Debugging**
- **Antes**: Errores de navegación difíciles de rastrear
- **Después**: Lógica centralizada y logs específicos

## 🔄 Migración del Código Existente

### Pasos para Migrar

1. **Instalar los nuevos archivos**:
   - Copiar `useStepNavigation.ts` a `src/hooks/`
   - Copiar `stepNavigationHelpers.ts` a `src/utils/`

2. **Identificar lógica de navegación**:
   - Buscar `useState` relacionados con pasos
   - Identificar `useEffect` que manejen historial
   - Localizar funciones `nextStep`, `prevStep`

3. **Extraer configuración**:
   ```typescript
   const config = {
     totalSteps: TOTAL_STEPS,
     storagePrefix: 'mi_prefijo',
     onValidateStep: miValidacion,
   };
   ```

4. **Reemplazar lógica embebida**:
   ```typescript
   // Reemplazar esto:
   const [currentStep, setCurrentStep] = useState(1);
   const nextStep = useCallback(() => { /* lógica compleja */ }, []);
   
   // Por esto:
   const { currentStep, nextStep } = useStepNavigation(config);
   ```

5. **Limpiar código obsoleto**:
   - Remover `useEffect` de navegación
   - Eliminar funciones de navegación embebidas
   - Simplificar manejo de estado

## 🎨 Personalización

### Configuración Avanzada

```typescript
const advancedConfig = {
  totalSteps: 5,
  initialStep: 2,                    // Empezar en paso específico
  storagePrefix: 'mi_app',
  basePath: '/mi-ruta',
  
  // Validación personalizada
  onValidateStep: (step) => {
    return myCustomValidation(step);
  },
  
  // Limpieza personalizada
  onClearData: () => {
    clearMyFormData();
    clearMyCache();
  },
  
  // Callback de cambio
  onStepChange: (step, direction) => {
    analytics.track('step_change', { step, direction });
    updateBreadcrumbs(step);
  },
};
```

### Validación Personalizada

```typescript
import { validateStep, getMissingFields } from '../utils/stepNavigationHelpers';

const myValidation = (step: number) => {
  const config = {
    requiredFields: getRequiredFieldsForStep(step),
    customValidator: (data) => {
      // Lógica de validación específica
      return myBusinessLogic(data);
    },
  };
  
  return validateStep(step, formData, config);
};
```

## 🧪 Testing

### Testing del Hook

```typescript
import { renderHook, act } from '@testing-library/react';
import { useStepNavigation } from '../hooks/useStepNavigation';

describe('useStepNavigation', () => {
  it('should navigate to next step', () => {
    const { result } = renderHook(() => 
      useStepNavigation({ totalSteps: 3 })
    );
    
    expect(result.current.currentStep).toBe(1);
    
    act(() => {
      result.current.nextStep();
    });
    
    expect(result.current.currentStep).toBe(2);
  });
});
```

### Testing de Utilidades

```typescript
import { validateStep, calculateProgress } from '../utils/stepNavigationHelpers';

describe('stepNavigationHelpers', () => {
  it('should validate step correctly', () => {
    const formData = { field1: 'value', field2: '' };
    const config = { requiredFields: ['field1', 'field2'] };
    
    expect(validateStep(1, formData, config)).toBe(false);
  });
  
  it('should calculate progress correctly', () => {
    expect(calculateProgress(2, 4)).toBe(33.33);
  });
});
```

## 🚀 Próximos Pasos

### Mejoras Futuras

1. **Animaciones**: Integrar transiciones CSS automáticas
2. **Accesibilidad**: Mejorar soporte ARIA y navegación por teclado
3. **Persistencia**: Soporte para localStorage y base de datos
4. **Analytics**: Integración automática con herramientas de análisis
5. **Validación Async**: Soporte para validaciones asíncronas

### Extensiones Posibles

1. **useFormStepNavigation**: Hook especializado para formularios
2. **useWizardNavigation**: Hook para wizards complejos
3. **useMultiPageNavigation**: Hook para navegación entre páginas
4. **StepNavigationProvider**: Context provider para navegación global

## 📚 Referencias

- [React Hooks Documentation](https://reactjs.org/docs/hooks-intro.html)
- [React Router History API](https://reactrouter.com/web/api/history)
- [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Custom Hooks Best Practices](https://reactjs.org/docs/hooks-custom.html)

---

**Autor**: Sistema CEA San Emigdio  
**Versión**: 1.0.0  
**Fecha**: Octubre 2025  
**Estado**: ✅ Implementado y Documentado
