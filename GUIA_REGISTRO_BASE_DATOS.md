# 🚀 GUÍA: Habilitar Registro de Usuarios en Base de Datos

## ❌ **Problema Identificado**

El backend estaba guardando usuarios en **memoria (array `users[]`)** en lugar de en **PostgreSQL**.
Esto significa que:
- Los usuarios se perdían al reiniciar el servidor
- No había persistencia real en la base de datos
- El login y registro no funcionaban correctamente

---

## ✅ **Solución Implementada**

### **Archivos Modificados:**

1. **`Backend/src/controllers/authController.ts`**
   - ✅ Función `register()` ahora inserta en PostgreSQL
   - ✅ Función `login()` ahora consulta PostgreSQL
   - ✅ Usa transacciones para garantizar integridad de datos
   - ✅ Valida email y documento duplicados

2. **`Backend/src/database/seed_initial_data.sql`** (NUEVO)
   - ✅ Script SQL con datos iniciales necesarios
   - ✅ Inserta tipos de usuario, documentos, géneros, tipos de sangre

---

## 📋 **Pasos para Activar el Registro**

### **1️⃣ Ejecutar el Script de Datos Iniciales**

Abre **pgAdmin** o tu cliente PostgreSQL y ejecuta:

```bash
cd Backend/src/database
psql -U postgres -d nombre_de_tu_base_de_datos -f seed_initial_data.sql
```

O manualmente en pgAdmin:
1. Abre `seed_initial_data.sql`
2. Copia todo el contenido
3. Pega en la ventana de Query de tu base de datos
4. Ejecuta (F5 o botón ▶️)

**Resultado esperado:**
```
✅ Datos iniciales insertados correctamente
📊 Tipos de usuario: 3
📋 Tipos de documento: 4
👥 Géneros: 5
🩸 Tipos de sangre: 8
```

---

### **2️⃣ Reiniciar el Backend**

```powershell
# Terminal en Backend/
npm run dev
```

Deberías ver:
```
✅ Conectado correctamente a PostgreSQL
🚀 Servidor corriendo en puerto 3001
```

---

### **3️⃣ Probar el Registro**

1. **Frontend**: Ir a `/register`
2. **Llenar formulario completo:**
   - **Step 1**: Nombres, Apellidos, Género, EPS, Tipo de Sangre
   - **Step 2**: Tipo Documento, Número, Fecha Nacimiento, Teléfono
   - **Step 3**: País, Departamento, Ciudad, Dirección
   - **Step 4**: Email, Contraseña, Confirmar Contraseña, Aceptar Términos

3. **Click en "Registrar"**

4. **Ver en la base de datos:**

```sql
-- Ver usuarios registrados
SELECT 
    u.usuarioid,
    u.email,
    p."Nombres",
    p."Apellidos",
    tu.nombretipo as tipo_usuario,
    u.fecharegistro
FROM usuario u
INNER JOIN persona p ON u.personaid = p.personaid
INNER JOIN tipousuario tu ON u.tipousuarioid = tu.tipousuarioid
ORDER BY u.fecharegistro DESC;
```

---

## 🗄️ **Estructura de Datos en PostgreSQL**

### **Flujo de Inserción:**

```
1. Crear PERSONA
   ↓
2. Obtener personaid
   ↓
3. Crear USUARIO (con personaid y email/password)
   ↓
4. Retornar usuarioid + token JWT
```

### **Tablas Involucradas:**

| Tabla | Campos Principales |
|-------|-------------------|
| `persona` | personaid, Nombres, Apellidos, fechanacimiento, numerodocumento |
| `usuario` | usuarioid, personaid, email, password, tipousuarioid |
| `tipousuario` | tipousuarioid, nombretipo ('visitante', 'administrador') |
| `genero` | generoid, nombregenero |
| `tipos_documento` | id, codigo ('CC', 'TI', 'CE', 'PA') |
| `tipos_sangre` | id, tipo ('A+', 'O-', etc.) |
| `ciudad` | ciudadid, nombreciudad |
| `departamento` | departamentoid, nombre |
| `pais` | paisid, nombrepais |

---

## 🔍 **Validaciones Implementadas**

### **Backend (authController.ts):**

✅ **Email duplicado**: Verifica si ya existe en la tabla `usuario`
✅ **Documento duplicado**: Verifica si ya existe en la tabla `persona`
✅ **Contraseña hasheada**: Usa bcrypt con salt de 10 rondas
✅ **Transacciones**: Si falla alguna inserción, hace ROLLBACK completo
✅ **Campos opcionales**: Maneja correctamente valores NULL
✅ **Valores por defecto**: Si no viene género/ciudad, usa valores por defecto

---

## 🐛 **Solución de Problemas Comunes**

### **Error: "El email ya está registrado"**
```sql
-- Ver emails existentes
SELECT email FROM usuario;

-- Si necesitas eliminar un email de prueba:
DELETE FROM usuario WHERE email = 'prueba@ejemplo.com';
-- No olvides eliminar también la persona asociada
DELETE FROM persona WHERE personaid = (SELECT personaid FROM usuario WHERE email = 'prueba@ejemplo.com');
```

### **Error: "Column 'tipos_documento' does not exist"**
```sql
-- Ejecutar nuevamente el script seed_initial_data.sql
-- Creará la tabla si no existe
```

### **Error: "Invalid foreign key ciudad_id"**
```sql
-- Verificar que existe al menos una ciudad
SELECT * FROM ciudad LIMIT 5;

-- Si no hay ciudades, ejecutar seed_initial_data.sql
```

### **Error: "Cannot connect to PostgreSQL"**
```bash
# Verificar que PostgreSQL está corriendo
# Windows: Services → PostgreSQL
# O abrir pgAdmin y conectar manualmente

# Verificar variables de entorno en Backend/.env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña
DB_NAME=nombre_base_datos
```

---

## 📊 **Verificar que Todo Funciona**

### **Test Completo:**

1. **Registro exitoso:**
   ```
   ✅ POST /api/auth/register
   ✅ Status 201
   ✅ Retorna { token, user }
   ✅ Usuario aparece en tabla usuario
   ✅ Persona aparece en tabla persona
   ```

2. **Login exitoso:**
   ```
   ✅ POST /api/auth/login
   ✅ Status 200
   ✅ Retorna { token, user }
   ✅ Token válido (JWT)
   ```

3. **Datos en PostgreSQL:**
   ```sql
   -- Debe retornar al menos 1 fila
   SELECT COUNT(*) FROM usuario;
   SELECT COUNT(*) FROM persona;
   ```

---

## 🎯 **Próximos Pasos**

Una vez que el registro funcione correctamente, puedes:

1. **Agregar verificación de email** (tabla `verification_codes`)
2. **Implementar recuperación de contraseña**
3. **Agregar tabla de contactos** para teléfono/dirección
4. **Crear panel de administración** para ver usuarios registrados
5. **Implementar roles y permisos** más granulares

---

## 📞 **Soporte**

Si encuentras algún error, verifica:

1. ✅ PostgreSQL está corriendo
2. ✅ Credenciales en `.env` son correctas
3. ✅ Script `seed_initial_data.sql` se ejecutó sin errores
4. ✅ Backend se reinició después de los cambios
5. ✅ No hay errores en consola del backend

**Logs útiles:**
```bash
# Backend terminal
npm run dev

# Deberías ver:
✅ Conectado correctamente a PostgreSQL
🚀 Servidor corriendo en puerto 3001

# Si hay errores, aparecerán aquí
```

---

**¡Ahora el registro de usuarios funciona completamente con persistencia en PostgreSQL!** 🎉
