# 🔐 Migración de JWT a Cookies HTTP-Only

## 📋 Resumen de Cambios

Se migró el sistema de autenticación de **JWT en localStorage** a **JWT en cookies HTTP-only** para mejorar la seguridad de la aplicación.

---

## ❌ Problema Anterior

### Sistema Inseguro (localStorage):
```javascript
// ❌ ANTES: Token accesible desde JavaScript
localStorage.setItem('token', 'eyJhbGciOiJIUzI1...');

// Cualquier script puede leer el token
const token = localStorage.getItem('token'); // ⚠️ Vulnerable a XSS
```

### Vulnerabilidades:
1. **XSS (Cross-Site Scripting)**: Cualquier script malicioso puede robar el token
2. **Token expuesto**: Visible en DevTools y accesible desde JavaScript
3. **Sin protección CSRF**: No hay mecanismos de protección

---

## ✅ Solución Implementada

### Sistema Seguro (Cookies HTTP-only):
```javascript
// ✅ AHORA: Token en cookie HTTP-only
res.cookie('authToken', token, {
  httpOnly: true,      // NO accesible desde JavaScript
  secure: true,        // Solo HTTPS en producción
  sameSite: 'lax',    // Protección CSRF
  maxAge: 24h          // Expiración automática
});
```

### Beneficios de Seguridad:
1. **Protección XSS**: JavaScript no puede leer la cookie
2. **Protección CSRF**: SameSite policy
3. **Seguro en tránsito**: Secure flag en producción
4. **Expiración automática**: maxAge controla la validez

---

## 🔧 Cambios Realizados

### 1️⃣ Backend - authController.ts

#### Login y Register:
```typescript
// ANTES ❌
res.json({
  status: 'success',
  data: { 
    token,  // ⚠️ Token enviado en el body
    user: {...}
  }
});

// DESPUÉS ✅
// Enviar token en cookie HTTP-only
res.cookie('authToken', token, {
  httpOnly: true,           // No accesible via JavaScript
  secure: process.env.NODE_ENV === 'production', // HTTPS en prod
  sameSite: 'lax',         // Protección CSRF
  maxAge: 24 * 60 * 60 * 1000, // 24 horas
  path: '/'
});

// Solo enviar datos del usuario (sin token)
res.json({
  status: 'success',
  data: { 
    user: {...}  // ✅ Sin token en el body.
  }
});
```

#### Nuevo Endpoint - Logout:
```typescript
export const logout = async (req: Request, res: Response) => {
  // Limpiar cookie de autenticación
  res.clearCookie('authToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/'
  });

  res.json({
    status: 'success',
    message: 'Sesión cerrada correctamente'
  });
};
```

#### Nuevo Endpoint - Check Auth:
```typescript
export const checkAuth = async (req: Request, res: Response) => {
  // Validar token de cookie y devolver datos del usuario
  const userQuery = `
    SELECT u.usuarioid, u.email, p.nombres, p.apellidos, t.nombretipo
    FROM usuario u
    LEFT JOIN tipousuario t ON u.tipousuarioid = t.tipousuarioid
    LEFT JOIN persona p ON u.personaid = p.personaid
    WHERE u.usuarioid = $1
  `;
  
  const user = await query(userQuery, [req.user?.id]);
  
  res.json({
    status: 'success',
    data: { user: {...} }
  });
};
```

---

### 2️⃣ Backend - authMiddleware.ts

```typescript
// ANTES ❌
const token = req.header('Authorization')?.replace('Bearer ', '');

// DESPUÉS ✅
// Primero intentar obtener de cookie HTTP-only
let token = req.cookies?.authToken;

// Fallback para compatibilidad temporal
if (!token) {
  const authHeader = req.header('Authorization');
  if (authHeader) {
    token = authHeader.replace('Bearer ', '');
  }
}
```

**¿Por qué el fallback?**
- Permite migración gradual
- Compatibilidad con requests antiguos
- Se puede remover después

