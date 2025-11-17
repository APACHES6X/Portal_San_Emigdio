# 🖼️ Gestión de Imágenes del Carrusel

Este directorio contiene las imágenes que se muestran en el carrusel de la página principal.

## 📋 Cómo añadir nuevas imágenes

### 1. **Formato de nombres requerido**
- Todas las imágenes deben seguir el formato: `carousel-XX.ext`
- Donde `XX` es un número de 01 a 99 (con ceros a la izquierda)
- Extensiones soportadas: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`

### 2. **Ejemplos de nombres correctos**
```
carousel-01.png
carousel-02.jpg
carousel-03.webp
carousel-15.png
carousel-99.jpg
```

### 3. **Proceso para añadir una nueva imagen**

1. **Añade tu imagen** a esta carpeta
2. **Renombra la imagen** siguiendo el formato `carousel-XX.ext`
3. **¡Listo!** La imagen aparecerá automáticamente en el carrusel

### 4. **Orden de las imágenes**
- Las imágenes se muestran en orden numérico (01, 02, 03, etc.)
- Si hay espacios en la numeración, se saltarán automáticamente
- Ejemplo: Si tienes carousel-01.png, carousel-03.png, carousel-05.png, se mostrarán en ese orden

### 5. **Recomendaciones**
- **Tamaño**: Recomendado 1920x1080px o similar (16:9)
- **Peso**: Máximo 2MB por imagen para mejor rendimiento
- **Calidad**: Usa imágenes de alta calidad pero optimizadas
- **Contenido**: Imágenes relacionadas con el CEA San Emigdio

### 6. **Eliminar imágenes**
- Simplemente elimina el archivo de la carpeta
- El carrusel se actualizará automáticamente

## 🔧 Funciones automáticas

El sistema incluye funciones automáticas que:
- ✅ Cargarán automáticamente todas las imágenes con el formato correcto
- ✅ Las ordenarán numéricamente
- ✅ Las mostrarán en el carrusel sin necesidad de modificar código
- ✅ Saltarán números faltantes automáticamente

## 📁 Estructura actual
```
carrusel/
├── carousel-01.png
├── carousel-02.png
├── carousel-03.png
├── ...
├── carousel-14.png
└── README.md (este archivo)
```

## ⚠️ Notas importantes
- **NO** cambies el nombre de las imágenes existentes sin coordinación
- **NO** uses espacios o caracteres especiales en los nombres
- **SÍ** puedes añadir imágenes en cualquier momento
- **SÍ** puedes eliminar imágenes que ya no necesites

---
*Sistema automático de gestión de carrusel - Portal CEA San Emigdio*
