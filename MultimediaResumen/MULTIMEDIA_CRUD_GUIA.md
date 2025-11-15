# 🎬 CRUD de Multimedia - Guía de Pruebas

## 📋 Archivos Creados

### **Tipos TypeScript**
- ✅ `Frontend/src/types/multimedia.ts` - Interfaces MultimediaItem, CreateMultimediaDTO, UpdateMultimediaDTO

### **Servicio**
- ✅ `Frontend/src/services/multimediaService.ts` - CRUD completo (getAllMultimedia, getMultimediaById, createMultimedia, updateMultimedia, deleteMultimedia)

### **Componentes**
- ✅ `Frontend/src/components/multimedia/MultimediaForm.tsx` - Formulario con validación
- ✅ `Frontend/src/components/multimedia/MultimediaModal.tsx` - Modal para crear/editar

### **Página CRUD**
- ✅ `Frontend/src/pages/MultimediaPage/MultimediaPageCRUD.tsx` - Página completa con gestión
- ✅ `Frontend/src/pages/MultimediaPage/MultimediaPage.module.css` - Estilos glassmorphism

### **Rutas**
- ✅ `Frontend/src/App.tsx` - Añadida ruta `/multimedia/admin`

---

## 🚀 Cómo Probar el CRUD

### **1. Acceder a la Página**
```
http://localhost:5173/multimedia/admin
```

### **2. Crear Nuevo Multimedia**

**Pasos:**
1. Click en el botón **"Nuevo Multimedia"**
2. Rellenar el formulario:
   - **Título**: "Video Tutorial Ambiental"
   - **Descripción**: "Introducción a la conservación de ecosistemas"
   - **Tipo de Archivo**: Seleccionar "Video", "Imagen" o "Audio"
   - **Archivo**: Subir archivo (video/imagen/audio)
3. Click en **"Crear Multimedia"**

**Resultado esperado:**
- ✅ Mensaje de éxito "Archivo multimedia creado exitosamente"
- ✅ Card aparece en la grilla con preview
- ✅ Archivo almacenado en `/uploads/multimedia/{videos|imagenes|audios}/`

---

### **3. Ver Archivo**

**Pasos:**
1. En cualquier card, click en el botón **"Ver"** (ícono de ojo)

**Resultado esperado:**
- ✅ Se abre nueva pestaña con el archivo
- ✅ URL correcta: `http://localhost:3001/uploads/multimedia/videos/video-123456.mp4`

---

### **4. Editar Multimedia**

**Pasos:**
1. Click en el botón de **Editar** (ícono lápiz)
2. Modificar campos (ej: cambiar descripción)
3. Opcionalmente cambiar archivo
4. Click en **"Actualizar Multimedia"**

**Resultado esperado:**
- ✅ Mensaje "Archivo multimedia actualizado exitosamente"
- ✅ Card se actualiza con nueva información
- ✅ Si se cambió archivo, URL se actualiza

---

### **5. Eliminar Multimedia**

**Pasos:**
1. Click en el botón **Eliminar** (ícono papelera roja)
2. Confirmar en el popover "¿Estás seguro?"
3. Click en **"Sí"**

**Resultado esperado:**
- ✅ Mensaje "Archivo multimedia eliminado exitosamente"
- ✅ Card desaparece de la grilla
- ✅ Archivo eliminado del servidor

---

## 🧪 Pruebas con cURL

### **Crear Multimedia (POST)**
```bash
curl -X POST http://localhost:3001/api/multimedia \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -F "titulo=Video de Prueba" \
  -F "descripcion=Descripción de prueba" \
  -F "tipoarchivo=video" \
  -F "file=@C:/ruta/al/video.mp4"
```

### **Listar Multimedia (GET)**
```bash
curl http://localhost:3001/api/multimedia
```

