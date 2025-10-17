# ⚡ Guía Rápida - Portal CEA San Emigdio

**Para ver la guía completa:** `GUIA_INSTALACION_COMPLETA.md`

---

## 🚀 Inicio Rápido (5 minutos)

### 1️⃣ Verificar que tienes todo instalado

```bash
node --version    # Debe ser v18+ (recomendado v20+)
npm --version     # Debe ser v9+ (recomendado v10+)
git --version     # Cualquier versión 2.x
psql --version    # Debe ser v14+ (recomendado v16+)
```

**¿Falta algo?** Ve a `GUIA_INSTALACION_COMPLETA.md` sección "Instalación de Herramientas Base"

---

### 2️⃣ Clonar e Instalar

```bash
# Clonar repositorio
git clone https://github.com/APACHES6X/Portal-CEA-San-Emigdio.git
cd Portal-CEA-San-Emigdio

# Instalar Frontend
cd Frontend
npm install

# Instalar Backend
cd ../Backend
npm install
```

---

### 3️⃣ Configurar Base de Datos

```bash
# Crear base de datos
psql -U postgres
CREATE DATABASE portal_cea_db;
\q

# Ejecutar script de inicialización
psql -U postgres -d portal_cea_db -f Backend/src/database/init.sql
```

---

### 4️⃣ Configurar Variables de Entorno

**Frontend/.env:**
```env
VITE_API_URL=http://localhost:5000/api
VITE_ENV=development
```

**Backend/.env:**
```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=portal_cea_db
DB_USER=postgres
DB_PASSWORD=tu_contraseña  # ⚠️ CAMBIAR

JWT_SECRET=cambiar_esto_por_algo_seguro
JWT_EXPIRES_IN=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu_correo@gmail.com  # ⚠️ CAMBIAR
EMAIL_PASSWORD=tu_app_password   # ⚠️ CAMBIAR

CORS_ORIGIN=http://localhost:5173
```

---

### 5️⃣ Ejecutar el Proyecto

**Terminal 1 - Backend:**
```bash
cd Backend
npm run dev
# ✅ Debe decir: "Server running on port 5000"
```

**Terminal 2 - Frontend:**
```bash
cd Frontend
npm run dev
# ✅ Debe decir: "Local: http://localhost:5173/"
```

**🎉 ¡Listo!** Abre http://localhost:5173/ en tu navegador

---

## 📦 Dependencias Principales

### Frontend (React + Vite + TypeScript)

```json
{
  "react": "^19.1.1",
  "react-router-dom": "^6.14.1",
  "axios": "^1.12.2",
  "framer-motion": "^12.23.24",
  "lucide-react": "^0.544.0",
  "zod": "^4.1.12",
  "@mui/material": "^7.3.4",
  "vite": "^7.1.9",
  "typescript": "^5.9.3",
  "tailwindcss": "^3.4.1"
}
```

### Backend (Node.js + Express + PostgreSQL)

```json
{
  "express": "^5.1.0",
  "pg": "^8.16.3",
  "bcryptjs": "^3.0.2",
  "jsonwebtoken": "^9.0.2",
  "dotenv": "^17.2.3",
  "cors": "^2.8.5",
  "helmet": "^8.1.0",
  "typescript": "^5.9.3",
  "nodemon": "^3.1.10"
}
```

---

## 🔧 Comandos Útiles

### Frontend
```bash
npm run dev        # Desarrollo (hot reload)
npm run build      # Build producción
npm run preview    # Preview del build
npm run lint       # Verificar código
npm run test       # Ejecutar tests
```

### Backend
```bash
npm run dev        # Desarrollo (auto-reload)
npm run build      # Compilar TypeScript
npm start          # Producción
```

### Git
```bash
git pull origin main        # Actualizar código
git add .                   # Añadir cambios
git commit -m "mensaje"     # Guardar cambios
git push origin main        # Subir cambios
```

---

## ❌ Errores Comunes (Soluciones Rápidas)

