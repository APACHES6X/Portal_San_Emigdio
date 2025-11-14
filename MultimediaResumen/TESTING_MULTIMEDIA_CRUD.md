# 🧪 TESTING RÁPIDO - CRUD Multimedia

## ⚡ Inicio Rápido (5 minutos)

### **1. Iniciar Backend**
```powershell
cd Backend
npm run dev
```
✅ Debe correr en: `http://localhost:3001`

### **2. Iniciar Frontend**
```powershell
cd Frontend
npm run dev
```
✅ Debe correr en: `http://localhost:5173`

### **3. Login**
```
http://localhost:5173/login
```
- Email: `test@example.com` (o el que tengas registrado)
- Password: tu contraseña

### **4. Navegar al CRUD**
```
http://localhost:5173/multimedia/admin
```

---

## ✅ PRUEBAS BÁSICAS (10 minutos)

### **Test 1: Listar Multimedia (GET)**
- [ ] La página carga sin errores
- [ ] Se muestra la grilla de cards
- [ ] Aparece el botón "Nuevo Multimedia"
- [ ] Si hay datos, se muestran correctamente

**Esperado:** Grid responsivo con cards glassmorphism

---

### **Test 2: Crear Video (POST)**
1. Click **"Nuevo Multimedia"**
2. Rellenar:
   - Título: `Video Tutorial Conservación`
   - Descripción: `Introducción a la conservación de bosques`
   - Tipo: `Video`
   - Archivo: Subir cualquier `.mp4`
3. Click **"Crear Multimedia"**

**Esperado:**
- ✅ Modal se cierra
- ✅ Mensaje verde "Archivo multimedia creado exitosamente"
- ✅ Nuevo card aparece con ícono de video
- ✅ Badge rojo "VIDEO"

**Verificar en Backend:**
```powershell
ls Backend/uploads/multimedia/videos/
```
Debe aparecer: `video-[timestamp]-[random].mp4`

---

### **Test 3: Crear Imagen (POST)**
1. Click **"Nuevo Multimedia"**
2. Rellenar:
   - Título: `Foto Biodiversidad`
   - Descripción: `Flora del parque San Emigdio`
   - Tipo: `Imagen`
   - Archivo: Subir cualquier `.jpg` o `.png`
3. Click **"Crear Multimedia"**

**Esperado:**
- ✅ Card con preview de la imagen
- ✅ Badge verde "IMAGEN"
- ✅ Imagen visible en card

**Verificar en Backend:**
```powershell
ls Backend/uploads/multimedia/imagenes/
```
Debe aparecer: `imagen-[timestamp]-[random].jpg`

---

### **Test 4: Crear Audio (POST)**
1. Click **"Nuevo Multimedia"**
2. Rellenar:
   - Título: `Sonidos del Bosque`
   - Descripción: `Grabación de aves nativas`
   - Tipo: `Audio`
   - Archivo: Subir cualquier `.mp3`
3. Click **"Crear Multimedia"**

**Esperado:**
- ✅ Card con ícono de audio (bocina)
- ✅ Badge azul "AUDIO"

**Verificar en Backend:**
```powershell
ls Backend/uploads/multimedia/audios/
```
Debe aparecer: `audio-[timestamp]-[random].mp3`

---

### **Test 5: Ver Archivo (GET by ID)**
1. En cualquier card, click botón **"Ver"** (ícono ojo)

**Esperado:**
- ✅ Nueva pestaña se abre
- ✅ URL es: `http://localhost:3001/uploads/multimedia/{tipo}/{archivo}`
- ✅ Archivo se descarga o reproduce

---

### **Test 6: Editar (PUT)**
1. En cualquier card, click **ícono lápiz**
2. Cambiar título a: `[EDITADO] Título Anterior`
3. Cambiar descripción
4. Click **"Actualizar Multimedia"**

**Esperado:**
- ✅ Modal se cierra
- ✅ Mensaje "Archivo multimedia actualizado exitosamente"
- ✅ Card se actualiza con nuevo título

---

### **Test 7: Editar con nuevo archivo (PUT)**
1. Click **ícono lápiz**
2. Cambiar archivo (subir nuevo)
3. Click **"Actualizar Multimedia"**

**Esperado:**
- ✅ Archivo anterior se reemplaza
- ✅ URL se actualiza
- ✅ Al hacer "Ver", se muestra el nuevo archivo

---

### **Test 8: Eliminar (DELETE)**
1. En cualquier card, click **ícono papelera roja**
2. Aparece popover "¿Estás seguro de eliminar este archivo?"
3. Click **"Sí"**

**Esperado:**
- ✅ Card desaparece
- ✅ Mensaje "Archivo multimedia eliminado exitosamente"