### **Actualizar Multimedia (PUT)**
```bash
curl -X PUT http://localhost:3001/api/multimedia/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -F "titulo=Video Actualizado" \
  -F "descripcion=Nueva descripción" \
  -F "file=@C:/ruta/al/nuevo-video.mp4"
```

### **Eliminar Multimedia (DELETE)**
```bash
curl -X DELETE http://localhost:3001/api/multimedia/1 \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

## 🎨 Características Implementadas

### **UI/UX**
- ✅ Cards con glassmorphism effect
- ✅ Animaciones fadeIn
- ✅ Preview de imágenes en cards
- ✅ Iconos por tipo de archivo (video/imagen/audio)
- ✅ Badges de color por tipo
- ✅ Responsive design (grid adaptativo)
- ✅ Loading spinner durante carga

### **Funcionalidad**
- ✅ CRUD completo (Create, Read, Update, Delete)
- ✅ Upload de archivos multipart/form-data
- ✅ Validación de campos requeridos
- ✅ Confirmación antes de eliminar
- ✅ Mensajes de éxito/error con Ant Design
- ✅ Manejo de errores con try-catch
- ✅ Token JWT en headers

### **Backend Integration**
- ✅ Consume endpoints `/api/multimedia`
- ✅ Soporta videos, imágenes y audios
- ✅ Almacenamiento automático por tipo MIME
- ✅ URLs completas con protocolo y host

---

## 📂 Estructura de Archivos Esperada

```
uploads/
└── multimedia/
    ├── videos/
    │   └── video-1731614400000-123456789.mp4
    ├── imagenes/
    │   └── imagen-1731614400000-987654321.jpg
    └── audios/
        └── audio-1731614400000-555555555.mp3
```

---

## 🔍 Verificación de Funcionamiento

### **Checklist de Pruebas**
- [ ] Página carga sin errores
- [ ] Se listan multimedia existentes
- [ ] Modal de creación abre/cierra correctamente
- [ ] Formulario valida campos requeridos
- [ ] Upload de archivo funciona
- [ ] Card muestra preview de imagen
- [ ] Botón "Ver" abre archivo en nueva pestaña
- [ ] Edición actualiza datos correctamente
- [ ] Eliminación solicita confirmación
- [ ] Mensajes de éxito/error aparecen
- [ ] Loading spinner se muestra durante operaciones
- [ ] Token JWT se envía en headers

---

## 🐛 Troubleshooting

### **Error: "Invalid token"**
**Solución:** Asegúrate de estar logueado. El token se obtiene automáticamente de localStorage.

### **Error: "Tipo de archivo multimedia no permitido"**
**Solución:** Verifica que el archivo sea video/imagen/audio. Tipos permitidos:
- Videos: mp4, mpeg, webm, quicktime
- Imágenes: jpeg, png, webp, gif
- Audios: mp3, wav, ogg

### **Error: "No se pudieron cargar los archivos multimedia"**
**Solución:** Verifica que el backend esté corriendo en `http://localhost:3001`

### **Archivo no se muestra al hacer "Ver"**
**Solución:** 
1. Verifica que la URL sea completa: `http://localhost:3001/uploads/multimedia/videos/video-123.mp4`
2. Asegúrate que el archivo exista en el servidor
3. Verifica permisos de la carpeta `/uploads`

---

## 🎯 Próximos Pasos

- [ ] Añadir filtros por tipo (videos, imágenes, audios)
- [ ] Implementar búsqueda por título
- [ ] Añadir paginación para listas grandes
- [ ] Implementar vista previa de videos/audios en modal
- [ ] Añadir opción de "Destacar" multimedia
- [ ] Integrar con MultimediaPage principal para mostrar destacados

---

## 📞 Soporte

Si encuentras algún error:
1. Revisa la consola del navegador (F12)
2. Revisa los logs del backend
3. Verifica que todas las dependencias estén instaladas
4. Asegúrate que PostgreSQL esté corriendo

---

**¡CRUD de Multimedia listo para usar! 🎉**
