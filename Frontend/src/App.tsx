import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/HomePage/LandingPage'; // <-- AJUSTA ESTA RUTA SI ES NECESARIO

import Login from './pages/auth/Login';
import UserTypeSelect from './pages/auth/UserType/UserTypeSelect';
import { RegisterVisitante, RegisterEstudiante, RegisterDocente, RegisterPromotor } from './pages/auth/register';
import ForgotPassword from './pages/auth/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Profile from './pages/profile/Profile';

/* Páginas de Educación */
import EducationPage from './pages/EducationPage/EducationPage';
import Activities from './pages/EducationPage/Activities';
import Materials from './pages/EducationPage/Materials';
import ArticlesPage from './pages/ArticlesPage/ArticlesPage';
import ArticleScientifics from './pages/EducationPage/articleScientifics';
import Capacitaciones from './pages/EducationPage/Capacitaciones';

/* Páginas de Multimedia */
import MultimediaPage from './pages/MultimediaPage/MultimediaPage';
import MultimediaCrud from './pages/MultimediaPage/MultimediaCrud';
import Videos from './pages/MultimediaPage/Videos';
import VideosDashboard from './pages/MultimediaPage/VideosDashboard';
import Fotos from './pages/MultimediaPage/Fotos';
import FotosDashboard from './pages/MultimediaPage/FotosDashboard';
import Audios from './pages/MultimediaPage/Audios';
import AudiosDashboard from './pages/MultimediaPage/AudiosDashboard';

/* Páginas de Noticias */
import NoticiaPage from './pages/NoticiaPage/NoticiaPage';
import AmbientalDashboard from './pages/NoticiaPage/AmbientalDashboard';
import EventosDashboard from './pages/NoticiaPage/EventosDashboard';
import ComunidadDashboard from './pages/NoticiaPage/ComunidadDashboard';
import MetricasAmbiental from './pages/EstadisticaAmbiental/MetricasAmbiental';

import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<UserTypeSelect />} />
          <Route path="/register/visitante" element={<RegisterVisitante />} />
          <Route path="/register/estudiante" element={<RegisterEstudiante />} />
          <Route path="/register/docente" element={<RegisterDocente />} />
          <Route path="/register/promotor" element={<RegisterPromotor />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Rutas de educación */}
          <Route path="/education" element={<EducationPage />} />
          <Route path="/education/activities" element={<Activities />} />
          <Route path="/education/materials" element={<Materials />} />
          <Route path="/education/articles" element={<ArticlesPage />} />
          <Route path="/education/articuloscientificos" element={<ArticleScientifics />} />
          <Route path="/education/capacitaciones" element={<Capacitaciones />} />

          {/* Rutas de Multimedia */}
          <Route path="/multimedia" element={<MultimediaPage />} />
          <Route path="/multimedia/admin" element={<MultimediaCrud />} />
          <Route path="/multimedia/videos" element={<Videos />} />
          <Route path="/multimedia/fotos" element={<Fotos />} />
          <Route path="/multimedia/audios" element={<Audios />} /> 
          <Route path="/multimedia/fotos-dashboard" element={<FotosDashboard />} />
          <Route path="/multimedia/videos-dashboard" element={<VideosDashboard />} />
          <Route path="/multimedia/audios-dashboard" element={<AudiosDashboard />} />

          {/* Rutas de Noticias */}
          <Route path="/noticias" element={<NoticiaPage />} />
          <Route path="/noticias/ambiental-dashboard" element={<AmbientalDashboard />} />
          <Route path="/noticias/eventos-dashboard" element={<EventosDashboard />} />
          <Route path="/noticias/comunidad-dashboard" element={<ComunidadDashboard />} />

          {/* Ruta de métrica ambiental */}
          <Route path="/estadistica-ambiental/metricas" element={<MetricasAmbiental />} />

          {/* Rutas protegidas */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;