### "npm: command not found"
```bash
# Instala Node.js desde: https://nodejs.org/
# Reinicia tu computadora
```

### "Port 5000 is already in use"
```bash
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

### "Database connection failed"
```bash
# Verifica que PostgreSQL esté corriendo
# Windows: services.msc → postgresql-x64-16 → Iniciar
# Mac: brew services start postgresql@16
# Linux: sudo systemctl start postgresql

# Verifica credenciales en Backend/.env
```

### "CORS policy blocked"
```bash
# Verifica Backend/.env:
CORS_ORIGIN=http://localhost:5173
```

### "Cannot find module"
```bash
# Reinstala dependencias:
rm -rf node_modules package-lock.json
npm install
```

---

## 📁 Estructura del Proyecto

```
Portal-CEA-San-Emigdio/
├── Frontend/
│   ├── src/
│   │   ├── components/      # Componentes React reutilizables
│   │   ├── pages/          # Páginas de la aplicación
│   │   ├── styles/         # Archivos CSS
│   │   ├── services/       # Llamadas a API
│   │   ├── contexts/       # Context API de React
│   │   ├── hooks/          # Custom hooks
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utilidades
│   ├── public/             # Assets estáticos
│   ├── .env                # Variables de entorno (crear)
│   └── package.json        # Dependencias Frontend
│
├── Backend/
│   ├── src/
│   │   ├── controllers/    # Lógica de controladores
│   │   ├── routes/         # Rutas de API
│   │   ├── models/         # Modelos de datos
│   │   ├── middleware/     # Middleware Express
│   │   ├── database/       # Configuración DB
│   │   └── server.ts       # Archivo principal
│   ├── .env                # Variables de entorno (crear)
│   └── package.json        # Dependencias Backend
│
├── GUIA_INSTALACION_COMPLETA.md  # Guía detallada
├── GUIA_RAPIDA.md                # Esta guía
└── README.md                     # Información del proyecto
```

---

## 🔐 Seguridad

### ⚠️ NUNCA SUBAS A GITHUB:
- `.env` (Frontend y Backend)
- `node_modules/`
- Contraseñas o API keys
- Datos sensibles

### ✅ SIEMPRE USA:
- `.gitignore` (ya está configurado)
- Variables de entorno para secretos
- Contraseñas de aplicación (no contraseñas personales)

---

## 🆘 ¿Necesitas Ayuda?

1. **Guía Completa:** Lee `GUIA_INSTALACION_COMPLETA.md`
2. **Logs:** Lee los mensajes de error completos
3. **Equipo:** Pregunta en el grupo
4. **Google:** Busca el error exacto
5. **Debug:**
   ```bash
   npm doctor          # Verifica npm
   npm config list     # Ver configuración npm
   ```

---

## 📝 Checklist Mínimo

- [ ] Node.js instalado (v18+)
- [ ] PostgreSQL corriendo
- [ ] Base de datos `portal_cea_db` creada
- [ ] Dependencias instaladas (Frontend y Backend)
- [ ] Archivos `.env` creados y configurados
- [ ] Backend corriendo en http://localhost:5000
- [ ] Frontend corriendo en http://localhost:5173

---

## 🎓 Tips para el Equipo

1. **Antes de trabajar:** `git pull origin main`
2. **Después de trabajar:** 
   ```bash
   git add .
   git commit -m "Descripción clara"
   git push origin main
   ```
3. **Si hay conflictos:** Comunica con el equipo antes de resolver
4. **Mantén tu rama actualizada:** Pull frecuentemente

---

## 📚 Enlaces Útiles

- **React Docs:** https://react.dev/
- **Express Docs:** https://expressjs.com/
- **PostgreSQL Docs:** https://www.postgresql.org/docs/
- **TypeScript Handbook:** https://www.typescriptlang.org/docs/

---

**¡Éxito! 🚀**

*Si necesitas más detalles, consulta `GUIA_INSTALACION_COMPLETA.md`*
