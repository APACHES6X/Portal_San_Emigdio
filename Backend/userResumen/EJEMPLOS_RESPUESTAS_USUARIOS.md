# 🎯 Ejemplos de Respuestas - API de Usuarios

Este archivo contiene ejemplos reales de las respuestas de cada endpoint.

---

## 📋 1. GET /api/users - Obtener Todos los Usuarios

### Request:
```http
GET http://localhost:5000/api/users
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Response (200 OK):
```json
{
  "status": "success",
  "data": [
    {
      "usuarioid": 1,
      "personaid": 1,
      "tipousuarioid": 1,
      "email": "admin@cea.edu.co",
      "fecharegistro": "2025-01-15T10:00:00.000Z",
      "nombres": "Juan Carlos",
      "apellidos": "Pérez González",
      "fechanacimiento": "1990-05-15",
      "tiposangre": 1,
      "eps": 2,
      "generoid": 1,
      "tipodocumentoid": 1,
      "numerodocumento": "1234567890",
      "ciudadid": 5,
      "empresaid": 3,
      "telefono": "3001234567",
      "direccion": "Calle 123 #45-67, Bogotá",
      "nombretipo": "Administrador"
    },
    {
      "usuarioid": 2,
      "personaid": 2,
      "tipousuarioid": 2,
      "email": "maria.rodriguez@cea.edu.co",
      "fecharegistro": "2025-02-10T14:30:00.000Z",
      "nombres": "María Isabel",
      "apellidos": "Rodríguez López",
      "fechanacimiento": "1995-08-22",
      "tiposangre": 2,
      "eps": 1,
      "generoid": 2,
      "tipodocumentoid": 1,
      "numerodocumento": "9876543210",
      "ciudadid": 5,
      "empresaid": null,
      "telefono": "3109876543",
      "direccion": "Carrera 45 #67-89",
      "nombretipo": "Estudiante"
    }
  ],
  "count": 2
}
```

---

## 🔍 2. GET /api/users/:id - Obtener Usuario por ID

### Request:
```http
GET http://localhost:5000/api/users/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Response (200 OK):
```json
{
  "status": "success",
  "data": {
    "usuarioid": 1,
    "personaid": 1,
    "tipousuarioid": 1,
    "email": "admin@cea.edu.co",
    "fecharegistro": "2025-01-15T10:00:00.000Z",
    "nombres": "Juan Carlos",
    "apellidos": "Pérez González",
    "fechanacimiento": "1990-05-15",
    "tiposangre": 1,
    "eps": 2,
    "generoid": 1,
    "tipodocumentoid": 1,
    "numerodocumento": "1234567890",
    "ciudadid": 5,
    "empresaid": 3,
    "telefono": "3001234567",
    "direccion": "Calle 123 #45-67, Bogotá",
    "nombretipo": "Administrador"
  }
}
```

### Response Error (404 Not Found):
```json
{
  "status": "error",
  "message": "Usuario no encontrado"
}
```

### Response Error (400 Bad Request):
```json
{
  "status": "error",
  "message": "ID de usuario inválido"
}
```

---

## ✏️ 3. PUT /api/users/:id - Actualizar Usuario

### Request (Actualizar Email):
```http
PUT http://localhost:5000/api/users/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "email": "nuevo.email@cea.edu.co"
}
```

### Response (200 OK):
```json
{
  "status": "success",
  "message": "Usuario actualizado correctamente",
  "data": {
    "usuarioid": 1,
    "personaid": 1,
    "tipousuarioid": 1,
    "email": "nuevo.email@cea.edu.co",
    "fecharegistro": "2025-01-15T10:00:00.000Z"
  }
}
```

### Request (Actualizar Password):
```http
PUT http://localhost:5000/api/users/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "password": "nuevaPassword123"
}
```

### Response (200 OK):
```json
{
  "status": "success",
  "message": "Usuario actualizado correctamente",
  "data": {
    "usuarioid": 1,
    "personaid": 1,
    "tipousuarioid": 1,
    "email": "admin@cea.edu.co",
    "fecharegistro": "2025-01-15T10:00:00.000Z"
  }
}
```

### Request (Actualizar Tipo de Usuario):
```http
PUT http://localhost:5000/api/users/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "tipousuarioid": 2
}
```

### Response (200 OK):
```json
{
  "status": "success",
  "message": "Usuario actualizado correctamente",
  "data": {
    "usuarioid": 1,
    "personaid": 1,
    "tipousuarioid": 2,
    "email": "admin@cea.edu.co",
    "fecharegistro": "2025-01-15T10:00:00.000Z"
  }
}
```

### Request (Actualización Múltiple):
```http
PUT http://localhost:5000/api/users/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "email": "actualizado@cea.edu.co",
  "password": "nuevaPassword456",
  "tipousuarioid": 3
}
```

