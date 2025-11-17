# 🧪 Guía de Pruebas - API de Usuarios

## 📋 Pre-requisitos

1. ✅ Backend corriendo en `http://localhost:5000`
2. ✅ Base de datos PostgreSQL configurada
3. ✅ Token JWT válido obtenido del login

---

## 🔐 Paso 1: Obtener Token de Autenticación

```bash
# Login (ajusta según tu endpoint de autenticación)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "tu_password"
  }'
```

**Copiar el token de la respuesta:**
```json
{
  "status": "success",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 🧪 Pruebas de Endpoints

### 1️⃣ Obtener Todos los Usuarios

```bash
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

**Resultado esperado:**
- ✅ Status 200
- ✅ Array de usuarios
- ✅ Información completa (nombres, apellidos, tipo)

---

### 2️⃣ Obtener Usuario por ID

```bash
curl -X GET http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

**Resultado esperado:**
- ✅ Status 200
- ✅ Objeto de usuario completo

**Prueba de error (ID inexistente):**
```bash
curl -X GET http://localhost:5000/api/users/99999 \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```
- ✅ Status 404
- ✅ Mensaje: "Usuario no encontrado"

---

### 3️⃣ Actualizar Usuario

```bash
curl -X PUT http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "nuevoemail@test.com"
  }'
```

**Resultado esperado:**
- ✅ Status 200
- ✅ Mensaje: "Usuario actualizado correctamente"
- ✅ Datos actualizados

**Prueba de error (email duplicado):**
```bash
curl -X PUT http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "email_ya_existente@example.com"
  }'
```
- ✅ Status 400
- ✅ Mensaje: "El email ya está registrado"

---

### 4️⃣ Actualizar Contraseña

```bash
curl -X PUT http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "password": "nuevaPassword123"
  }'
```

**Resultado esperado:**
- ✅ Status 200
- ✅ Contraseña hasheada en BD
- ✅ No se devuelve password en respuesta

---

### 5️⃣ Cambiar Tipo de Usuario

```bash
curl -X PUT http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "tipousuarioid": 2
  }'
```

**Resultado esperado:**
- ✅ Status 200
- ✅ Tipo actualizado

---

### 6️⃣ Obtener Usuarios por Tipo

```bash
# Obtener todos los administradores (tipousuarioid = 1)
curl -X GET http://localhost:5000/api/users/tipo/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

**Resultado esperado:**
- ✅ Status 200
- ✅ Array con usuarios del tipo especificado
- ✅ Count correcto

---

### 7️⃣ Obtener Usuarios Paginados

```bash
# Página 1, 10 registros
curl -X GET "http://localhost:5000/api/users/paginated?page=1&limit=10" \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

**Resultado esperado:**
- ✅ Status 200
- ✅ Array con máximo 10 usuarios
- ✅ Objeto pagination con:
  - currentPage
  - totalPages
  - pageSize
  - totalItems
  - hasNextPage
  - hasPreviousPage

**Probar página 2:**
```bash
curl -X GET "http://localhost:5000/api/users/paginated?page=2&limit=5" \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

### 8️⃣ Obtener Estadísticas

```bash
curl -X GET http://localhost:5000/api/users/stats \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

**Resultado esperado:**
- ✅ Status 200
- ✅ Total de usuarios

---

### 9️⃣ Eliminar Usuario