---

### 3️⃣ Backend - authRoutes.ts

```typescript
// Nuevas rutas agregadas
router.post('/logout', authMiddleware, logout);
router.get('/me', authMiddleware, checkAuth);
```

---

### 4️⃣ Backend - server.ts

```typescript
// Ya estaba configurado ✅
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true  // ✅ IMPORTANTE: Permite envío de cookies
}));

app.use(cookieParser()); // ✅ Ya instalado
```

---

### 5️⃣ Frontend - api.ts

```typescript
// ANTES ❌
const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor manual para agregar token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // ⚠️ Leer de localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// DESPUÉS ✅
const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // ✅ Enviar cookies automáticamente
});

// Ya no necesitamos interceptor para agregar token
// Las cookies se envían automáticamente
```

---

### 6️⃣ Frontend - authService.ts

```typescript
// ANTES ❌
export const loginUser = async ({ email, password }) => {
  const response = await api.post('/auth/login', { email, password });
  const authData = response.data.data;
  
  // ⚠️ Guardar token en localStorage (INSEGURO)
  if (authData && authData.token) {
    localStorage.setItem('token', authData.token);
    localStorage.setItem('user', JSON.stringify({
      user: authData.user,
      token: authData.token
    }));
  }
  
  return authData;
};

// DESPUÉS ✅
export const loginUser = async ({ email, password }) => {
  const response = await api.post('/auth/login', { email, password });
  const authData = response.data.data;
  
  // ✅ Solo guardar datos del usuario (SIN token)
  if (authData && authData.user) {
    localStorage.setItem('user', JSON.stringify(authData.user));
  }
  
  return authData;
};

// Nueva función para verificar autenticación
export const checkAuth = async () => {
  const response = await api.get('/auth/me');
  const authData = response.data.data;
  
  if (authData && authData.user) {
    localStorage.setItem('user', JSON.stringify(authData.user));
  }
  
  return authData;
};

// Logout actualizado
export const logoutUser = async () => {
  await api.post('/auth/logout');
  localStorage.removeItem('user'); // Limpiar datos locales
};
```

---

## 🔄 Flujo de Autenticación

### Login Flow:
```
1. Usuario → POST /auth/login (email, password)
   ↓
2. Backend valida credenciales
   ↓
3. Backend genera JWT
   ↓
4. Backend envía cookie HTTP-only con token
   Set-Cookie: authToken=eyJhbGc...; HttpOnly; Secure; SameSite=Lax
   ↓
5. Frontend recibe solo datos del usuario (sin token)
   ↓
6. Frontend guarda datos del usuario en localStorage
   localStorage.setItem('user', JSON.stringify({id, name, email}))
   ↓
7. Navegador guarda cookie automáticamente
```

### Request Autenticado:
```
1. Frontend → GET /api/users (withCredentials: true)
   ↓
2. Navegador envía cookie automáticamente
   Cookie: authToken=eyJhbGc...
   ↓
3. Backend lee token de req.cookies.authToken
   ↓
4. authMiddleware valida token
   ↓
5. Backend responde con datos
```

### Logout Flow:
```
1. Frontend → POST /auth/logout
   ↓
2. Backend → res.clearCookie('authToken')
   ↓
3. Frontend → localStorage.removeItem('user')
   ↓
4. Navegador elimina cookie
   ↓
5. Usuario desautenticado
```

---

## 🛡️ Seguridad Mejorada

### Configuración de Cookie:

| Opción | Valor | Protección |
|--------|-------|------------|
| `httpOnly: true` | No accesible desde JS | ✅ XSS |
| `secure: true` | Solo HTTPS (prod) | ✅ Man-in-the-middle |
| `sameSite: 'lax'` | Restricción cross-site | ✅ CSRF |
| `maxAge: 24h` | Expiración automática | ✅ Tokens viejos |
| `path: '/'` | Toda la aplicación | ✅ Acceso global |