**Verificar en Backend:**
El archivo debe haberse eliminado de `/uploads/multimedia/{tipo}/`

---

## 🐛 VERIFICACIÓN DE ERRORES

### **Test 9: Validación de campos**
1. Click "Nuevo Multimedia"
2. Dejar campos vacíos
3. Click "Crear Multimedia"

**Esperado:**
- ✅ Aparecen mensajes de validación en rojo
- ✅ No se envía request al backend

---

### **Test 10: Token expirado**
1. Eliminar token manualmente:
   ```javascript
   // En DevTools Console (F12)
   localStorage.removeItem('token');
   localStorage.removeItem('user');
   ```
2. Intentar crear multimedia

**Esperado:**
- ✅ Error 401 "Invalid token"
- ✅ Usuario es redirigido a login

---

## 📊 VERIFICACIÓN EN BASE DE DATOS

### **Consultar tabla multimedia:**
```sql
SELECT * FROM multimedia ORDER BY fechasubida DESC LIMIT 10;
```

**Verificar:**
- ✅ `multimediaid` auto-incrementado
- ✅ `titulo` correcto
- ✅ `descripcion` correcta
- ✅ `tipoarchivo` es 'video', 'imagen' o 'audio'
- ✅ `urlarchivo` tiene formato completo: `http://localhost:3001/uploads/multimedia/{tipo}/{archivo}`
- ✅ `fechasubida` es timestamp actual
- ✅ `usuarioid` es tu ID de usuario

---

## 🔍 INSPECCIÓN DE REQUESTS

### **Abrir DevTools (F12) → Network Tab**

**Al crear multimedia, verificar:**
```
Request URL: http://localhost:3001/api/multimedia
Request Method: POST
Content-Type: multipart/form-data; boundary=----WebKitFormBoundary...
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Form Data:
  titulo: "Video Tutorial Conservación"
  descripcion: "Introducción a la conservación de bosques"
  tipoarchivo: "video"
  file: (binary)
```

**Response esperado:**
```json
{
  "status": "success",
  "message": "Multimedia creada exitosamente",
  "data": {
    "id": 1,
    "userId": 5,
    "titulo": "Video Tutorial Conservación",
    "descripcion": "Introducción a la conservación de bosques",
    "tipoarchivo": "video",
    "urlarchivo": "http://localhost:3001/uploads/multimedia/videos/video-1731614400000-123456789.mp4",
    "fechasubida": "2024-11-14T..."
  }
}
```

---

## ✅ CHECKLIST FINAL

### **Frontend**
- [ ] Página carga sin errores TypeScript
- [ ] Navbar se muestra correctamente
- [ ] Grid es responsive (prueba en mobile)
- [ ] Cards tienen glassmorphism effect
- [ ] Hover effect funciona
- [ ] Loading spinner aparece durante operaciones
- [ ] Mensajes de Ant Design funcionan

### **Backend**
- [ ] Servidor corriendo sin errores
- [ ] Endpoints responden correctamente
- [ ] Archivos se almacenan en carpetas correctas
- [ ] URLs generadas son completas
- [ ] MIME types se detectan correctamente

### **Integración**
- [ ] Token JWT se envía automáticamente
- [ ] Respuestas se manejan correctamente
- [ ] Errores se capturan y muestran
- [ ] Reload de lista después de operaciones

### **Base de Datos**
- [ ] Registros se insertan correctamente
- [ ] Actualizaciones funcionan
- [ ] Eliminaciones funcionan
- [ ] Foreign keys (usuarioid) correctos

---

## 🎯 RESULTADO ESPERADO

Al final de todas las pruebas deberías tener:

```
uploads/multimedia/
├── videos/
│   ├── video-1731614400000-111111111.mp4
│   └── video-1731614400000-222222222.mp4
├── imagenes/
│   ├── imagen-1731614400000-333333333.jpg
│   └── imagen-1731614400000-444444444.png
└── audios/
    └── audio-1731614400000-555555555.mp3
```

Y en la base de datos:
```sql
multimediaid | usuarioid | titulo                      | tipoarchivo | urlarchivo
-------------+-----------+-----------------------------+-------------+-----------
1            | 5         | Video Tutorial Conservación | video       | http://...
2            | 5         | Foto Biodiversidad          | imagen      | http://...
3            | 5         | Sonidos del Bosque          | audio       | http://...
```

---

## 🚀 TODO FUNCIONANDO ✅

Si todas las pruebas pasan:
- ✅ CRUD está 100% funcional
- ✅ Backend integrado correctamente
- ✅ Frontend optimizado
- ✅ Listo para producción (con ajustes de seguridad)

---

**Tiempo estimado de testing completo: 15-20 minutos**

**¡Disfruta tu CRUD de Multimedia profesional! 🎉**