```bash
curl -X DELETE http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

**Resultado esperado:**
- ✅ Status 200
- ✅ Mensaje: "Usuario eliminado correctamente"

**Verificar eliminación:**
```bash
curl -X GET http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```
- ✅ Status 404
- ✅ Usuario no encontrado

---

## 🔒 Pruebas de Seguridad

### Sin Token (debe fallar):
```bash
curl -X GET http://localhost:5000/api/users
```
**Resultado esperado:**
- ✅ Status 401 o 403
- ✅ Mensaje de no autorizado

### Token Inválido:
```bash
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer token_invalido_123"
```
**Resultado esperado:**
- ✅ Status 401
- ✅ Mensaje de token inválido

---

## 📊 Checklist de Validaciones

### Modelo (User.ts):
- [x] findAll() - Obtiene usuarios con JOIN
- [x] findById() - Obtiene usuario específico
- [x] findByEmail() - Busca por email (con password)
- [x] create() - Crea usuario
- [x] update() - Actualiza usuario
- [x] delete() - Elimina usuario
- [x] emailExists() - Verifica email único
- [x] findByTipo() - Filtra por tipo
- [x] count() - Cuenta usuarios
- [x] findPaginated() - Paginación

### Controlador (userController.ts):
- [x] getAllUsers - Lista todos
- [x] getUserById - Obtiene uno
- [x] updateUserById - Actualiza
- [x] deleteUserById - Elimina
- [x] getUsersByTipo - Filtra por tipo
- [x] getUsersPaginated - Paginación
- [x] getUserStats - Estadísticas
- [x] Validación de IDs numéricos
- [x] Hash de passwords con bcryptjs
- [x] Validación de email único
- [x] Manejo de errores completo

### Rutas (userRoutes.ts):
- [x] GET /api/users - Todos los usuarios
- [x] GET /api/users/:id - Usuario específico
- [x] PUT /api/users/:id - Actualizar
- [x] DELETE /api/users/:id - Eliminar
- [x] GET /api/users/tipo/:tipoid - Por tipo
- [x] GET /api/users/paginated - Paginación
- [x] GET /api/users/stats - Estadísticas
- [x] authMiddleware en todas las rutas

---

## 🎯 Casos de Prueba Avanzados

### Actualización Múltiple:
```bash
curl -X PUT http://localhost:5000/api/users/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "nuevo@email.com",
    "password": "nuevaPass123",
    "tipousuarioid": 2
  }'
```

### Paginación con límites extremos:
```bash
# Página 1, 1 registro
curl -X GET "http://localhost:5000/api/users/paginated?page=1&limit=1" \
  -H "Authorization: Bearer TU_TOKEN_AQUI"

# Página 1, 100 registros
curl -X GET "http://localhost:5000/api/users/paginated?page=1&limit=100" \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

## 📝 Logs Esperados en Consola

```
📋 Obteniendo todos los usuarios...
✅ 5 usuarios encontrados

🔍 Buscando usuario con ID: 1
✅ Usuario encontrado: Juan Pérez

🔄 Actualizando usuario con ID: 1
✅ Usuario actualizado: nuevo@email.com

🗑️ Eliminando usuario con ID: 1
✅ Usuario eliminado: Juan Pérez

📋 Obteniendo usuarios del tipo: 1
✅ 3 usuarios encontrados del tipo 1

📄 Obteniendo usuarios paginados - Página: 1, Límite: 10
✅ 10 usuarios obtenidos de 50 totales

📊 Obteniendo estadísticas de usuarios...
```

---

## ⚠️ Errores Comunes y Soluciones

### Error: "Cannot find module 'bcryptjs'"
```bash
cd Backend
npm install bcryptjs @types/bcryptjs
```

### Error: "Database connection failed"
- Verificar variables de entorno (.env)
- Verificar que PostgreSQL esté corriendo
- Verificar credenciales

### Error: "Token expired"
- Hacer login nuevamente
- Obtener nuevo token

### Error: "Usuario no encontrado" (pero debería existir)
- Verificar que el ID sea correcto
- Verificar en la base de datos: `SELECT * FROM usuario;`

---

## 🚀 Automatización con Postman

### Importar Colección:

Crear una colección con:

1. **Variables de entorno:**
   - `base_url`: http://localhost:5000
   - `token`: (se actualiza automáticamente)

2. **Pre-request Script:**
```javascript
// Obtener token desde variable de entorno
const token = pm.environment.get('token');
pm.request.headers.add({
    key: 'Authorization',
    value: `Bearer ${token}`
});
```

3. **Tests automáticos:**
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has status success", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.status).to.eql("success");
});
```

---

## 📈 Métricas de Éxito

✅ **Todos los endpoints responden correctamente**
✅ **Validaciones funcionan (email único, IDs válidos)**
✅ **Seguridad: passwords hasheados**
✅ **Autenticación requerida en todas las rutas**
✅ **Paginación funcional**
✅ **Filtros por tipo funcionan**
✅ **Eliminación correcta**
✅ **Actualizaciones exitosas**
✅ **Logs informativos en consola**
