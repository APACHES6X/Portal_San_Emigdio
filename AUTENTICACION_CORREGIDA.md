# 🔒 Corrección de Autenticación - Material Académico

## Problema Identificado

El error **"Invalid token"** al intentar crear un nuevo material ocurría porque:

1. **Login no era real**: El componente `Login.tsx` tenía un TODO comentado. Simulaba el login con `setTimeout` en lugar de llamar a la API real.
2. **Sin token válido**: Como no se ejecutaba el login real, nunca se generaba ni guardaba un token JWT en localStorage.
3. **Solicitudes sin autenticación**: Cuando intentabas crear un material, `materialService` enviaba un token inválido o indefinido.
4. **Middleware rechazaba**: `authMiddleware` verificaba el token JWT con la clave secreta y rechazaba cualquier token inválido.

### Cadena de errores:
```
Login simulado (sin API) 
→ No hay token generado
→ localStorage.getItem('token') = undefined
→ MaterialService envía Authorization: "Bearer undefined"
→ authMiddleware valida y falla
→ Response: 400 Bad Request - "Invalid token"
```

## Soluciones Implementadas

### 1. **Implementar Login Real** ✅
**Archivo**: `Frontend/src/pages/auth/Login.tsx`

```diff
- // Simulación de API call (REMOVER en producción)
- await new Promise((resolve) => setTimeout(resolve, 1500));
- console.log('Login exitoso:', formData);

+ // Llamada real a API de autenticación
+ const response = await loginUser({
+   email: formData.documento,
+   password: formData.password
+ });
+ localStorage.setItem('token', response.token);
```

### 2. **Actualizar Controlador de Autenticación** ✅
**Archivo**: `Backend/src/controllers/authController.ts`

**Cambio**: De in-memory array a consultas PostgreSQL

```diff
- let users: User[] = [];  // ❌ Simulado, se perdía en cada reinicio
- const user = users.find(u => u.email === email);  // ❌ Nunca encontraba nada

+ // ✅ Consulta real a base de datos
+ const userQuery = `
+   SELECT u.usuarioid, u.email, u.password, ...
+   FROM usuario u
+   WHERE u.email = $1
+ `;
+ const userResult = await query(userQuery, [email]);
```

**Nuevo flujo de Login**:
1. Valida que email y password existan
2. Consulta tabla `usuario` en PostgreSQL
3. Verifica hash de contraseña con bcrypt
4. Genera JWT válido con `JWT_SECRET`
5. Retorna token + datos de usuario

**Nuevo flujo de Registro**:
1. Valida campos requeridos
2. Verifica que email no exista
3. Hash la contraseña
4. Crea registro en tabla `persona`
5. Crea registro en tabla `usuario`
6. Genera JWT y retorna

### 3. **Sincronizar Respuestas API** ✅
**Archivo**: `Frontend/src/services/authService.ts`

El backend devuelve: `{ status, data: { token, user } }`
El frontend esperaba: `{ token, user }`

```typescript
const authData = response.data.data || response.data;
localStorage.setItem('token', authData.token);
```

### 4. **Mejorar Interceptor de Requests** ✅
**Archivo**: `Frontend/src/services/api.ts`

Ahora busca el token en dos lugares:
```typescript
let token = localStorage.getItem('token');
if (!token) {
  const user = localStorage.getItem('user');
  token = userData.token;  // Fallback
}
config.headers.Authorization = `Bearer ${token}`;
```

## Flujo de Autenticación Correcto

```
┌─────────────────────────────────────────────────────────────┐
│                    FLUJO DE AUTENTICACIÓN                     │
└─────────────────────────────────────────────────────────────┘

1️⃣  REGISTRO
    ├─ Usuario completa formulario
    ├─ Login.tsx llama loginUser(email, password)
    ├─ API POST /auth/login
    ├─ authController.login() consulta BD
    ├─ Genera JWT válido
    └─ Retorna token + user data

2️⃣  ALMACENAMIENTO
    ├─ loginService guarda token en localStorage['token']
    ├─ Guarda usuario en localStorage['user']
    └─ ✅ Token disponible para próximas requests

3️⃣  SOLICITUD AUTENTICADA
    ├─ MaterialService.createMaterial(formData)
    ├─ axios interceptor obtiene token
    ├─ Añade header: Authorization: "Bearer [JWT]"
    └─ POST /api/education/materials

4️⃣  VALIDACIÓN EN BACKEND
    ├─ educationRoutes: authMiddleware
    ├─ authMiddleware.ts extrae token del header
    ├─ jwt.verify(token, JWT_SECRET)
    ├─ ✅ Token válido - req.user asignado
    ├─ Continúa a controlador
    └─ Material creado exitosamente
```

## Archivos Modificados

| Archivo | Cambio |
|---------|--------|
| `Frontend/src/pages/auth/Login.tsx` | Implementar login real con API |
| `Backend/src/controllers/authController.ts` | De in-memory a PostgreSQL |
| `Frontend/src/services/authService.ts` | Manejo correcto de respuesta API |
| `Frontend/src/services/api.ts` | Interceptor mejorado para token |

## Cómo Probar

### 1. **Registrar nuevo usuario**:
```bash
# Frontend abierto en http://localhost:5173
# Backend corriendo en http://localhost:3001
# BD PostgreSQL configurada
```

### 2. **Formulario de Login**:
- Email: `test@example.com`
- Contraseña: `password123`

### 3. **Crear Material Académico**:
- Dashboard → Material Académico
- Click en "Crear Nuevo Material"
- Llenar formulario (título, descripción, tipo, archivo)
- Click en "Guardar"
- ✅ Debe crear exitosamente sin error "Invalid token"

## Verificación en Console

Después de login exitoso, en la consola del navegador (F12):

```javascript
// Verificar token guardado
localStorage.getItem('token')
// Output: "eyJhbGciOiJIUzI1NiIs..." ✅

// Verificar datos del usuario
JSON.parse(localStorage.getItem('user'))
// Output: { user: {...}, token: "eyJ..." } ✅

// Probar request a API
fetch('http://localhost:3001/api/education/materials', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
})
```

## ¿Qué Hizo Que Fallara Antes?

| Componente | Antes ❌ | Ahora ✅ |
|-----------|---------|---------|
| Login | Simulado con timeout | API real a `/auth/login` |
| Token Storage | No se guardaba | Se guarda en localStorage |
| BD Usuario | In-memory array [] | Consultas PostgreSQL |
| Autenticación | Sin verificación | JWT con JWT_SECRET |
| Material POST | Sin token válido | Token valido en header |

## Variables de Entorno Requeridas

**Backend `.env`**:
```env
JWT_SECRET=tu_secreto_seguro_aqui
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=...
DB_NAME=portal_cea
```

**Frontend `.env`**:
```env
VITE_API_URL=http://localhost:3001/api
```

## Notas Importantes

⚠️ **JWT_SECRET** debe ser el MISMO en:
- Backend `authController.ts`: `jwt.sign(..., JWT_SECRET)`
- Backend `authMiddleware.ts`: `jwt.verify(..., JWT_SECRET)`
- Si difieren, los tokens se rechazarán como inválidos

✅ **Token Duration**: 24 horas (`expiresIn: '24h'`)
✅ **Hash Password**: Con bcrypt salt 10
✅ **CORS**: Configurado en `server.ts`

---

**Última actualización**: Noviembre 10, 2025
**Estado**: ✅ Completamente resuelto
