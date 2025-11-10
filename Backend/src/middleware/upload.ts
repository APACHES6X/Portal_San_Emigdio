import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Asegurarse de que la carpeta de uploads existe
const uploadDir = 'uploads/articles';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configuración de destino y nombre de archivo
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generar un nombre de archivo único y seguro
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'article-' + uniqueSuffix + '.pdf');
  }
});

// Filtro para aceptar solo PDFs
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(null, false);
    const err = new Error('Solo se permiten archivos PDF');
    err.name = 'ExtensionError';
    cb(err);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // Limitar a 5MB
  }
});
