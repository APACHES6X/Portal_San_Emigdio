import express from 'express';
import path from 'path';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Configurar CORS para múltiples orígenes
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:3000')
  .split(',')
  .map(origin => origin.trim());

// Middlewares
app.use(cors({
  origin: (origin, callback) => {
    // Permitir requests sin origin (como requests desde mobile apps o curl)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS policy: Origin not allowed'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(helmet());
app.use(compression());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Simple request logger (más detallado que morgan para debugging de rutas)
app.use((req, _res, next) => {
  console.log(`[REQUEST] ${req.method} ${req.originalUrl}`);
  next();
});

// Routes
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import educationRoutes from './routes/educationRoutes';
import newsRoutes from './routes/newsRoutes';
import multimediaRoutes from './routes/multimediaRoutes';
import commentRoutes from './routes/commentRoutes';
import referenceDataRoutes from './routes/referenceDataRoutes';
import { errorHandler } from './middleware/errorHandler';

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/education', educationRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/multimedia', multimediaRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/reference', referenceDataRoutes);

// Error handling
app.use(errorHandler);

// Servir archivos estáticos
app.use('/uploads', express.static(path.resolve('uploads')));

// Manejador para rutas API no encontradas — devuelve JSON en vez de página vacía
app.use('/api', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'API route not found',
    path: req.originalUrl,
    method: req.method
  });
});

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
});