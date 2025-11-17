import multer from 'multer';
import path from 'path';
import fs from 'fs';

// 📁 Directorios base
const baseDir = path.join(__dirname, '../../uploads');

// ARTÍCULOS Y MATERIALES
const articleDir = path.join(baseDir, 'articles');
const materialDir = path.join(baseDir, 'materials');

// MULTIMEDIA
const multimediaDir = path.join(baseDir, 'multimedia');
const videoDir = path.join(multimediaDir, 'videos');
const imageDir = path.join(multimediaDir, 'imagenes');
const audioDir = path.join(multimediaDir, 'audios');

// Crear carpetas si no existen
[
  baseDir, articleDir, materialDir,
  multimediaDir, videoDir, imageDir, audioDir
].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// ⚙️ Configuración del almacenamiento dinámico
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const url = req.originalUrl;
    const mimeType = file.mimetype;

    // Artículos
    if (url.includes('/articles')) return cb(null, articleDir);

    // Materiales
    if (url.includes('/materials')) return cb(null, materialDir);

    // Multimedia - determinar por tipo MIME
    if (url.includes('/multimedia')) {
      if (mimeType.startsWith('video/')) return cb(null, videoDir);
      if (mimeType.startsWith('image/')) return cb(null, imageDir);
      if (mimeType.startsWith('audio/')) return cb(null, audioDir);
      // Por defecto multimedia genérico
      return cb(null, multimediaDir);
    }

    cb(new Error('Ruta no válida para subida de archivos'), '');
  },

  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const url = req.originalUrl;
    const mimeType = file.mimetype;

    // Prefijos dinámicos
    if (url.includes('/articles')) return cb(null, `article-${unique}${ext}`);
    if (url.includes('/materials')) return cb(null, `material-${unique}${ext}`);
    
    // Multimedia - prefijo según tipo MIME
    if (url.includes('/multimedia')) {
      if (mimeType.startsWith('video/')) return cb(null, `video-${unique}${ext}`);
      if (mimeType.startsWith('image/')) return cb(null, `imagen-${unique}${ext}`);
      if (mimeType.startsWith('audio/')) return cb(null, `audio-${unique}${ext}`);
      return cb(null, `multimedia-${unique}${ext}`);
    }

    cb(null, `file-${unique}${ext}`);
  }
});

// 🧠 Validación MIME según el tipo
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const url = req.originalUrl;
  const mimeType = file.mimetype;

  // ARTÍCULOS → Solo PDF
  if (url.includes('/articles')) {
    if (mimeType !== 'application/pdf') {
      return cb(new Error('Solo se permiten PDF para artículos'));
    }
    return cb(null, true);
  }

  // MATERIALES → Tipos variados
  if (url.includes('/materials')) {
    const allowed = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation'
    ];

    if (!allowed.includes(mimeType)) {
      return cb(new Error('Tipo de archivo no permitido para materiales'));
    }
    return cb(null, true);
  }

  // MULTIMEDIA → Videos, Imágenes y Audios
  if (url.includes('/multimedia')) {
    const allowedVideos = ['video/mp4', 'video/mpeg', 'video/webm', 'video/quicktime'];
    const allowedImages = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    const allowedAudios = ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/mp3'];
    
    const allAllowed = [...allowedVideos, ...allowedImages, ...allowedAudios];
    
    if (!allAllowed.includes(mimeType)) {
      return cb(new Error('Tipo de archivo multimedia no permitido. Solo videos, imágenes o audios.'));
    }
    return cb(null, true);
  }

  return cb(new Error('Tipo de archivo no permitido'));
};

// 🚀 Exportar configuración final
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB
  }
});
