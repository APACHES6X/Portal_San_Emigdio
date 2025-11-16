# 🩸 Fix - Error de Tipo de Sangre en Registro

## 🐛 Problema Original

```
Error en registro: error: la sintaxis de entrada no es válida para tipo integer: «O+»
code: '22P02'
```

### Causa Raíz:
El frontend enviaba el tipo de sangre como **string** (`'O+'`, `'A-'`, etc.), pero la base de datos PostgreSQL espera un **integer** que es una foreign key a la tabla `tipos_sangre`.

---

## 📊 Estructura de Base de Datos

### Tabla `tipos_sangre`:
```sql
CREATE TABLE tipos_sangre (
    id INTEGER PRIMARY KEY,
    tipo VARCHAR(16) NOT NULL
);

-- Datos:
-- 1 → 'A+'
-- 2 → 'A-'
-- 3 → 'B-'
-- 4 → 'B+'
-- 5 → 'O+'
-- 6 → 'O-'
-- 7 → 'AB+'
-- 8 → 'AB-'
```

### Tabla `persona`:
```sql
CREATE TABLE persona (
    personaid INTEGER PRIMARY KEY,
    nombres VARCHAR(50),
    apellidos VARCHAR(50),
    tiposangre INTEGER REFERENCES tipos_sangre(id), -- ⚠️ Foreign Key
    -- ... otros campos
);
```

---

## ✅ Solución Implementada

### 1️⃣ Creación de Helper (`bloodTypeMapper.ts`)

Archivo: `Backend/src/utils/bloodTypeMapper.ts`

```typescript
// Mapeo bidireccional
export const BLOOD_TYPE_TO_ID = {
  'A+': 1, 'A-': 2, 'B-': 3, 'B+': 4,
  'O+': 5, 'O-': 6, 'AB+': 7, 'AB-': 8
};

export const ID_TO_BLOOD_TYPE = {
  1: 'A+', 2: 'A-', 3: 'B-', 4: 'B+',
  5: 'O+', 6: 'O-', 7: 'AB+', 8: 'AB-'
};

// Función principal
export function bloodTypeToId(bloodType: string | number): number | null {
  // Si ya es número, validar rango 1-8
  if (typeof bloodType === 'number') {
    return bloodType >= 1 && bloodType <= 8 ? bloodType : null;
  }
  
  // Si es string, convertir a ID
  if (typeof bloodType === 'string') {
    return BLOOD_TYPE_TO_ID[bloodType.toUpperCase()] || null;
  }
  
  return null;
}
```

**Características:**
- ✅ Acepta tanto string ('O+') como number (5)
- ✅ Case-insensitive (convierte a mayúsculas)
- ✅ Validación de rangos
- ✅ Retorna null si es inválido

---

### 2️⃣ Actualización del Controlador (`authController.ts`)

**Antes:**
```typescript
// ❌ Error: Insertar string directamente
const personaResult = await query(personaInsert, [
  nombres,
  apellidos,
  fechanacimiento,
  tiposangre, // ❌ 'O+' → ERROR en PostgreSQL
  // ...
]);
```

**Después:**
```typescript
import { bloodTypeToId, getBloodTypeErrorMessage } from '../utils/bloodTypeMapper';

// ✅ Convertir string a ID
const tiposangreInt = bloodTypeToId(tiposangre);

if (tiposangreInt === null) {
  return res.status(400).json({
    status: 'error',
    message: getBloodTypeErrorMessage(tiposangre)
  });
}

const personaResult = await query(personaInsert, [
  nombres,
  apellidos,
  fechanacimiento,
  tiposangreInt, // ✅ 5 → Correcto
  // ...
]);
```

---

## 🧪 Pruebas

### Caso 1: String válido
```json
// Request
{
  "tiposangre": "O+"
}

// Conversión
"O+" → 5

// Resultado
✅ INSERT exitoso
```

### Caso 2: String en minúsculas
```json
// Request
{
  "tiposangre": "o+"
}

// Conversión
"o+" → "O+" → 5

// Resultado
✅ INSERT exitoso (case-insensitive)
```

### Caso 3: Número válido
```json
// Request
{
  "tiposangre": 5
}

// Conversión
5 → 5 (validado rango 1-8)

// Resultado
✅ INSERT exitoso
```

### Caso 4: Valor inválido
```json
// Request
{
  "tiposangre": "Z+"
}

// Conversión
"Z+" → null

// Resultado
❌ Error 400: "Tipo de sangre inválido: Z+. Valores permitidos: A+, A-, B+, B-, O+, O-, AB+, AB-"
```

---

## 📝 Cambios en el Flujo de Registro

### Flujo Anterior (con error):
```
Frontend envía "O+"
    ↓
Backend recibe "O+"
    ↓
Query INSERT con "O+"
    ↓
PostgreSQL ERROR: tipo integer inválido ❌
```

### Flujo Actual (corregido):
```
Frontend envía "O+"
    ↓
Backend recibe "O+"
    ↓
bloodTypeToId("O+") → 5
    ↓
Query INSERT con 5
    ↓
PostgreSQL SUCCESS ✅
```

