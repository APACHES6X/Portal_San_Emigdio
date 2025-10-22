# Endpoints de Educación - Portal CEA San Emigdio

## Descripción General

Los endpoints de educación proporcionan acceso completo a las funcionalidades educativas del portal, incluyendo actividades, materiales académicos, artículos científicos y capacitaciones.

**Base URL:** `/api/education`

## Autenticación

- Los endpoints de lectura (GET) son públicos
- Los endpoints de escritura (POST, PUT, DELETE) requieren autenticación mediante `authMiddleware`

---

## 🎯 ACTIVIDADES EDUCATIVAS

### Obtener todas las actividades
```http
GET /api/education/activities
```

**Respuesta:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "emoji": "🌳",
      "title": "Caminata Ecológica",
      "description": "Explora los senderos del parque...",
      "durationMinutes": 120,
      "participantsMin": 15,
      "participantsMax": 20,
      "level": "Principiante",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z",
      "isActive": true
    }
  ]
}
```

### Obtener actividad específica
```http
GET /api/education/activities/:id
```

### Crear nueva actividad
```http
POST /api/education/activities
Authorization: Bearer <token>
```

**Body:**
```json
{
  "emoji": "🌳",
  "title": "Nueva Actividad",
  "description": "Descripción de la actividad",
  "durationMinutes": 120,
  "participantsMin": 10,
  "participantsMax": 20,
  "level": "Principiante"
}
```

### Actualizar actividad
```http
PUT /api/education/activities/:id
Authorization: Bearer <token>
```

### Eliminar actividad
```http
DELETE /api/education/activities/:id
Authorization: Bearer <token>
```

---

## 📚 MATERIALES ACADÉMICOS

### Obtener todos los materiales
```http
GET /api/education/materials
```

**Query Parameters:**
- `category`: Filtrar por categoría (`Biología`, `Agricultura`, `Ecología`)

**Ejemplo:**
```http
GET /api/education/materials?category=Biología
```

### Obtener material específico
```http
GET /api/education/materials/:id
```

### Crear nuevo material
```http
POST /api/education/materials
Authorization: Bearer <token>
```

**Body:**
```json
{
  "title": "Nuevo Material",
  "description": "Descripción del material",
  "category": "Biología",
  "fileType": "PDF",
  "fileSizeMB": 2.5,
  "fileUrl": "https://ejemplo.com/archivo.pdf"
}
```

### Actualizar material
```http
PUT /api/education/materials/:id
Authorization: Bearer <token>
```

### Eliminar material
```http
DELETE /api/education/materials/:id
Authorization: Bearer <token>
```

---

## 📄 ARTÍCULOS CIENTÍFICOS

### Obtener todos los artículos
```http
GET /api/education/articles
```

**Query Parameters:**
- `year`: Filtrar por año de publicación
- `author`: Buscar por autor
- `search`: Búsqueda general en título, abstract, autores, revista y palabras clave

**Ejemplos:**
```http
GET /api/education/articles?year=2023
GET /api/education/articles?author=Dr. María
GET /api/education/articles?search=biodiversidad
```

### Obtener artículo específico
```http
GET /api/education/articles/:id
```

### Crear nuevo artículo
```http
POST /api/education/articles
Authorization: Bearer <token>
```

**Body:**
```json
{
  "title": "Nuevo Artículo Científico",
  "abstract": "Resumen del artículo...",
  "authors": ["Dr. Juan Pérez", "Dra. María García"],
  "journal": "Revista Científica",
  "year": 2024,
  "doi": "10.1000/ejemplo",
  "pdfUrl": "https://ejemplo.com/articulo.pdf",
  "keywords": ["biodiversidad", "conservación"]
}
```

### Actualizar artículo
```http
PUT /api/education/articles/:id
Authorization: Bearer <token>
```

### Eliminar artículo
```http
DELETE /api/education/articles/:id
Authorization: Bearer <token>
```

---

## 🎓 CAPACITACIONES

### Obtener todas las capacitaciones
```http
GET /api/education/trainings
```

**Query Parameters:**
- `type`: Filtrar por tipo (`Video`, `Galería`)
- `instructor`: Buscar por instructor
- `search`: Búsqueda general en título, descripción e instructor

**Ejemplos:**
```http
GET /api/education/trainings?type=Video
GET /api/education/trainings?instructor=Prof. Juan
GET /api/education/trainings?search=educación
```

### Obtener capacitación específica
```http
GET /api/education/trainings/:id
```

### Crear nueva capacitación
```http
POST /api/education/trainings
Authorization: Bearer <token>
```

**Body para Video:**
```json
{
  "emoji": "🎓",
  "title": "Nueva Capacitación",
  "description": "Descripción de la capacitación",
  "instructor": "Prof. Ejemplo",
  "durationMinutes": 60,
  "type": "Video",
  "videoUrl": "https://ejemplo.com/video.mp4"
}
```

**Body para Galería:**
```json
{
  "emoji": "📷",
  "title": "Nueva Galería",
  "description": "Descripción de la galería",
  "instructor": "Equipo Fotográfico",
  "photoCount": 50,
  "type": "Galería",
  "galleryUrls": ["https://ejemplo.com/foto1.jpg", "https://ejemplo.com/foto2.jpg"]
}
```

### Actualizar capacitación
```http
PUT /api/education/trainings/:id
Authorization: Bearer <token>
```

### Eliminar capacitación
```http
DELETE /api/education/trainings/:id
Authorization: Bearer <token>
```

---

## 📊 Códigos de Estado HTTP

- `200 OK`: Operación exitosa
- `201 Created`: Recurso creado exitosamente
- `400 Bad Request`: Datos de entrada inválidos
- `401 Unauthorized`: Token de autenticación requerido o inválido
- `404 Not Found`: Recurso no encontrado
- `500 Internal Server Error`: Error interno del servidor

## 🔒 Seguridad

- Todos los endpoints de escritura requieren autenticación
- Los datos sensibles como contraseñas nunca se devuelven en las respuestas
- Se implementa soft delete (marcado como `isActive: false`) en lugar de eliminación física

## 📝 Notas de Implementación

- Los modelos actuales utilizan arrays en memoria para simular una base de datos
- Para producción, se debe implementar conexión real a base de datos MySQL
- El esquema de base de datos está definido en `Backend/src/database/init.sql`
- Se incluyen datos de ejemplo para facilitar las pruebas

## 🚀 Próximas Funcionalidades

- Sistema de reservas para actividades
- Tracking de descargas de materiales
- Sistema de calificaciones para capacitaciones
- Notificaciones por email para nuevas publicaciones
- API de estadísticas y reportes
