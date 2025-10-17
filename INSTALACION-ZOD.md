# 📦 INSTRUCCIONES DE INSTALACIÓN - Dependencias Faltantes

## ⚠️ DEPENDENCIA REQUERIDA: Zod

El componente `RegisterVisitante-ELITE.tsx` requiere la librería **Zod** para validación de esquemas con type-safety en runtime.

### 🔧 INSTALACIÓN

```powershell
# Instalar Zod (recomendado para validación type-safe)
npm install zod

# O con yarn
yarn add zod

# O con pnpm
pnpm add zod
```

### 📚 ¿Por qué Zod?

Zod proporciona:
- ✅ **Type-Safety en Runtime:** Valida datos en ejecución, no solo en compilación
- ✅ **Inferencia Automática de Tipos:** TypeScript infiere tipos desde schemas
- ✅ **Mensajes de Error Claros:** Feedback detallado para el usuario
- ✅ **Composición de Schemas:** Reutilización y extensión de validaciones
- ✅ **Zero Dependencies:** Sin dependencias adicionales
- ✅ **Pequeño Bundle Size:** ~8KB minified + gzipped

### 📊 COMPARACIÓN CON ALTERNATIVAS

| Librería | Bundle Size | Type-Safe | Runtime Validation | Popularidad |
|----------|-------------|-----------|-------------------|-------------|
| **Zod** | 8KB | ✅ | ✅ | ⭐⭐⭐⭐⭐ |
| Yup | 15KB | ⚠️ | ✅ | ⭐⭐⭐⭐ |
| Joi | 145KB | ❌ | ✅ | ⭐⭐⭐ |
| Validator.js | 45KB | ❌ | ✅ | ⭐⭐⭐ |
| Manual Validation | 0KB | ❌ | ✅ | - |

### 🎯 DECISIÓN RECOMENDADA

**Opción 1 (RECOMENDADA):** Instalar Zod
```powershell
npm install zod
```
Luego usar `RegisterVisitante-ELITE.tsx` tal cual.

**Opción 2:** Usar versión sin dependencias externas
- Ver `RegisterVisitante-ELITE-NO-ZOD.tsx` (validación manual)
- Sin dependencias adicionales pero más código

### 🚀 DESPUÉS DE LA INSTALACIÓN

1. Instalar Zod:
   ```powershell
   npm install zod
   ```

2. Reemplazar archivo original:
   ```powershell
   # Backup del original
   cp src/pages/auth/RegisterVisitante.tsx src/pages/auth/RegisterVisitante-BACKUP.tsx
   
   # Reemplazar con versión ELITE
   cp src/pages/auth/RegisterVisitante-ELITE.tsx src/pages/auth/RegisterVisitante.tsx
   ```

3. Verificar compilación:
   ```powershell
   npm run build
   ```

4. Ejecutar en desarrollo:
   ```powershell
   npm run dev
   ```

### 📝 NOTAS ADICIONALES

- **TypeScript:** Zod requiere TypeScript 4.5+  ✅ (Tienes 5.9.3)
- **React:** Compatible con React 18+  ✅ (Tienes 19.1.1)
- **Vite:** Compatible con Vite  ✅

### 🔍 VERIFICACIÓN

Después de instalar, verificar con:
```powershell
npm list zod
```

Debe mostrar:
```
frontend@0.0.0 C:\Users\...\Portal CEA_San_Emigdio\Frontend
└── zod@3.x.x
```

---

## 🛠️ ALTERNATIVA: Validación Manual (Sin Zod)

Si no puedes/quieres instalar Zod, usa `RegisterVisitante-ELITE-NO-ZOD.tsx` que implementa:
- Validación manual con funciones puras
- Type-safety con TypeScript
- Mensajes de error personalizados
- Validación por paso
- **Sin dependencias externas**

**Trade-offs:**
- ❌ Más líneas de código (~200 líneas extra)
- ❌ Más difícil de mantener
- ❌ Sin composición de schemas
- ✅ Sin bundle size adicional
- ✅ Control total sobre validación

---

**Recomendación Final:** **Instalar Zod** - Es el estándar de la industria y proporciona mejor developer experience y type-safety.