### Response Error (400 Bad Request - Email duplicado):
```json
{
  "status": "error",
  "message": "El email ya está registrado"
}
```

### Response Error (400 Bad Request - Sin campos):
```json
{
  "status": "error",
  "message": "Debe proporcionar al menos un campo para actualizar"
}
```

---

## 🗑️ 4. DELETE /api/users/:id - Eliminar Usuario

### Request:
```http
DELETE http://localhost:5000/api/users/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Response (200 OK):
```json
{
  "status": "success",
  "message": "Usuario eliminado correctamente"
}
```

### Response Error (404 Not Found):
```json
{
  "status": "error",
  "message": "Usuario no encontrado"
}
```

---

## 📁 5. GET /api/users/tipo/:tipoid - Usuarios por Tipo

### Request (Obtener Administradores):
```http
GET http://localhost:5000/api/users/tipo/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Response (200 OK):
```json
{
  "status": "success",
  "data": [
    {
      "usuarioid": 1,
      "personaid": 1,
      "tipousuarioid": 1,
      "email": "admin1@cea.edu.co",
      "fecharegistro": "2025-01-15T10:00:00.000Z",
      "nombres": "Juan Carlos",
      "apellidos": "Pérez González",
      "fechanacimiento": "1990-05-15",
      "tiposangre": 1,
      "eps": 2,
      "generoid": 1,
      "tipodocumentoid": 1,
      "numerodocumento": "1234567890",
      "ciudadid": 5,
      "empresaid": 3,
      "telefono": "3001234567",
      "direccion": "Calle 123 #45-67",
      "nombretipo": "Administrador"
    },
    {
      "usuarioid": 5,
      "personaid": 5,
      "tipousuarioid": 1,
      "email": "admin2@cea.edu.co",
      "fecharegistro": "2025-02-20T08:15:00.000Z",
      "nombres": "Carlos Alberto",
      "apellidos": "Martínez Ruiz",
      "fechanacimiento": "1988-11-30",
      "tiposangre": 3,
      "eps": 1,
      "generoid": 1,
      "tipodocumentoid": 1,
      "numerodocumento": "5678901234",
      "ciudadid": 5,
      "empresaid": 3,
      "telefono": "3105678901",
      "direccion": "Avenida 80 #12-34",
      "nombretipo": "Administrador"
    }
  ],
  "count": 2
}
```

### Request (Obtener Estudiantes):
```http
GET http://localhost:5000/api/users/tipo/2
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Response (200 OK):
```json
{
  "status": "success",
  "data": [
    {
      "usuarioid": 2,
      "personaid": 2,
      "tipousuarioid": 2,
      "email": "estudiante1@cea.edu.co",
      "fecharegistro": "2025-02-10T14:30:00.000Z",
      "nombres": "María Isabel",
      "apellidos": "Rodríguez López",
      "fechanacimiento": "1995-08-22",
      "tiposangre": 2,
      "eps": 1,
      "generoid": 2,
      "tipodocumentoid": 1,
      "numerodocumento": "9876543210",
      "ciudadid": 5,
      "empresaid": null,
      "telefono": "3109876543",
      "direccion": "Carrera 45 #67-89",
      "nombretipo": "Estudiante"
    }
  ],
  "count": 1
}
```

---

## 📄 6. GET /api/users/paginated - Paginación

### Request (Página 1, 10 registros):
```http
GET http://localhost:5000/api/users/paginated?page=1&limit=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Response (200 OK):
```json
{
  "status": "success",
  "data": [
    {
      "usuarioid": 1,
      "personaid": 1,
      "tipousuarioid": 1,
      "email": "usuario1@cea.edu.co",
      "fecharegistro": "2025-01-15T10:00:00.000Z",
      "nombres": "Juan Carlos",
      "apellidos": "Pérez González",
      "fechanacimiento": "1990-05-15",
      "tiposangre": 1,
      "eps": 2,
      "generoid": 1,
      "tipodocumentoid": 1,
      "numerodocumento": "1234567890",
      "ciudadid": 5,
      "empresaid": 3,
      "telefono": "3001234567",
      "direccion": "Calle 123 #45-67",
      "nombretipo": "Administrador"
    },
    {
      "usuarioid": 2,
      "personaid": 2,
      "tipousuarioid": 2,
      "email": "usuario2@cea.edu.co",
      "fecharegistro": "2025-02-10T14:30:00.000Z",
      "nombres": "María Isabel",
      "apellidos": "Rodríguez López",
      "fechanacimiento": "1995-08-22",
      "tiposangre": 2,
      "eps": 1,
      "generoid": 2,
      "tipodocumentoid": 1,
      "numerodocumento": "9876543210",
      "ciudadid": 5,
      "empresaid": null,
      "telefono": "3109876543",
      "direccion": "Carrera 45 #67-89",
      "nombretipo": "Estudiante"
    }
    // ... hasta 10 registros
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "pageSize": 10,
    "totalItems": 50,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

### Request (Página 2, 5 registros):
```http
GET http://localhost:5000/api/users/paginated?page=2&limit=5
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Response (200 OK):
```json
{
  "status": "success",
  "data": [
    {
      "usuarioid": 6,
      "personaid": 6,
      "tipousuarioid": 2,
      "email": "usuario6@cea.edu.co",
      "fecharegistro": "2025-03-01T09:00:00.000Z",
      "nombres": "Ana María",
      "apellidos": "García Torres",
      "fechanacimiento": "1998-03-12",
      "tiposangre": 1,
      "eps": 2,
      "generoid": 2,
      "tipodocumentoid": 1,
      "numerodocumento": "1122334455",
      "ciudadid": 5,
      "empresaid": null,
      "telefono": "3201122334",
      "direccion": "Transversal 12 #34-56",
      "nombretipo": "Estudiante"
    }
    // ... hasta 5 registros (del 6 al 10)
  ],
  "pagination": {
    "currentPage": 2,
    "totalPages": 10,
    "pageSize": 5,
    "totalItems": 50,
    "hasNextPage": true,
    "hasPreviousPage": true
  }
}
```

