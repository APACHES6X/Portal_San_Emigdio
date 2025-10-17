# 📝 Referencia de Comandos npm - Portal CEA San Emigdio

**Guía rápida de todos los comandos npm disponibles en el proyecto**

---

## 📦 Gestión de Dependencias

### Instalar Dependencias

```bash
# Instalar todas las dependencias del package.json
npm install

# Forma alternativa (más rápida y segura)
npm ci

# Instalar una dependencia específica
npm install nombre-paquete

# Instalar como dependencia de desarrollo
npm install nombre-paquete --save-dev

# Instalar versión específica
npm install nombre-paquete@1.2.3

# Instalar la última versión
npm install nombre-paquete@latest
```

### Actualizar Dependencias

```bash
# Ver qué paquetes están desactualizados
npm outdated

# Actualizar un paquete específico
npm update nombre-paquete

# Actualizar todos los paquetes (respetando package.json)
npm update

# Actualizar npm en sí mismo
npm install -g npm@latest
```

### Desinstalar Dependencias

```bash
# Desinstalar un paquete
npm uninstall nombre-paquete

# Desinstalar y remover del package.json
npm uninstall nombre-paquete --save
```

### Limpiar y Reparar

```bash
# Limpiar caché de npm
npm cache clean --force

# Verificar y reparar npm
npm doctor

# Ver configuración actual
npm config list
```

---

## 🎨 Frontend - Scripts Disponibles

**Ubicación:** `Frontend/package.json`

### Desarrollo

```bash
# Iniciar servidor de desarrollo (hot reload)
npm run dev
# URL: http://localhost:5173/
# Cambios se reflejan automáticamente sin recargar
```

### Build y Producción

```bash
# Compilar para producción (optimizado)
npm run build
# Output: Frontend/dist/

# Preview del build de producción localmente
npm run preview
# Prueba cómo se verá en producción
```

### Calidad de Código

```bash
# Ejecutar ESLint (revisar errores de código)
npm run lint
# Revisa: sintaxis, buenas prácticas, errores

# Arreglar errores automáticamente (si es posible)
npm run lint -- --fix
```

### Testing

```bash
# Ejecutar todos los tests
npm run test

# Tests en modo watch (re-ejecuta al guardar)
npm run test -- --watch

# Tests con interfaz visual (Vitest UI)
npm run test:ui
# Abre navegador con interfaz interactiva

# Tests con reporte de coverage
npm run test:coverage
# Muestra qué porcentaje del código está testeado
```

### Dependencias Frontend Detalladas

```bash
# Ver árbol de dependencias
npm list

# Ver dependencias de un paquete específico
npm list nombre-paquete

# Ver solo dependencias de producción
npm list --production

# Ver dependencias desactualizadas
npm outdated
```

---

## ⚙️ Backend - Scripts Disponibles

**Ubicación:** `Backend/package.json`

### Desarrollo

```bash
# Iniciar servidor en modo desarrollo (auto-reload)
npm run dev
# Usa nodemon + TypeScript
# Reinicia automáticamente al guardar cambios
# URL: http://localhost:5000
```

### Build y Producción

```bash
# Compilar TypeScript a JavaScript
npm run build
# Input:  Backend/src/
# Output: Backend/dist/

# Ejecutar servidor en producción (después de build)
npm start
# Ejecuta: node dist/server.js
```

### Testing (Próximamente)

```bash
# Ejecutar tests
npm test
# (Aún no implementado - placeholder)
```

---

## 🔧 Comandos npm Útiles Generales

### Información de Paquetes

```bash
# Ver información de un paquete
npm info nombre-paquete

# Ver versiones disponibles de un paquete
npm view nombre-paquete versions

# Buscar paquetes en npm
npm search palabra-clave

# Ver documentación de un paquete (abre en navegador)
npm docs nombre-paquete

# Ver repositorio de un paquete (abre en navegador)
npm repo nombre-paquete
```

### Gestión de Scripts

```bash
# Listar todos los scripts disponibles
npm run

# Ver qué hace un script sin ejecutarlo
npm run nombre-script --dry-run
```

### Seguridad

```bash
# Auditar dependencias en busca de vulnerabilidades
npm audit

# Arreglar vulnerabilidades automáticamente
npm audit fix

# Arreglar incluso con breaking changes
npm audit fix --force
```

---

## 📊 Comandos por Situación

### 🆕 Primera Vez - Setup Inicial

```bash
# 1. Clonar repositorio
git clone <url>
cd Portal-CEA-San-Emigdio

# 2. Instalar Frontend
cd Frontend
npm ci

# 3. Instalar Backend
cd ../Backend
npm ci

# 4. Verificar instalación
cd ../Frontend
npm list --depth=0  # Ver dependencias instaladas

cd ../Backend
npm list --depth=0
```

### 🔄 Día a Día - Desarrollo Normal

```bash
# Frontend (Terminal 1)
cd Frontend
npm run dev

# Backend (Terminal 2)
cd Backend
npm run dev
```

### 🧹 Limpieza - Si hay Problemas