---

## 🧪 Testing

### 1. Login y verificar cookie:
```bash
curl -c cookies.txt -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Ver cookie guardada
cat cookies.txt
# Resultado: authToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 2. Request autenticado:
```bash
curl -b cookies.txt http://localhost:3001/api/users
# Cookie se envía automáticamente
```

### 3. Logout:
```bash
curl -b cookies.txt -c cookies.txt -X POST http://localhost:3001/api/auth/logout
# Cookie eliminada
```

### 4. Verificar en DevTools:
```
1. Abrir DevTools → Application → Cookies
2. Buscar dominio localhost:3001
3. Ver cookie 'authToken' con flags:
   ✅ HttpOnly
   ✅ Secure (si prod)
   ✅ SameSite: Lax
```

---

## 📋 Checklist de Migración

### Backend ✅
- [x] authController: Enviar token en cookie
- [x] authController: Agregar endpoint logout
- [x] authController: Agregar endpoint checkAuth (/me)
- [x] authMiddleware: Leer token de cookie
- [x] authRoutes: Agregar rutas logout y /me
- [x] server.ts: CORS con credentials: true
- [x] server.ts: cookieParser instalado

### Frontend ✅
- [x] api.ts: withCredentials: true
- [x] api.ts: Remover interceptor de Authorization
- [x] authService: No guardar token en localStorage
- [x] authService: Solo guardar datos de usuario
- [x] authService: Agregar checkAuth()
- [x] authService: Actualizar logout para limpiar localStorage

---

## ⚠️ Notas Importantes

### 1. localStorage ahora solo guarda:
```javascript
{
  "id": 1,
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "usertype": "Estudiante"
}
```

### 2. El token NUNCA está en:
- ❌ localStorage
- ❌ sessionStorage
- ❌ JavaScript variables
- ❌ Response body

### 3. El token SOLO está en:
- ✅ Cookie HTTP-only (navegador)
- ✅ Backend memory (durante validación)

### 4. Compatibilidad temporal:
El middleware acepta token de:
1. Cookie (preferido)
2. Header Authorization (fallback)

Se puede remover el fallback después de migración completa.

---

## 🚀 Próximos Pasos Recomendados

### 1. Refresh Token:
```typescript
// Implementar sistema de refresh token
// Token de acceso: 15 minutos (cookie)
// Token de refresh: 7 días (cookie HTTP-only)
```

### 2. Rate Limiting:
```typescript
// Limitar intentos de login
import rateLimit from 'express-rate-limit';

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5 // 5 intentos
});

router.post('/login', loginLimiter, login);
```

### 3. CSRF Protection:
```typescript
// Agregar tokens CSRF para POST requests
import csrf from 'csurf';

const csrfProtection = csrf({ 
  cookie: { 
    httpOnly: true,
    secure: true 
  } 
});

app.use(csrfProtection);
```

### 4. Session Management:
```typescript
// Almacenar sesiones activas en Redis
// Permitir logout de todas las sesiones
// Mostrar dispositivos conectados
```

---

## ✨ Resumen

**Cambios Principales:**
1. JWT ahora en cookies HTTP-only (no en localStorage)
2. Frontend usa `withCredentials: true`
3. Backend lee token de `req.cookies.authToken`
4. Nuevo endpoint `/auth/logout` para limpiar cookie
5. Nuevo endpoint `/auth/me` para verificar autenticación

**Seguridad Mejorada:**
- ✅ Protección contra XSS
- ✅ Protección contra CSRF (SameSite)
- ✅ Token no accesible desde JavaScript
- ✅ Transmisión segura (HTTPS en prod)
- ✅ Expiración automática

**Archivos Modificados:**
- Backend: `authController.ts`, `authMiddleware.ts`, `authRoutes.ts`
- Frontend: `api.ts`, `authService.ts`

**Estado:** ✅ Implementación completa y funcional
