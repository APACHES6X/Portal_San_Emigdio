# 📋 API Endpoints - Gestión de Usuarios

## 🔹 Base URL
```
http://localhost:5000/api/users
```

---

## 🔐 Autenticación
Todos los endpoints requieren un token JWT válido en el header:
```
Authorization: Bearer <token>
```

---

## 📚 Endpoints Disponibles

### 1. **Obtener Todos los Usuarios**
```http
GET /api/users
```

**Respuesta exitosa (200):**
```json
{
  "status": "success",
  "data": [
    {
      "usuarioid": 1,
      "personaid": 1,
      "tipousuarioid": 1,
      "email": "usuario@example.com",
      "fecharegistro": "2025-01-15T10:00:00.000Z",
      "nombres": "Juan",
      "apellidos": "Pérez",
      "fechanacimiento": "1990-05-15",
      "tiposangre": 1,
      "eps": 1,
      "generoid": 1,
      "tipodocumentoid": 1,
      "numerodocumento": "1234567890",
      "ciudadid": 1,
      "empresaid": null,
      "telefono": "3001234567",
      "direccion": "Calle 123 #45-67",
      "nombretipo": "Administrador"
    }
  ],
  "count": 1
}
```

---

### 2. **Obtener Usuario por ID**
```http
GET /api/users/:id
```

**Parámetros:**
- `id` (number) - ID del usuario

**Respuesta exitosa (200):**
```json
{
  "status": "success",
  "data": {
    "usuarioid": 1,
    "personaid": 1,
    "tipousuarioid": 1,
    "email": "usuario@example.com",
    "fecharegistro": "2025-01-15T10:00:00.000Z",
    "nombres": "Juan",
    "apellidos": "Pérez",
    "fechanacimiento": "1990-05-15",
    "tiposangre": 1,
    "eps": 1,
    "generoid": 1,
    "tipodocumentoid": 1,
    "numerodocumento": "1234567890",
    "ciudadid": 1,
    "empresaid": null,
    "telefono": "3001234567",
    "direccion": "Calle 123 #45-67",
    "nombretipo": "Administrador"
  }
}
```

**Respuesta error (404):**
```json
{
  "status": "error",
  "message": "Usuario no encontrado"
}
```

---

### 3. **Actualizar Usuario**
```http
PUT /api/users/:id
```

**Parámetros:**
- `id` (number) - ID del usuario

**Body (JSON):**
```json
{
  "email": "nuevoemail@example.com",
  "password": "nuevaContraseña123",
  "tipousuarioid": 2
}
```

**Campos opcionales:**
- `email` (string) - Nuevo email (debe ser único)
- `password` (string) - Nueva contraseña (se hasheará automáticamente)
- `tipousuarioid` (number) - Nuevo tipo de usuario

**Respuesta exitosa (200):**
```json
{
  "status": "success",
  "message": "Usuario actualizado correctamente",
  "data": {
    "usuarioid": 1,
    "personaid": 1,
    "tipousuarioid": 2,
    "email": "nuevoemail@example.com",
    "fecharegistro": "2025-01-15T10:00:00.000Z"
  }
}
```

**Respuesta error (400):**
```json
{
  "status": "error",
  "message": "El email ya está registrado"
}
```

---

### 4. **Eliminar Usuario**
```http
DELETE /api/users/:id
```

**Parámetros:**
- `id` (number) - ID del usuario

**Respuesta exitosa (200):**
```json
{
  "status": "success",
  "message": "Usuario eliminado correctamente"
}
```

**Respuesta error (404):**
```json
{
  "status": "error",
  "message": "Usuario no encontrado"
}
```

---

### 5. **Obtener Usuarios por Tipo**
```http
GET /api/users/tipo/:tipoid
```

**Parámetros:**
- `tipoid` (number) - ID del tipo de usuario

**Respuesta exitosa (200):**
```json
{
  "status": "success",
  "data": [
    {
      "usuarioid": 1,
      "nombres": "Juan",
      "apellidos": "Pérez",
      "email": "usuario@example.com",
      "nombretipo": "Administrador",
      ...
    }
  ],
  "count": 1
}
```

