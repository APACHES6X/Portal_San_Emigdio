# 🚀 Guía de Instalación Completa - Portal CEA San Emigdio

**Universidad del Valle**  
**Proyecto:** Portal CEA San Emigdio  
**Fecha:** Octubre 2025  
**Versión:** 1.0.0

---

## 📋 Tabla de Contenidos

1. [Requisitos Previos](#requisitos-previos)
2. [Instalación de Herramientas Base](#instalación-de-herramientas-base)
3. [Clonación del Repositorio](#clonación-del-repositorio)
4. [Configuración del Frontend](#configuración-del-frontend)
5. [Configuración del Backend](#configuración-del-backend)
6. [Configuración de Base de Datos](#configuración-de-base-de-datos)
7. [Variables de Entorno](#variables-de-entorno)
8. [Ejecución del Proyecto](#ejecución-del-proyecto)
9. [Solución de Problemas Comunes](#solución-de-problemas-comunes)
10. [Scripts Disponibles](#scripts-disponibles)

---

## 📌 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado lo siguiente en tu computadora:

### ✅ Software Obligatorio

| Herramienta | Versión Mínima | Versión Recomendada | Descarga |
|------------|----------------|---------------------|----------|
| **Node.js** | 18.x | 20.x o superior | [nodejs.org](https://nodejs.org/) |
| **npm** | 9.x | 10.x o superior | (viene con Node.js) |
| **Git** | 2.30+ | Última versión | [git-scm.com](https://git-scm.com/) |
| **PostgreSQL** | 14.x | 16.x o superior | [postgresql.org](https://www.postgresql.org/) |
| **VS Code** | - | Última versión | [code.visualstudio.com](https://code.visualstudio.com/) |

### 🔍 Verificar Instalaciones

Abre tu terminal (PowerShell en Windows, Terminal en Mac/Linux) y ejecuta:

```bash
# Verificar Node.js
node --version
# Debe mostrar: v20.x.x o superior

# Verificar npm
npm --version
# Debe mostrar: 10.x.x o superior

# Verificar Git
git --version
# Debe mostrar: git version 2.x.x

# Verificar PostgreSQL
psql --version
# Debe mostrar: psql (PostgreSQL) 16.x
```

**⚠️ IMPORTANTE:** Si algún comando no funciona, necesitas instalar esa herramienta primero.

---

## 🔧 Instalación de Herramientas Base

### 1. Instalar Node.js (Si no lo tienes)

#### Windows:
1. Descarga el instalador desde [nodejs.org](https://nodejs.org/)
2. Ejecuta el instalador `.msi`
3. Sigue el asistente (acepta todas las opciones por defecto)
4. **Reinicia tu computadora** después de la instalación

#### Mac:
```bash
# Usando Homebrew (recomendado)
brew install node

# O descarga el instalador desde nodejs.org
```

#### Linux (Ubuntu/Debian):
```bash
# Usando NodeSource
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. Instalar Git (Si no lo tienes)

#### Windows:
1. Descarga desde [git-scm.com](https://git-scm.com/)
2. Ejecuta el instalador
3. Acepta las opciones por defecto

#### Mac:
```bash
# Git ya viene instalado, pero puedes actualizarlo con:
brew install git
```

#### Linux:
```bash
sudo apt-get update
sudo apt-get install git
```

### 3. Instalar PostgreSQL (Si no lo tienes)

#### Windows:
1. Descarga desde [postgresql.org/download/windows](https://www.postgresql.org/download/windows/)
2. Ejecuta el instalador
3. **Anota la contraseña del usuario `postgres`** (la necesitarás después)
4. Puerto por defecto: `5432`

#### Mac:
```bash
brew install postgresql@16
brew services start postgresql@16
```

#### Linux:
```bash
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

---

## 📥 Clonación del Repositorio

### Opción 1: Clonar desde GitHub (Recomendado)

```bash
# 1. Navega a la carpeta donde quieres el proyecto
cd ~/Documentos  # En Windows: cd C:\Users\TuUsuario\Documents

# 2. Clona el repositorio
git clone https://github.com/APACHES6X/Portal-CEA-San-Emigdio.git

# 3. Entra a la carpeta del proyecto
cd Portal-CEA-San-Emigdio
```

### Opción 2: Si tienes el proyecto en un USB o carpeta compartida

```bash
# Simplemente copia la carpeta completa a tu computadora
# Luego abre la terminal en esa ubicación
cd ruta/a/Portal-CEA-San-Emigdio
```

---

## 🎨 Configuración del Frontend

### Paso 1: Navegar a la carpeta Frontend

```bash
cd Frontend
```

### Paso 2: Instalar Dependencias

```bash
# Limpiar caché de npm (previene errores)
npm cache clean --force

# Instalar todas las dependencias
npm install

# O si prefieres usar npm ci (más rápido y seguro)
npm ci
```

**⏱️ Tiempo estimado:** 2-5 minutos dependiendo de tu conexión a internet.

### Paso 3: Verificar que se instalaron correctamente

```bash
# Este comando debe mostrar "node_modules" sin errores
ls node_modules # En Windows: dir node_modules
```

### 📦 Dependencias del Frontend

#### **Producción (Dependencies)**

| Paquete | Versión | Descripción |
|---------|---------|-------------|
| **react** | ^19.1.1 | Librería principal de React |
| **react-dom** | ^19.1.1 | React para el DOM |
| **react-router-dom** | ^6.14.1 | Navegación entre páginas |
| **axios** | ^1.12.2 | Cliente HTTP para llamadas a API |
| **framer-motion** | ^12.23.24 | Animaciones avanzadas |
| **lucide-react** | ^0.544.0 | Librería de iconos SVG |
| **zod** | ^4.1.12 | Validación de esquemas TypeScript |
| **@mui/material** | ^7.3.4 | Componentes UI de Material Design |
| **@mui/icons-material** | ^7.3.4 | Iconos de Material UI |
| **@emotion/react** | ^11.14.0 | Librería CSS-in-JS (requerida por MUI) |
| **@emotion/styled** | ^11.14.1 | Styled components con Emotion |
| **styled-components** | ^5.3.11 | CSS-in-JS alternativo |

#### **Desarrollo (DevDependencies)**

| Paquete | Versión | Descripción |
|---------|---------|-------------|
| **vite** | ^7.1.9 | Build tool ultrarrápido |
| **typescript** | ^5.9.3 | TypeScript compiler |
| **@vitejs/plugin-react** | ^5.0.4 | Plugin de Vite para React |
| **tailwindcss** | ^3.4.1 | Framework CSS utility-first |
| **postcss** | ^8.4.31 | Procesador CSS |
| **autoprefixer** | ^10.4.16 | Añade prefijos CSS automáticos |
| **eslint** | ^9.36.0 | Linter de código |
| **vitest** | ^3.2.4 | Framework de testing |
| **@testing-library/react** | ^16.3.0 | Testing utilities para React |
| **@testing-library/jest-dom** | ^6.9.1 | Matchers personalizados para Jest |
| **@testing-library/user-event** | ^14.6.1 | Simulación de eventos de usuario |
| **jsdom** | ^27.0.0 | Implementación del DOM para testing |
| **@types/react** | ^19.2.2 | Tipos TypeScript para React |
| **@types/react-dom** | ^19.2.1 | Tipos TypeScript para React DOM |
| **@types/node** | ^20.19.19 | Tipos TypeScript para Node.js |

---

## ⚙️ Configuración del Backend

### Paso 1: Navegar a la carpeta Backend

```bash
# Si estás en Frontend, regresa a la raíz
cd ..

# Entra a Backend
cd Backend
```

### Paso 2: Instalar Dependencias

```bash
# Limpiar caché
npm cache clean --force

# Instalar dependencias
npm install

# O usando npm ci
npm ci
```

**⏱️ Tiempo estimado:** 1-3 minutos.

### 📦 Dependencias del Backend

#### **Producción (Dependencies)**

| Paquete | Versión | Descripción |
|---------|---------|-------------|
| **express** | ^5.1.0 | Framework web para Node.js |
| **pg** | ^8.16.3 | Cliente PostgreSQL para Node.js |
| **dotenv** | ^17.2.3 | Cargar variables de entorno desde .env |
| **cors** | ^2.8.5 | Middleware para habilitar CORS |
| **helmet** | ^8.1.0 | Middleware de seguridad HTTP |
| **bcryptjs** | ^3.0.2 | Hashing de contraseñas |
| **jsonwebtoken** | ^9.0.2 | Generación y verificación de JWT |
| **express-validator** | ^7.2.1 | Validación y sanitización de datos |
| **express-rate-limit** | ^8.1.0 | Limitador de tasa de peticiones |
| **morgan** | ^1.10.1 | Logger de peticiones HTTP |
| **compression** | ^1.8.1 | Compresión de respuestas HTTP |
| **cookie-parser** | ^1.4.7 | Parser de cookies |
| **nodemailer** | ^7.0.6 | Envío de emails |
| **otp-generator** | ^4.0.1 | Generador de códigos OTP |

#### **Desarrollo (DevDependencies)**

| Paquete | Versión | Descripción |
|---------|---------|-------------|
| **typescript** | ^5.9.3 | TypeScript compiler |
| **nodemon** | ^3.1.10 | Auto-restart del servidor en desarrollo |
| **@types/express** | ^5.0.3 | Tipos TypeScript para Express |
| **@types/node** | ^24.7.0 | Tipos TypeScript para Node.js |
| **@types/bcryptjs** | ^2.4.6 | Tipos TypeScript para bcryptjs |
| **@types/cors** | ^2.8.19 | Tipos TypeScript para cors |
| **@types/compression** | ^1.8.1 | Tipos TypeScript para compression |
| **@types/cookie-parser** | ^1.4.9 | Tipos TypeScript para cookie-parser |
| **@types/jsonwebtoken** | ^9.0.10 | Tipos TypeScript para jsonwebtoken |
| **@types/morgan** | ^1.9.10 | Tipos TypeScript para morgan |
| **@types/nodemailer** | ^7.0.2 | Tipos TypeScript para nodemailer |

---

## 🗄️ Configuración de Base de Datos

### Paso 1: Crear la Base de Datos

#### Windows (pgAdmin 4 - GUI):

1. Abre **pgAdmin 4**
2. Conéctate al servidor local con tu contraseña
3. Click derecho en **Databases** → **Create** → **Database**
4. Nombre: `portal_cea_db`
5. Owner: `postgres`
6. Click en **Save**

#### Mac/Linux (Terminal):

```bash
# Conectarse a PostgreSQL
psql -U postgres

# Dentro de psql, ejecuta:
CREATE DATABASE portal_cea_db;

# Verificar que se creó
\l

# Salir de psql
\q
```

### Paso 2: Ejecutar el Script de Inicialización

```bash
# Opción 1: Desde la terminal (recomendado)
psql -U postgres -d portal_cea_db -f Backend/src/database/init.sql

# Opción 2: Desde pgAdmin
# 1. Abre el archivo Backend/src/database/init.sql
# 2. Copia todo el contenido
# 3. En pgAdmin: Query Tool → Pegar → Ejecutar (F5)
```

### Paso 3: Verificar las Tablas

```bash
# Conectarse a la base de datos
psql -U postgres -d portal_cea_db

# Listar todas las tablas
\dt

# Deberías ver:
# - users
# - verification_codes
# (y otras tablas del proyecto)

# Salir
\q
```

---

## 🔐 Variables de Entorno

### Frontend (.env)

Crea un archivo `.env` en la carpeta `Frontend`:

```bash
cd Frontend
```

Crea el archivo `.env` (puedes usar VS Code o cualquier editor de texto):

```env
# API Backend URL
VITE_API_URL=http://localhost:5000/api

# Entorno
VITE_ENV=development

# Debug Mode
VITE_DEBUG=true
```

**💡 Nota:** Las variables en Vite DEBEN empezar con `VITE_`

### Backend (.env)

Crea un archivo `.env` en la carpeta `Backend`:

```bash
cd ../Backend
```

Crea el archivo `.env`:

```env
# ============================================
# SERVER CONFIGURATION / CONFIGURACIÓN DEL SERVIDOR
# ============================================
PORT=5000
NODE_ENV=development

# ============================================
# DATABASE CONFIGURATION / CONFIGURACIÓN DE BASE DE DATOS
# ============================================
DB_HOST=localhost
DB_PORT=5432
DB_NAME=portal_cea_db
DB_USER=postgres
DB_PASSWORD=tu_contraseña_aqui  # ⚠️ CAMBIAR POR TU CONTRASEÑA

# ============================================
# JWT CONFIGURATION / CONFIGURACIÓN JWT
# ============================================
JWT_SECRET=tu_super_secreto_seguro_aqui_cambiar_en_produccion_2025
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=otro_secreto_diferente_para_refresh_token_2025
JWT_REFRESH_EXPIRES_IN=30d

# ============================================
# EMAIL CONFIGURATION / CONFIGURACIÓN DE EMAIL
# ============================================
# Para Gmail (desarrollo)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=tu_correo@gmail.com  # ⚠️ CAMBIAR
EMAIL_PASSWORD=tu_app_password_aqui  # ⚠️ CAMBIAR (App Password de Gmail)
EMAIL_FROM=noreply@portalcea.com

# ============================================
# SECURITY / SEGURIDAD
# ============================================
# CORS Origins (separados por comas)
CORS_ORIGIN=http://localhost:5173,http://localhost:5174

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100

# ============================================
# OTP CONFIGURATION / CONFIGURACIÓN OTP
# ============================================
OTP_LENGTH=6
OTP_EXPIRES_IN=10  # minutos
```

**🔒 IMPORTANTE - Seguridad:**
- ⚠️ **NUNCA** subas el archivo `.env` a GitHub
- ⚠️ Cambia `JWT_SECRET` por algo único y seguro
- ⚠️ Usa una contraseña de aplicación para Gmail (no tu contraseña personal)

### Cómo obtener una App Password de Gmail:

1. Ve a tu cuenta de Google: https://myaccount.google.com/
2. Seguridad → Verificación en 2 pasos (debe estar activada)
3. Contraseñas de aplicaciones
4. Selecciona "Otra (nombre personalizado)" → "Portal CEA"
5. Copia la contraseña de 16 caracteres generada
6. Úsala en `EMAIL_PASSWORD`

---

## 🚀 Ejecución del Proyecto

### Opción 1: Ejecutar Todo Manualmente (Recomendado para aprender)

#### Terminal 1 - Backend:

```bash
# Navega a Backend
cd Backend

# Ejecutar en modo desarrollo (con auto-reload)
npm run dev

# ✅ Deberías ver:
# [nodemon] starting `ts-node src/server.ts`
# 🚀 Server running on port 5000
# 📊 Database connected successfully
```

#### Terminal 2 - Frontend:

```bash
# Navega a Frontend (desde la raíz)
cd Frontend

# Ejecutar en modo desarrollo
npm run dev

# ✅ Deberías ver:
# VITE v7.1.9  ready in 1234 ms
# ➜  Local:   http://localhost:5173/
# ➜  Network: use --host to expose
```

### Opción 2: Script Único (Próximamente)

Puedes crear un script que ejecute ambos simultáneamente, pero por ahora es mejor hacerlo manual para entender el flujo.

---

## 🔧 Solución de Problemas Comunes

### ❌ Error: "npm: command not found"

**Problema:** Node.js no está instalado o no está en el PATH.

**Solución:**
```bash
# Reinstala Node.js desde nodejs.org
# Reinicia tu computadora después de instalar
# Verifica: node --version && npm --version
```

### ❌ Error: "EACCES: permission denied"

**Problema:** Permisos insuficientes en Windows.

**Solución:**
```powershell
# Ejecuta PowerShell como Administrador y ejecuta:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# O instala las dependencias con:
npm install --legacy-peer-deps
```

### ❌ Error: "Cannot find module 'typescript'"

**Problema:** Las dependencias no se instalaron correctamente.

**Solución:**
```bash
# Borra node_modules y package-lock.json
rm -rf node_modules package-lock.json  # En Windows: rmdir /s node_modules & del package-lock.json

# Reinstala
npm install
```

### ❌ Error: "Port 5000 is already in use"

**Problema:** El puerto está ocupado por otro proceso.

**Solución Windows:**
```powershell
# Encuentra el proceso usando el puerto
netstat -ano | findstr :5000

# Mata el proceso (reemplaza PID con el número mostrado)
taskkill /PID <PID> /F

# O cambia el puerto en Backend/.env
PORT=5001
```

**Solución Mac/Linux:**
```bash
# Encuentra el proceso
lsof -i :5000

# Mata el proceso
kill -9 <PID>
```

### ❌ Error: "Database connection failed"

**Problema:** PostgreSQL no está corriendo o las credenciales son incorrectas.

**Solución:**

**Windows:**
```powershell
# Abre "Servicios" (services.msc)
# Busca "postgresql-x64-16" (o tu versión)
# Click derecho → Iniciar

# O desde terminal:
pg_ctl -D "C:\Program Files\PostgreSQL\16\data" start
```

**Mac:**
```bash
brew services start postgresql@16
```

**Linux:**
```bash
sudo systemctl start postgresql
sudo systemctl enable postgresql  # Para que inicie automáticamente
```

Luego verifica las credenciales en `Backend/.env`:
```bash
# Prueba la conexión:
psql -U postgres -d portal_cea_db
```

### ❌ Error: "Cannot GET /"

**Problema:** La ruta no existe o React Router no está configurado.

**Solución:**
- Verifica que estás accediendo a `http://localhost:5173/`
- Asegúrate de que el Frontend esté corriendo
- Limpia el caché del navegador (Ctrl + Shift + R)

### ❌ Error: "CORS policy blocked"

**Problema:** El backend rechaza peticiones del frontend.

**Solución:**
Verifica `Backend/.env`:
```env
CORS_ORIGIN=http://localhost:5173
```

Y que el código en `Backend/src/server.ts` tenga:
```typescript
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(','),
  credentials: true
}));
```

---

## 📜 Scripts Disponibles

### Frontend (`Frontend/package.json`)

```bash
# Desarrollo (con hot reload)
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting (revisar código)
npm run lint

# Tests unitarios
npm run test

# Tests con interfaz visual
npm run test:ui

# Tests con coverage
npm run test:coverage
```

### Backend (`Backend/package.json`)

```bash
# Desarrollo (con auto-reload)
npm run dev

# Build TypeScript a JavaScript
npm run build

# Producción (después de build)
npm start

# Tests (próximamente)
npm test
```

---

## 📚 Recursos Adicionales

### Documentación Oficial

- **React:** https://react.dev/
- **Vite:** https://vitejs.dev/
- **Express:** https://expressjs.com/
- **PostgreSQL:** https://www.postgresql.org/docs/
- **TypeScript:** https://www.typescriptlang.org/docs/
- **Tailwind CSS:** https://tailwindcss.com/docs

### Tutoriales Recomendados

- **React 19:** https://react.dev/learn
- **TypeScript Basics:** https://www.typescriptlang.org/docs/handbook/intro.html
- **Node.js + Express:** https://expressjs.com/en/starter/installing.html

---

## ✅ Checklist de Instalación

Marca cada paso conforme lo completes:

- [ ] Node.js instalado y verificado
- [ ] Git instalado y verificado
- [ ] PostgreSQL instalado y corriendo
- [ ] Repositorio clonado
- [ ] Dependencias Frontend instaladas
- [ ] Dependencias Backend instaladas
- [ ] Base de datos creada
- [ ] Script `init.sql` ejecutado
- [ ] Archivo `.env` Frontend creado
- [ ] Archivo `.env` Backend creado
- [ ] Backend corriendo sin errores
- [ ] Frontend corriendo sin errores
- [ ] Puedes acceder a http://localhost:5173/
- [ ] API responde en http://localhost:5000/api

---

## 🆘 Soporte

Si tienes problemas que no están en esta guía:

1. **Revisa los logs:** Lee los mensajes de error completos
2. **Pregunta al equipo:** Usa el grupo de WhatsApp/Discord
3. **Busca en Google:** Copia el error exacto y busca
4. **Stack Overflow:** Probablemente alguien ya tuvo ese error

**Comandos útiles para debug:**

```bash
# Ver versiones instaladas
node --version
npm --version
git --version
psql --version

# Ver qué está corriendo en un puerto
netstat -ano | findstr :5000  # Windows
lsof -i :5000  # Mac/Linux

# Ver logs de npm
npm config list
npm doctor
```

---

## 📝 Notas Finales

### Para Windows:

- Usa **PowerShell** como administrador si tienes problemas de permisos
- Considera usar **Windows Terminal** (más moderno)
- Si usas **Git Bash**, algunos comandos pueden cambiar

### Para Mac:

- Usa **Terminal** o **iTerm2**
- Considera instalar **Homebrew** para facilitar instalaciones: `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`

### Para Linux:

- Los comandos mostrados son para **Ubuntu/Debian**
- Para **Fedora/RHEL**, usa `dnf` en lugar de `apt-get`
- Para **Arch**, usa `pacman`

---

## 🎓 Consejos para el Equipo

1. **Comuniquen errores:** Si encuentran un error, compártanlo con el equipo
2. **Actualicen esta guía:** Si encuentran una solución nueva, añádanla
3. **No modifiquen `.env`:** Cada uno debe crear su propio `.env` con sus credenciales
4. **Usen Git correctamente:**
   ```bash
   git pull origin main  # Antes de empezar a trabajar
   git add .
   git commit -m "Descripción clara del cambio"
   git push origin main
   ```
5. **Hagan backup:** De vez en cuando respalden su carpeta del proyecto

---

## 📅 Historial de Cambios

| Fecha | Versión | Cambios |
|-------|---------|---------|
| 15/10/2025 | 1.0.0 | Documentación inicial completa |

---

**¡Éxito en el desarrollo del proyecto! 🚀🎓**

*Universidad del Valle - 2025*
