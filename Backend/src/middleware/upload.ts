import multer from 'multer';
import path from 'path';
import fs from 'fs';

// 📁 Directorios base
const baseDir = path.join(__dirname, '../../uploads');
const articleDir = path.join(baseDir, 'articles');
const materialDir = path.join(baseDir, 'materials');

// Crear carpetas si no existen
[baseDir, articleDir, materialDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// ⚙️ Configuración del almacenamiento dinámico
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Si la ruta contiene 'materials', guarda en /uploads/materials
    const isMaterial = req.originalUrl.includes('/materials');
    const folder = isMaterial ? materialDir : articleDir;
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname).toLowerCase();
    const isMaterial = req.originalUrl.includes('/materials');
    const prefix = isMaterial ? 'material' : 'article';
    cb(null, `${prefix}-${uniqueSuffix}${ext}`);
  }
});

// 🧠 Filtro de tipo de archivo (dependiendo del endpoint)
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const isMaterial = req.originalUrl.includes('/materials');

  // Para artículos: solo PDFs
  if (!isMaterial && file.mimetype !== 'application/pdf') {
    const err = new Error('Solo se permiten archivos PDF para artículos');
    (err as any).name = 'ExtensionError';
    return cb(err);
  }

  // Para materiales: tipos más amplios
  const allowedForMaterials = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
  ];

  if (isMaterial && !allowedForMaterials.includes(file.mimetype)) {
    const err = new Error('Tipo de archivo no permitido para materiales');
    (err as any).name = 'ExtensionError';
    return cb(err);
  }

  cb(null, true);
};

// 🚀 Exportar configuración final
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB máximo
  }
});