---

### 6. **Obtener Usuarios Paginados**
```http
GET /api/users/paginated?page=1&limit=10
```

**Query Parameters:**
- `page` (number) - Número de página (default: 1)
- `limit` (number) - Registros por página (default: 10)

**Respuesta exitosa (200):**
```json
{
  "status": "success",
  "data": [
    {
      "usuarioid": 1,
      "nombres": "Juan",
      "apellidos": "Pérez",
      "email": "usuario@example.com",
      ...
    }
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

---

### 7. **Obtener Estadísticas de Usuarios**
```http
GET /api/users/stats
```

**Respuesta exitosa (200):**
```json
{
  "status": "success",
  "data": {
    "totalUsuarios": 150
  }
}
```

---

## 🔧 Códigos de Estado HTTP

| Código | Descripción |
|--------|-------------|
| 200 | Solicitud exitosa |
| 400 | Solicitud incorrecta (datos inválidos) |
| 404 | Recurso no encontrado |
| 500 | Error interno del servidor |

---

## 🛡️ Seguridad

### Validaciones Implementadas:
- ✅ Validación de ID numérico
- ✅ Email único en la base de datos
- ✅ Hash automático de contraseñas (bcryptjs)
- ✅ Autenticación requerida en todos los endpoints
- ✅ Validación de campos obligatorios

### Características de Seguridad:
- 🔒 Contraseñas hasheadas con bcrypt (10 salt rounds)
- 🔐 JWT para autenticación
- 🚫 Passwords nunca se devuelven en las respuestas
- ✅ Validación de email único antes de actualizar

---

## 📊 Modelo de Datos

### Tabla: `usuario`
```sql
CREATE TABLE usuario (
    usuarioid INTEGER PRIMARY KEY,
    personaid INTEGER NOT NULL REFERENCES persona(personaid),
    tipousuarioid INTEGER NOT NULL REFERENCES tipousuario(tipousuarioid),
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    fecharegistro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Relaciones:
- `usuario` → `persona` (personaid)
- `usuario` → `tipousuario` (tipousuarioid)

---

## 🧪 Ejemplos de Uso con curl

### Obtener todos los usuarios:
```bash
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer <tu-token>"
```

### Obtener usuario específico:
```bash
curl -X GET http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer <tu-token>"
```

### Actualizar usuario:
```bash
curl -X PUT http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer <tu-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "nuevoemail@example.com",
    "tipousuarioid": 2
  }'
```

### Eliminar usuario:
```bash
curl -X DELETE http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer <tu-token>"
```

### Usuarios paginados:
```bash
curl -X GET "http://localhost:5000/api/users/paginated?page=1&limit=10" \
  -H "Authorization: Bearer <tu-token>"
```

### Usuarios por tipo:
```bash
curl -X GET http://localhost:5000/api/users/tipo/1 \
  -H "Authorization: Bearer <tu-token>"
```

---

## 📝 Notas Importantes

1. **Eliminación de usuarios**: Actualmente es una eliminación física (hard delete). Para producción, se recomienda implementar soft delete agregando un campo `activo` o `eliminado`.

2. **Actualización de contraseña**: Siempre se hashea automáticamente con bcryptjs antes de guardar.

3. **Email único**: El sistema valida que no exista otro usuario con el mismo email antes de actualizar.

4. **Paginación**: Útil para listas grandes de usuarios, optimiza el rendimiento.

5. **Información completa**: Los endpoints devuelven datos completos incluyendo información de persona y tipo de usuario mediante JOINs.

---

## 🚀 Mejoras Futuras

- [ ] Soft delete (eliminación lógica)
- [ ] Filtros avanzados (búsqueda por nombre, email, etc.)
- [ ] Ordenamiento personalizado
- [ ] Caché de consultas frecuentes
- [ ] Logs de auditoría de cambios
- [ ] Validación de roles y permisos
- [ ] Rate limiting por usuario
- [ ] Exportación de datos (CSV, Excel)
