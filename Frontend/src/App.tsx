import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import LandingPage from './pages/LandingPage';
import Login from './pages/auth/Login';
import UserTypeSelect from './pages/auth/UserTypeSelect';
import RegisterVisitante from './pages/auth/register/RegisterVisitante';
import ForgotPassword from './pages/auth/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Profile from './pages/profile/Profile';
import EducationPage from './pages/EducationPage/EducationPage';
import Activities from './pages/EducationPage/Activities';
import Materials from './pages/EducationPage/Materials';
import ArticlesPage from './pages/ArticlesPage/ArticlesPage';
import MultimediaPage from './pages/MultimediaPage/MultimediaPage';
import MultimediaPageCRUD from './pages/MultimediaPage/MultimediaPageCRUD';
import Videos from './pages/MultimediaPage/Videos';
import Fotos from './pages/MultimediaPage/Fotos';
import PhotosPage from './pages/MultimediaPage/photos';
import Audios from './pages/MultimediaPage/Audios';
import NoticiaPage from './pages/NoticiaPage/NoticiaPage';
import Deshboard from './pages/Dashboard';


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
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Rutas de educación */}
          <Route path="/education" element={<EducationPage />} />
          <Route path="/education/activities" element={<Activities />} />
          <Route path="/education/materials" element={<Materials />} />
          <Route path="/education/articles" element={<ArticlesPage />} />

          {/* Rutas de Multimedia */}
          <Route path="/multimedia" element={<MultimediaPage />} />
          <Route path="/multimedia/admin" element={<MultimediaPageCRUD />} />
          <Route path="/multimedia/videos" element={<Videos />} />
          <Route path="/multimedia/fotos" element={<Fotos />} />
          <Route path="/multimedia/audios" element={<Audios />} /> 
          <Route path="/multimedia/photos" element={<PhotosPage />} />

          {/* Rutas de Noticias */}
          <Route path="/noticias" element={<NoticiaPage />} />

          {/* Rutas protegidas */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