```bash
# 1. Borrar node_modules y lock file
rm -rf node_modules package-lock.json  # Linux/Mac
# O en Windows:
rmdir /s /q node_modules
del package-lock.json

# 2. Limpiar caché
npm cache clean --force

# 3. Reinstalar todo
npm install

# 4. Si aún hay problemas, reinstalar con legacy peer deps
npm install --legacy-peer-deps
```

### 🚀 Preparar para Producción

```bash
# Frontend
cd Frontend
npm run build
npm run preview  # Probar antes de subir

# Backend
cd Backend
npm run build
node dist/server.js  # Verificar que funciona
```

### 🔍 Debug - Investigar Problemas

```bash
# Ver qué está instalado
npm list --depth=0

# Verificar integridad de las instalaciones
npm doctor

# Ver logs detallados
npm run dev --verbose

# Verificar versiones
node --version
npm --version

# Ver configuración de npm
npm config list

# Ver dónde está instalado npm
npm root -g  # Global
npm root     # Local
```

---

## 🎯 Casos de Uso Específicos

### Añadir Nueva Librería al Frontend

```bash
cd Frontend

# Ejemplo: Añadir una librería de iconos
npm install react-icons

# Ejemplo: Añadir librería de formularios
npm install react-hook-form

# Ejemplo: Añadir librería de desarrollo
npm install --save-dev @types/react-icons
```

### Añadir Nueva Librería al Backend

```bash
cd Backend

# Ejemplo: Añadir librería de validación
npm install joi

# Ejemplo: Añadir tipos TypeScript
npm install --save-dev @types/joi
```

### Actualizar Todas las Dependencias (Cuidado)

```bash
# Ver qué se puede actualizar
npm outdated

# Actualizar respetando package.json
npm update

# Actualizar ignorando restricciones (⚠️ puede romper cosas)
npm install nombre-paquete@latest
```

### Solucionar Conflictos de Versiones

```bash
# Opción 1: Usar legacy peer deps
npm install --legacy-peer-deps

# Opción 2: Forzar instalación
npm install --force

# Opción 3: Ver qué causa el conflicto
npm explain nombre-paquete
```

---

## 🚫 Comandos que NO Debes Usar (Peligrosos)

```bash
# ❌ NO USAR - Borra TODAS las dependencias globales
npm uninstall -g

# ❌ NO USAR - Actualiza todo ignorando compatibilidad
npm update -g  # En global puede romper tu sistema

# ❌ NO USAR - Instala versión insegura conocida
npm install --unsafe-perm

# ❌ NO USAR - Publica el paquete a npm (solo para creadores de librerías)
npm publish
```

---

## 💡 Tips y Mejores Prácticas

### 1. Usar `npm ci` en lugar de `npm install`

```bash
# ✅ MEJOR (más rápido, reproducible)
npm ci

# ⚠️ NORMAL (más lento, puede variar)
npm install
```

### 2. Especificar Versiones Exactas para Producción

```bash
# En package.json, usa versiones exactas:
"dependencies": {
  "react": "19.1.1",      # ✅ Exacta (sin ^)
  "axios": "^1.12.2"      # ⚠️ Cualquier 1.x.x
}
```

### 3. Revisar Seguridad Regularmente

```bash
# Cada semana, ejecuta:
npm audit

# Si hay problemas:
npm audit fix
```

### 4. Mantener npm Actualizado

```bash
# Actualizar npm globalmente
npm install -g npm@latest

# Ver versión actual
npm --version
```

### 5. Usar Scripts Personalizados

```bash
# En package.json, puedes crear scripts custom:
"scripts": {
  "clean": "rm -rf dist",
  "prebuild": "npm run clean",
  "build": "tsc",
  "start:prod": "npm run build && npm start"
}

# Luego ejecutar:
npm run start:prod
```

---

## 📚 Recursos Adicionales

- **Documentación npm:** https://docs.npmjs.com/
- **npm Scripts:** https://docs.npmjs.com/cli/v10/using-npm/scripts
- **Semantic Versioning:** https://semver.org/
- **npm Best Practices:** https://docs.npmjs.com/misc/developers

---

## 🆘 Solución de Problemas npm

### "EACCES: permission denied"

```bash
# Nunca uses sudo con npm
# Solución: Cambiar dueño de carpeta npm
sudo chown -R $(whoami) ~/.npm
```

### "Cannot find module"

```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### "Peer dependency warnings"

```bash
# Instalar con legacy peer deps
npm install --legacy-peer-deps
```

### "npm ERR! code EINTEGRITY"

```bash
# Limpiar caché y reinstalar
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## ✅ Checklist de npm

- [ ] Node.js y npm instalados
- [ ] Versiones correctas verificadas
- [ ] `package.json` presente en Frontend y Backend
- [ ] Dependencias instaladas sin errores
- [ ] Scripts de desarrollo funcionando
- [ ] No hay vulnerabilidades críticas (`npm audit`)
- [ ] `.gitignore` incluye `node_modules/`

---

**💡 Tip Final:** Guarda este archivo como referencia y consúltalo cuando necesites un comando específico.

*Universidad del Valle - 2025*