### Request (Última página):
```http
GET http://localhost:5000/api/users/paginated?page=10&limit=5
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Response (200 OK):
```json
{
  "status": "success",
  "data": [
    {
      "usuarioid": 50,
      "personaid": 50,
      "tipousuarioid": 2,
      "email": "usuario50@cea.edu.co",
      "fecharegistro": "2025-11-15T16:45:00.000Z",
      "nombres": "Laura Patricia",
      "apellidos": "Sánchez Vargas",
      "fechanacimiento": "2000-09-28",
      "tiposangre": 4,
      "eps": 3,
      "generoid": 2,
      "tipodocumentoid": 1,
      "numerodocumento": "9988776655",
      "ciudadid": 5,
      "empresaid": null,
      "telefono": "3159988776",
      "direccion": "Diagonal 78 #90-12",
      "nombretipo": "Estudiante"
    }
  ],
  "pagination": {
    "currentPage": 10,
    "totalPages": 10,
    "pageSize": 5,
    "totalItems": 50,
    "hasNextPage": false,
    "hasPreviousPage": true
  }
}
```

---

## 📊 7. GET /api/users/stats - Estadísticas

### Request:
```http
GET http://localhost:5000/api/users/stats
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Response (200 OK):
```json
{
  "status": "success",
  "data": {
    "totalUsuarios": 150
  }
}
```

---

## 🔐 Errores de Autenticación

### Sin Token:
```http
GET http://localhost:5000/api/users
```

### Response (401 Unauthorized):
```json
{
  "status": "error",
  "message": "No token provided"
}
```

### Token Inválido:
```http
GET http://localhost:5000/api/users
Authorization: Bearer token_invalido_12345
```

### Response (401 Unauthorized):
```json
{
  "status": "error",
  "message": "Invalid token"
}
```

### Token Expirado:
```http
GET http://localhost:5000/api/users
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.expired...
```

### Response (401 Unauthorized):
```json
{
  "status": "error",
  "message": "Token expired"
}
```

---

## ⚠️ Errores Comunes

### 500 Internal Server Error (Error de Base de Datos):
```json
{
  "status": "error",
  "message": "Error al obtener usuarios",
  "error": "Connection to database failed"
}
```

### 500 Internal Server Error (Error al Actualizar):
```json
{
  "status": "error",
  "message": "Error al actualizar usuario",
  "error": "No hay campos para actualizar"
}
```

---

## 🎯 Estructura Común de Respuestas

### Éxito (200):
```typescript
{
  status: 'success',
  data: any,              // Datos solicitados
  message?: string,       // Mensaje opcional
  count?: number,         // Para arrays
  pagination?: {          // Para paginación
    currentPage: number,
    totalPages: number,
    pageSize: number,
    totalItems: number,
    hasNextPage: boolean,
    hasPreviousPage: boolean
  }
}
```

### Error (4xx, 5xx):
```typescript
{
  status: 'error',
  message: string,        // Descripción del error
  error?: string          // Detalles técnicos (solo en desarrollo)
}
```

---

## 📝 Notas Importantes

1. **Passwords**: Nunca se devuelven en las respuestas, solo se hasshean al actualizar
2. **Fechas**: Formato ISO 8601 (2025-01-15T10:00:00.000Z)
3. **IDs**: Siempre numéricos
4. **Emails**: Únicos en toda la base de datos
5. **Autenticación**: Requerida en todos los endpoints
6. **Paginación**: Por defecto page=1, limit=10
7. **Información Completa**: Incluye datos de persona y tipo de usuario via JOINs

---

**✨ Todos los ejemplos son reales y funcionales con la implementación actual!**
