import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, LogIn, UserPlus } from 'lucide-react';
import logoSanEmigdio from '../assets/images/Logo_San_Emigdio.png';
import Button from '../components/ui/Button';
import Navbar from '../components/layout/Navbar';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  // Scroll to top cuando se carga la página
  useEffect(() => {
    // Scroll inmediato
    window.scrollTo(0, 0);
    
    // Scroll suave después de un pequeño delay
    const timer = setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    }, 100);

    // Limpiar timer
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen overflow-y-auto">
      <Navbar onLogin={() => navigate('/login')} />
      
      {/* Hero Section */}
      <section className="pt-20 pb-app-3xl">
        <div className="container mx-auto px-app-md py-app-2xl">
          <div className="max-w-4xl mx-auto text-center">
            <div className="app-glass-card app-card-entrance p-app-3xl">
              <img
                src={logoSanEmigdio}
                alt="Logo San Emigdio"
                className="w-32 h-32 mx-auto mb-app-lg object-contain filter drop-shadow-sm transition-transform duration-app-base hover:scale-105"
                width={128}
                height={128}
              />
              <h1 className="text-app-3xl md:text-app-4xl font-app-bold text-text-primary mb-app-md app-title-with-accent">
                Bienvenido al Portal CEA San Emigdio
              </h1>
              <p className="text-app-xl font-app-medium text-text-secondary mb-app-3xl">
                Centro de Educación Ambiental y Conservación
              </p>
              <Button
                onClick={() => navigate('/login')}
                variant="hero"
                size="xl"
                leftIcon={<LogIn size={20} />}
                rightIcon={<ArrowRight size={20} />}
                className="shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40"
              >
                Iniciar Sesión
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-app-3xl">
        <div className="container mx-auto px-app-md">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-app-2xl md:text-app-3xl font-app-bold text-text-primary text-center mb-app-3xl">
              Nuestros Servicios
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-app-lg">
              {/* Educación */}
              <div className="app-glass-card p-app-xl app-card-entrance">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-app-lg mx-auto mb-app-md flex items-center justify-center">
                    <span className="text-2xl">📚</span>
                  </div>
                  <h3 className="text-app-lg font-app-semibold text-text-primary mb-app-sm">
                    Educación Ambiental
                  </h3>
                  <p className="text-app-sm text-text-secondary">
                    Actividades, material académico y capacitaciones para el cuidado del medio ambiente.
                  </p>
                </div>
              </div>

              {/* Multimedia */}
              <div className="app-glass-card p-app-xl app-card-entrance">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-app-lg mx-auto mb-app-md flex items-center justify-center">
                    <span className="text-2xl">🎥</span>
                  </div>
                  <h3 className="text-app-lg font-app-semibold text-text-primary mb-app-sm">
                    Multimedia
                  </h3>
                  <p className="text-app-sm text-text-secondary">
                    Videos, fotos y audios sobre la biodiversidad y conservación del parque.
                  </p>
                </div>
              </div>

              {/* Noticias */}
              <div className="app-glass-card p-app-xl app-card-entrance">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-app-lg mx-auto mb-app-md flex items-center justify-center">
                    <span className="text-2xl">📰</span>
                  </div>
                  <h3 className="text-app-lg font-app-semibold text-text-primary mb-app-sm">
                    Noticias
                  </h3>
                  <p className="text-app-sm text-text-secondary">
                    Mantente informado sobre las últimas novedades del parque y el medio ambiente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-app-3xl">
        <div className="container mx-auto px-app-md">
          <div className="max-w-4xl mx-auto text-center">
            <div className="app-glass-card p-app-3xl app-card-entrance">
              <h2 className="text-app-2xl md:text-app-3xl font-app-bold text-text-primary mb-app-md">
                Únete a Nuestra Comunidad
              </h2>
              <p className="text-app-lg text-text-secondary mb-app-2xl">
                Forma parte del cambio hacia un futuro más sostenible y consciente con el medio ambiente.
              </p>
              <div className="flex flex-col sm:flex-row gap-app-lg justify-center">
                <Button
                  onClick={() => navigate('/login')}
                  variant="hero"
                  size="lg"
                  leftIcon={<LogIn size={18} />}
                  rightIcon={<ArrowRight size={18} />}
                  className="shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35"
                >
                  Iniciar Sesión
                </Button>
                <Button
                  onClick={() => navigate('/register')}
                  variant="hero-outline"
                  size="lg"
                  leftIcon={<UserPlus size={18} />}
                  rightIcon={<ArrowRight size={18} />}
                  className="shadow-md hover:shadow-lg"
                >
                  Registrarse
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;