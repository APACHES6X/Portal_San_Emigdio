# 🔧 Solución de Problemas - Portal CEA San Emigdio

**Guía completa para resolver errores comunes del proyecto**

---

## 📋 Índice de Problemas

1. [Problemas de Instalación](#problemas-de-instalación)
2. [Problemas de Node.js y npm](#problemas-de-nodejs-y-npm)
3. [Problemas de Base de Datos](#problemas-de-base-de-datos)
4. [Problemas del Backend](#problemas-del-backend)
5. [Problemas del Frontend](#problemas-del-frontend)
6. [Problemas de CORS](#problemas-de-cors)
7. [Problemas de Autenticación](#problemas-de-autenticación)
8. [Problemas de Git](#problemas-de-git)
9. [Problemas de Performance](#problemas-de-performance)
10. [Problemas de Windows Específicos](#problemas-de-windows-específicos)

---

## 🔴 Problemas de Instalación

### ❌ Error: "npm: command not found"

**Síntomas:**
```bash
npm: command not found
# O
'npm' is not recognized as an internal or external command
```

**Causas:**
- Node.js no está instalado
- Node.js instalado pero no en el PATH

**Solución:**

1. **Instalar Node.js:**
   ```bash
   # Descarga desde: https://nodejs.org/
   # Versión LTS recomendada (v20.x)
   ```

2. **Verificar instalación:**
   ```bash
   node --version
   npm --version
   ```

3. **Si está instalado pero no se reconoce:**
   - Windows: Reiniciar computadora
   - Mac/Linux: Añadir a PATH en `~/.bashrc` o `~/.zshrc`
   ```bash
   export PATH=$PATH:/usr/local/bin
   ```

---

### ❌ Error: "EACCES: permission denied"

**Síntomas:**
```bash
npm ERR! code EACCES
npm ERR! syscall access
npm ERR! path /usr/local/lib/node_modules
npm ERR! errno -13
```

**Causa:**
Permisos insuficientes para escribir en carpetas de npm

**Solución (NUNCA USES SUDO):**

**Linux/Mac:**
```bash
# Cambiar dueño de la carpeta npm global
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules

# O configurar npm para usar carpeta en tu home
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

**Windows:**
```powershell
# Ejecutar PowerShell como Administrador
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

### ❌ Error: "Cannot find module 'nombre-modulo'"

**Síntomas:**
```bash
Error: Cannot find module 'express'
Error: Cannot find module 'react'
```

**Causas:**
- Dependencias no instaladas
- `node_modules` corrupto
- `package-lock.json` desincronizado

**Solución:**

```bash
# 1. Borrar todo y reinstalar
rm -rf node_modules package-lock.json

# Windows:
# rmdir /s /q node_modules
# del package-lock.json

# 2. Limpiar caché
npm cache clean --force

# 3. Reinstalar
npm install

# 4. Si persiste, usar legacy peer deps
npm install --legacy-peer-deps
```

---

## 🟡 Problemas de Node.js y npm

### ❌ Error: "npm ERR! code EINTEGRITY"

**Síntomas:**
```bash
npm ERR! code EINTEGRITY
npm ERR! Verification failed while extracting
```

**Causa:**
Caché de npm corrupto

**Solución:**
```bash
# 1. Limpiar caché forzadamente
npm cache clean --force

# 2. Verificar caché
npm cache verify

# 3. Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

---

### ❌ Error: "Peer dependency warnings"

**Síntomas:**
```bash
npm WARN ERESOLVE overriding peer dependency
npm WARN Could not resolve dependency:
npm WARN peer react@"^18.0.0" from react-router-dom@6.14.1
```

**Causa:**
Conflictos de versiones entre dependencias

**Solución:**

```bash
# Opción 1: Instalar con legacy peer deps (recomendado)
npm install --legacy-peer-deps

# Opción 2: Forzar instalación (solo si opción 1 no funciona)
npm install --force

# Opción 3: Actualizar dependencias conflictivas
npm update nombre-paquete
```

---

### ❌ Error: "npm ERR! Maximum call stack size exceeded"

**Síntomas:**
```bash
RangeError: Maximum call stack size exceeded
```

**Causa:**
Dependencias circulares o caché corrupto

**Solución:**
```bash
# 1. Aumentar límite de memoria de Node.js
export NODE_OPTIONS="--max-old-space-size=4096"

# Windows:
# set NODE_OPTIONS=--max-old-space-size=4096

# 2. Limpiar e instalar
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 🔵 Problemas de Base de Datos

### ❌ Error: "database 'portal_cea_db' does not exist"

**Síntomas:**
```bash
error: database "portal_cea_db" does not exist
```

**Causa:**
Base de datos no creada

**Solución:**

**Método 1 - Terminal:**
```bash
# Conectarse a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE portal_cea_db;

# Verificar
\l

# Salir
\q
```

**Método 2 - pgAdmin:**
1. Abrir pgAdmin 4
2. Click derecho en "Databases"
3. Create → Database
4. Name: `portal_cea_db`
5. Save

---

### ❌ Error: "password authentication failed for user 'postgres'"

**Síntomas:**
```bash
error: password authentication failed for user "postgres"
FATAL: password authentication failed for user "postgres"
```

**Causa:**
Contraseña incorrecta en `.env` o usuario no existe

**Solución:**

1. **Verificar contraseña en `Backend/.env`:**
   ```env
   DB_USER=postgres
   DB_PASSWORD=tu_contraseña_correcta  # ⚠️ VERIFICAR
   ```

2. **Resetear contraseña de PostgreSQL (si la olvidaste):**

   **Windows:**
   ```powershell
   # Abrir pg_hba.conf
   # Ubicación: C:\Program Files\PostgreSQL\16\data\pg_hba.conf
   
   # Cambiar línea de:
   # host all all 127.0.0.1/32 md5
   # A:
   # host all all 127.0.0.1/32 trust
   
   # Reiniciar servicio PostgreSQL
   # services.msc → postgresql-x64-16 → Restart
   
   # Conectarse sin contraseña
   psql -U postgres
   
   # Cambiar contraseña
   ALTER USER postgres WITH PASSWORD 'nueva_contraseña';
   
   # Revertir pg_hba.conf a 'md5'
   # Reiniciar PostgreSQL nuevamente
   ```

   **Mac/Linux:**
   ```bash
   # Cambiar a usuario postgres
   sudo -u postgres psql
   
   # Cambiar contraseña
   ALTER USER postgres WITH PASSWORD 'nueva_contraseña';
   
   # Salir
   \q
   ```

---

### ❌ Error: "relation 'users' does not exist"

**Síntomas:**
```bash
error: relation "users" does not exist
```

**Causa:**
Tablas no creadas (script `init.sql` no ejecutado)

**Solución:**
```bash
# Ejecutar script de inicialización
psql -U postgres -d portal_cea_db -f Backend/src/database/init.sql

# Verificar que se crearon las tablas
psql -U postgres -d portal_cea_db
\dt
# Debe mostrar: users, verification_codes, etc.
\q
```

---

### ❌ Error: "PostgreSQL is not running"

**Síntomas:**
```bash
could not connect to server: Connection refused
Is the server running on host "localhost" and accepting TCP/IP connections on port 5432?
```

**Causa:**
Servicio PostgreSQL detenido

**Solución:**

**Windows:**
```powershell
# Método 1: Servicios GUI
# Win + R → services.msc
# Buscar "postgresql-x64-16"
# Click derecho → Iniciar

# Método 2: Terminal (PowerShell como Admin)
net start postgresql-x64-16
```

**Mac:**
```bash
# Iniciar servicio
brew services start postgresql@16

# Verificar estado
brew services list
```

**Linux:**
```bash
# Iniciar servicio
sudo systemctl start postgresql

# Habilitar inicio automático
sudo systemctl enable postgresql

# Verificar estado
sudo systemctl status postgresql
```

---

## 🟢 Problemas del Backend

### ❌ Error: "Port 5000 is already in use"

**Síntomas:**
```bash
Error: listen EADDRINUSE: address already in use :::5000
```

**Causa:**
Otro proceso usando el puerto 5000

**Solución:**

**Windows:**
```powershell
# 1. Encontrar proceso usando el puerto
netstat -ano | findstr :5000

# 2. Copiar el PID (última columna)
# 3. Matar el proceso
taskkill /PID <PID> /F

# Ejemplo:
# netstat -ano | findstr :5000
#   TCP    0.0.0.0:5000    0.0.0.0:0    LISTENING    12345
# taskkill /PID 12345 /F
```

**Mac/Linux:**
```bash
# 1. Encontrar proceso
lsof -i :5000

# 2. Matar proceso (reemplaza PID)
kill -9 <PID>

# Método alternativo (mata todos en puerto 5000)
npx kill-port 5000
```

**Solución Alternativa - Cambiar Puerto:**
```env
# Backend/.env
PORT=5001  # O cualquier puerto disponible
```

Luego actualizar Frontend:
```env
# Frontend/.env
VITE_API_URL=http://localhost:5001/api
```

---

### ❌ Error: "JWT_SECRET is not defined"

**Síntomas:**
```bash
TypeError: Cannot read property 'JWT_SECRET' of undefined
Error: JWT_SECRET environment variable is required
```

**Causa:**
Archivo `.env` no existe o variable no definida

**Solución:**

1. **Verificar que `.env` existe en Backend:**
   ```bash
   ls Backend/.env  # Debe existir
   ```

2. **Verificar contenido de `.env`:**
   ```env
   JWT_SECRET=tu_secreto_aqui_cambiar_por_algo_seguro
   JWT_EXPIRES_IN=7d
   ```

3. **Verificar que se está cargando:**
   ```typescript
   // Backend/src/server.ts
   import dotenv from 'dotenv';
   dotenv.config(); // ✅ Debe estar al inicio
   ```

4. **Reiniciar Backend:**
   ```bash
   # Ctrl + C para detener
   npm run dev
   ```

---

### ❌ Error: "Failed to send email"

**Síntomas:**
```bash
Error: Invalid login: 535-5.7.8 Username and Password not accepted
Error: Connection timeout
```

**Causas:**
- Credenciales de email incorrectas
- No estás usando App Password de Gmail
- Firewall bloqueando puerto 587

**Solución:**

1. **Generar App Password de Gmail:**
   - Ve a: https://myaccount.google.com/security
   - Verificación en 2 pasos → Activar (si no está)
   - Contraseñas de aplicaciones
   - Selecciona "Correo" y "Windows/Mac/Linux"
   - Genera y copia la contraseña de 16 caracteres

2. **Actualizar `.env`:**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_SECURE=false
   EMAIL_USER=tu_correo@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx  # App Password (sin espacios)
   ```

3. **Verificar firewall:**
   ```bash
   # Permitir puerto 587 saliente
   # Windows: Firewall → Regla de salida → Puerto 587
   ```

---

## 🟣 Problemas del Frontend

### ❌ Error: "Cannot GET /"

**Síntomas:**
Navegador muestra "Cannot GET /" o página en blanco

**Causas:**
- Frontend no está corriendo
- Ruta incorrecta
- React Router mal configurado

**Solución:**

1. **Verificar que Frontend está corriendo:**
   ```bash
   cd Frontend
   npm run dev
   # Debe mostrar: Local: http://localhost:5173/
   ```

2. **Verificar URL:**
   - Debe ser `http://localhost:5173/` (no 5000)
   - Verificar puerto en consola de Vite

3. **Limpiar caché del navegador:**
   - Windows: Ctrl + Shift + R
   - Mac: Cmd + Shift + R

4. **Verificar React Router:**
   ```tsx
   // Frontend/src/main.tsx debe tener:
   import { BrowserRouter } from 'react-router-dom';
   
   <BrowserRouter>
     <App />
   </BrowserRouter>
   ```

---

### ❌ Error: "Module not found: Can't resolve 'tailwindcss'"

**Síntomas:**
```bash
Module not found: Error: Can't resolve 'tailwindcss'
```

**Causa:**
Tailwind no instalado o mal configurado

**Solución:**
```bash
# 1. Verificar instalación
npm list tailwindcss

# 2. Si no está, instalar
npm install -D tailwindcss postcss autoprefixer

# 3. Generar configuración
npx tailwindcss init -p

# 4. Verificar tailwind.config.js
# Debe tener:
content: [
  "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}",
],

# 5. Verificar index.css
# Debe tener:
@tailwind base;
@tailwind components;
@tailwind utilities;

# 6. Reiniciar dev server
npm run dev
```

---

### ❌ Error: "Failed to fetch"

**Síntomas:**
```bash
TypeError: Failed to fetch
Network error occurred
```

**Causas:**
- Backend no está corriendo
- URL de API incorrecta
- CORS bloqueando peticiones

**Solución:**

1. **Verificar Backend:**
   ```bash
   # Debe estar corriendo en http://localhost:5000
   cd Backend
   npm run dev
   ```

2. **Verificar `.env` del Frontend:**
   ```env
   VITE_API_URL=http://localhost:5000/api  # ✅ Verificar URL
   ```

3. **Verificar en código:**
   ```typescript
   // Frontend/src/services/api.ts
   const API_URL = import.meta.env.VITE_API_URL;
   console.log('API URL:', API_URL); // Debug
   ```

4. **Verificar CORS (ver sección CORS más abajo)**

---

## 🔴 Problemas de CORS

### ❌ Error: "CORS policy: No 'Access-Control-Allow-Origin' header"

**Síntomas:**
```bash
Access to fetch at 'http://localhost:5000/api/auth/login' from origin 'http://localhost:5173' 
has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present
```

**Causa:**
Backend no permite peticiones del Frontend

**Solución Completa:**

1. **Verificar `Backend/.env`:**
   ```env
   CORS_ORIGIN=http://localhost:5173
   # O múltiples orígenes:
   CORS_ORIGIN=http://localhost:5173,http://localhost:5174
   ```

2. **Verificar configuración CORS en Backend:**
   ```typescript
   // Backend/src/server.ts
   import cors from 'cors';
   
   app.use(cors({
     origin: process.env.CORS_ORIGIN?.split(',') || 'http://localhost:5173',
     credentials: true,
     methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
     allowedHeaders: ['Content-Type', 'Authorization']
   }));
   ```

3. **Reiniciar Backend:**
   ```bash
   # Ctrl + C para detener
   npm run dev
   ```

4. **Verificar puerto del Frontend:**
   ```bash
   # En la consola de Vite debe decir:
   # Local: http://localhost:5173/
   # Si es otro puerto, actualizar CORS_ORIGIN
   ```

---

## 🟡 Problemas de Autenticación

### ❌ Error: "Token expired" o "Invalid token"

**Síntomas:**
```bash
JsonWebTokenError: invalid token
TokenExpiredError: jwt expired
```

**Solución:**

1. **Limpiar localStorage:**
   ```javascript
   // En consola del navegador (F12):
   localStorage.clear();
   sessionStorage.clear();
   // Recargar página
   ```

2. **Verificar JWT_SECRET:**
   ```env
   # Backend/.env - Debe ser el mismo siempre
   JWT_SECRET=tu_secreto_aqui
   ```

3. **Verificar expiración:**
   ```env
   # Backend/.env
   JWT_EXPIRES_IN=7d  # 7 días
   ```

---

### ❌ Error: "Password hash mismatch"

**Síntomas:**
Login falla con "Contraseña incorrecta" incluso siendo correcta

**Causa:**
Contraseña no hasheada correctamente o bcrypt mal configurado

**Solución:**

1. **Verificar bcrypt instalado:**
   ```bash
   npm list bcryptjs
   ```

2. **Verificar hashing en registro:**
   ```typescript
   // Backend/src/controllers/authController.ts
   import bcrypt from 'bcryptjs';
   
   const saltRounds = 10;
   const hashedPassword = await bcrypt.hash(password, saltRounds);
   ```

3. **Verificar comparación en login:**
   ```typescript
   const isValidPassword = await bcrypt.compare(password, user.password_hash);
   ```

4. **Resetear contraseña del usuario (en psql):**
   ```sql
   -- Contraseña en texto plano: "password123"
   -- Hash generado con bcrypt
   UPDATE users 
   SET password_hash = '$2a$10$ejemplo_de_hash_aqui'
   WHERE email = 'usuario@ejemplo.com';
   ```

---

## 🟢 Problemas de Git

### ❌ Error: "fatal: not a git repository"

**Síntomas:**
```bash
fatal: not a git repository (or any of the parent directories): .git
```

**Solución:**
```bash
# Inicializar repositorio Git
git init

# O clonar desde repositorio remoto
git clone https://github.com/APACHES6X/Portal-CEA-San-Emigdio.git
```

---

### ❌ Error: "Your local changes would be overwritten by merge"

**Síntomas:**
```bash
error: Your local changes to the following files would be overwritten by merge:
  Frontend/package.json
Please commit your changes or stash them before you merge.
```

**Solución:**

**Opción 1 - Guardar cambios:**
```bash
# Guardar cambios temporalmente
git stash

# Actualizar
git pull origin main

# Recuperar cambios
git stash pop
```

**Opción 2 - Descartar cambios locales:**
```bash
# ⚠️ CUIDADO: Esto borra tus cambios
git checkout .
git pull origin main
```

**Opción 3 - Commit primero:**
```bash
git add .
git commit -m "Mi trabajo en progreso"
git pull origin main
```

---

### ❌ Error: "Merge conflict"

**Síntomas:**
```bash
CONFLICT (content): Merge conflict in Frontend/src/App.tsx
Automatic merge failed; fix conflicts and then commit the result.
```

**Solución:**

1. **Ver archivos en conflicto:**
   ```bash
   git status
   ```

2. **Abrir archivo en conflicto:**
   ```typescript
   <<<<<<< HEAD
   // Tu código local
   const API_URL = 'http://localhost:5000';
   =======
   // Código del repositorio remoto
   const API_URL = 'http://production.com';
   >>>>>>> branch-name
   ```

3. **Decidir qué código mantener:**
   ```typescript
   // Elimina los marcadores y deja el código que quieres
   const API_URL = 'http://localhost:5000';
   ```

4. **Marcar como resuelto:**
   ```bash
   git add .
   git commit -m "Resolved merge conflict"
   git push origin main
   ```

---

## 🔵 Problemas de Performance

### ❌ Frontend lento o se congela

**Síntomas:**
- Página tarda en cargar
- Animaciones lagueadas
- Console.log mostrando re-renders excesivos

**Soluciones:**

1. **Verificar re-renders innecesarios:**
   ```typescript
   // Usar React.memo para componentes costosos
   import React from 'react';
   export default React.memo(ComponenteCostoso);
   ```

2. **Usar useMemo y useCallback:**
   ```typescript
   const dataCostosa = useMemo(() => {
     return calcularAlgoComplejo(props.data);
   }, [props.data]);
   
   const handleClick = useCallback(() => {
     doSomething();
   }, [dependency]);
   ```

3. **Lazy loading de componentes:**
   ```typescript
   const Dashboard = lazy(() => import('./pages/Dashboard'));
   ```

4. **Build de producción para testing:**
   ```bash
   npm run build
   npm run preview
   # Es mucho más rápido que dev mode
   ```

---

### ❌ Backend lento o timeout

**Síntomas:**
- Peticiones tardan >5 segundos
- Timeout errors en Frontend

**Soluciones:**

1. **Añadir índices a base de datos:**
   ```sql
   CREATE INDEX idx_users_email ON users(email);
   CREATE INDEX idx_verification_codes_user_id ON verification_codes(user_id);
   ```

2. **Optimizar queries:**
   ```typescript
   // ❌ MAL: Select *
   const users = await db.query('SELECT * FROM users');
   
   // ✅ BIEN: Select solo lo necesario
   const users = await db.query('SELECT id, name, email FROM users WHERE active = true');
   ```

3. **Añadir caching:**
   ```typescript
   // Usar redis o cache en memoria para datos frecuentes
   ```

4. **Incrementar límites de conexión:**
   ```typescript
   // Backend DB config
   const pool = new Pool({
     max: 20, // Incrementar pool size
     idleTimeoutMillis: 30000,
     connectionTimeoutMillis: 2000,
   });
   ```

---

## 🟣 Problemas de Windows Específicos

### ❌ Error: "'\r': command not found"

**Síntomas:**
```bash
bash: $'\r': command not found
```

**Causa:**
Archivos con line endings de Windows (CRLF) en lugar de Unix (LF)

**Solución:**

1. **Configurar Git globalmente:**
   ```bash
   git config --global core.autocrlf true
   ```

2. **Convertir archivos existentes:**
   ```bash
   # Instalar dos2unix
   npm install -g dos2unix
   
   # Convertir archivo
   dos2unix nombre-archivo.sh
   ```

3. **VS Code - Configurar automáticamente:**
   ```json
   // .vscode/settings.json
   {
     "files.eol": "\n"
   }
   ```

---

### ❌ Error: "PowerShell execution policy"

**Síntomas:**
```powershell
cannot be loaded because running scripts is disabled on this system
```

**Solución:**
```powershell
# Ejecutar PowerShell como Administrador
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Verificar
Get-ExecutionPolicy
# Debe mostrar: RemoteSigned
```

---

### ❌ Problemas con rutas largas de Windows

**Síntomas:**
```bash
ENAMETOOLONG: name too long
```

**Solución:**

1. **Habilitar rutas largas en Windows:**
   ```powershell
   # PowerShell como Admin
   New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" `
   -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force
   ```

2. **Reiniciar computadora**

3. **Mover proyecto a carpeta más cerca de la raíz:**
   ```bash
   # En lugar de:
   C:\Users\Usuario\Documents\Universidad\Proyectos\Portal-CEA-San-Emigdio
   
   # Mejor:
   C:\dev\Portal-CEA
   ```

---

## 🆘 Comandos de Emergencia

### Reset Total del Proyecto

```bash
# ⚠️ CUIDADO: Esto borra TODO
# Hacer backup antes

# 1. Borrar dependencias
rm -rf Frontend/node_modules Frontend/package-lock.json
rm -rf Backend/node_modules Backend/package-lock.json

# 2. Limpiar caché
npm cache clean --force

# 3. Reinstalar todo
cd Frontend
npm ci
cd ../Backend
npm ci

# 4. Verificar base de datos
psql -U postgres -d portal_cea_db -c "\dt"

# 5. Recrear .env si es necesario
# Ver GUIA_INSTALACION_COMPLETA.md
```

---

### Logs y Debug

```bash
# Ver logs del Backend en tiempo real
npm run dev 2>&1 | tee backend.log

# Ver qué está escuchando en puertos
netstat -ano | findstr :5000  # Windows
lsof -i :5000  # Mac/Linux

# Verificar procesos de Node
ps aux | grep node  # Mac/Linux
tasklist | findstr node  # Windows

# Matar todos los procesos de Node
pkill node  # Mac/Linux
taskkill /IM node.exe /F  # Windows
```

---

## 📝 Checklist de Troubleshooting

Cuando tengas un error, revisa en orden:

1. [ ] ¿Está en esta guía de problemas comunes?
2. [ ] ¿Node.js y npm funcionan? (`node --version`)
3. [ ] ¿PostgreSQL está corriendo?
4. [ ] ¿Las dependencias están instaladas? (`node_modules` existe)
5. [ ] ¿Los archivos `.env` existen y están bien configurados?
6. [ ] ¿Backend está corriendo sin errores?
7. [ ] ¿Frontend está corriendo en el puerto correcto?
8. [ ] ¿Revisaste los logs completos del error?
9. [ ] ¿Probaste reiniciar todo?
10. [ ] ¿Buscaste el error exacto en Google?

---

## 🎓 Para Pedir Ayuda al Equipo

Cuando pidas ayuda, proporciona:

```markdown
**Problema:**
[Descripción breve del error]

**Lo que intenté:**
1. [Paso 1]
2. [Paso 2]

**Logs completos:**
```
[Pegar error completo aquí]
```

**Mi entorno:**
- OS: Windows 11 / Mac / Linux
- Node: v20.10.0
- npm: v10.2.3
- PostgreSQL: v16.1

**Archivos relevantes:**
[Compartir código si es necesario]
```

---

**¡Ánimo! La mayoría de errores ya están resueltos en esta guía. 💪**

*Universidad del Valle - 2025*