---

## 🛡️ Validaciones Implementadas

```typescript
// 1. Validar tipo de dato
if (typeof bloodType !== 'string' && typeof bloodType !== 'number') {
  return null;
}

// 2. Si es número, validar rango
if (typeof bloodType === 'number') {
  return bloodType >= 1 && bloodType <= 8 ? bloodType : null;
}

// 3. Si es string, convertir y validar
if (typeof bloodType === 'string') {
  const id = BLOOD_TYPE_TO_ID[bloodType.toUpperCase()];
  return id || null;
}
```

---

## 🔄 Uso en Otros Controladores

El helper `bloodTypeMapper.ts` puede usarse en cualquier parte del backend:

### User Controller (actualización de perfil):
```typescript
import { bloodTypeToId } from '../utils/bloodTypeMapper';

export const updateUserProfile = async (req, res) => {
  const { tiposangre } = req.body;
  
  if (tiposangre) {
    const tiposangreInt = bloodTypeToId(tiposangre);
    if (!tiposangreInt) {
      return res.status(400).json({
        status: 'error',
        message: 'Tipo de sangre inválido'
      });
    }
    // Actualizar con tiposangreInt
  }
};
```

### Frontend (mostrar tipo de sangre):
```typescript
import { idToBloodType } from '../utils/bloodTypeMapper';

// Usuario tiene tiposangre = 5 en BD
const bloodTypeString = idToBloodType(user.tiposangre); // → "O+"
```

---

## 📋 Funciones Disponibles en el Helper

| Función | Descripción | Ejemplo |
|---------|-------------|---------|
| `bloodTypeToId(type)` | String/Number → ID | `bloodTypeToId('O+')` → `5` |
| `idToBloodType(id)` | ID → String | `idToBloodType(5)` → `'O+'` |
| `isValidBloodType(type)` | Validar si es válido | `isValidBloodType('O+')` → `true` |
| `getBloodTypeErrorMessage(value)` | Mensaje de error | Retorna mensaje formateado |

---

## 🎯 Beneficios de la Solución

✅ **Conversión automática**: String a ID sin código repetido  
✅ **Validación robusta**: Rechaza valores inválidos con mensajes claros  
✅ **Case-insensitive**: Acepta 'o+', 'O+', 'O+'  
✅ **Reutilizable**: Helper puede usarse en todo el backend  
✅ **Type-safe**: TypeScript garantiza tipos correctos  
✅ **Bidireccional**: Conversión ID → String también disponible  
✅ **Mantenible**: Mapeo centralizado en un solo archivo  

---

## 🚀 Testing

### Comando para probar:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombres": "Juan",
    "apellidos": "Pérez",
    "tiposangre": "O+",
    "email": "test@example.com",
    "password": "password123",
    ...
  }'
```

### Resultado esperado:
```json
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1...",
    "user": {
      "id": 1,
      "name": "Juan Pérez",
      "email": "test@example.com"
    }
  }
}
```

---

## 📊 Casos de Borde Manejados

| Input | Conversión | Resultado |
|-------|------------|-----------|
| `"O+"` | 5 | ✅ Success |
| `"o+"` | 5 | ✅ Success (uppercase) |
| `5` | 5 | ✅ Success (número válido) |
| `"Z+"` | null | ❌ Error 400 |
| `0` | null | ❌ Error 400 (fuera de rango) |
| `9` | null | ❌ Error 400 (fuera de rango) |
| `null` | null | ❌ Error 400 |
| `undefined` | null | ❌ Error 400 |

---

## 🔮 Mejoras Futuras

### Opción 1: Validación desde Base de Datos
```typescript
// En lugar de mapeo hardcoded, consultar BD
const tiposangreResult = await query(
  'SELECT id FROM tipos_sangre WHERE UPPER(tipo) = UPPER($1)',
  [tiposangre]
);
```

**Pros:** Sincronizado automáticamente con BD  
**Contras:** Query adicional por registro

### Opción 2: Caché de Tipos de Sangre
```typescript
// Cargar al iniciar el servidor
let bloodTypesCache = null;

async function loadBloodTypes() {
  const result = await query('SELECT id, tipo FROM tipos_sangre');
  bloodTypesCache = result.rows.reduce((map, row) => {
    map[row.tipo] = row.id;
    return map;
  }, {});
}
```

**Pros:** Mejor rendimiento, sincronizado con BD  
**Contras:** Más complejo

---

## ✨ Resumen

**Problema:** Error 22P02 al insertar string en campo integer  
**Causa:** Frontend envía 'O+', BD espera ID numérico (5)  
**Solución:** Helper `bloodTypeMapper.ts` para conversión automática  
**Archivos:** 
- `Backend/src/utils/bloodTypeMapper.ts` (nuevo)
- `Backend/src/controllers/authController.ts` (actualizado)

**Estado:** ✅ Funcionando correctamente
