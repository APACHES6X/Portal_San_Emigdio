import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, LogIn, UserPlus, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';
import logoSanEmigdio from '../assets/images/Logo_San_Emigdio.png';
import Button from '../components/ui/Button';
import Navbar from '../components/layout/Navbar';
import ImageCarousel from '../components/ui/ImageCarousel';

// Importar imágenes del carrusel
import carrusel1 from '../assets/images/carrusel/placeholde1.jpg';
import carrusel2 from '../assets/images/carrusel/placeholder2.png';


const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  // Imágenes del carrusel
  const carruselImages = [carrusel1, carrusel2,];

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
      
      {/* Sección de Inicio con fondo verde claro */}
      <section className="bg-gradient-to-b from-green-50 via-emerald-50 to-teal-50 py-app-3xl">
        <div className="container mx-auto px-app-md">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white/80 backdrop-blur-sm rounded-app-2xl p-app-3xl shadow-2xl border border-white/20"
            >
              <img
                src={logoSanEmigdio}
                alt="Logo San Emigdio"
                className="w-32 h-32 mx-auto mb-app-lg object-contain filter drop-shadow-lg"
                width={128}
                height={128}
              />
              <h1 className="text-app-4xl md:text-app-5xl font-app-bold mb-app-md text-green-800">
                Bienvenido al Portal CEA San Emigdio
              </h1>
              <p className="text-app-xl md:text-app-2xl font-app-medium mb-app-3xl text-gray-700">
                Centro de Educación Ambiental y Conservación
              </p>
              <div className="flex flex-col sm:flex-row gap-app-lg justify-center">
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
                <Button
                  onClick={() => navigate('/register')}
                  variant="hero-outline"
                  size="xl"
                  leftIcon={<UserPlus size={20} />}
                  rightIcon={<ArrowRight size={20} />}
                  className="shadow-xl"
                >
                  Registrarse
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Carrusel de Imágenes con tamaño original */}
      <section className="relative h-screen w-full pt-32">
        <ImageCarousel
          images={carruselImages}
          autoPlay={true}
          autoPlayInterval={7000}
          showControls={true}
          showDots={true}
          showMultiple={true}
          visibleSlides={3}
          className="h-full w-full"
        />
      </section>



      {/* Historia de San Emigdio */}
      <section className="py-app-3xl bg-gradient-to-b from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-app-md">
          <div className="max-w-4xl mx-auto text-center">
            {/* Título */}
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-app-3xl md:text-app-4xl font-app-bold text-green-800 mb-app-lg"
            >
              Historia de <span className="relative">
                San Emigdio
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-600"></div>
              </span>
            </motion.h2>

            {/* Contenido de texto */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <p className="text-app-lg text-gray-600 mb-app-lg leading-app-relaxed">
                El Centro de Educación Ambiental San Emigdio nació como un proyecto de conservación 
                y educación ambiental en el corazón de la región. Desde sus inicios, ha sido un 
                espacio dedicado a la protección de la biodiversidad local y la formación de 
                conciencia ambiental en la comunidad.
              </p>
              <p className="text-app-lg text-gray-600 leading-app-relaxed">
                A lo largo de los años, hemos desarrollado programas educativos, actividades de 
                conservación y espacios de aprendizaje que conectan a las personas con la naturaleza, 
                promoviendo un futuro más sostenible y consciente con nuestro entorno natural.
              </p>
            </motion.div>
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

      {/* Pie de página */}
      <footer className="green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-app-md">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-app-3xl">
              {/* Columna izquierda - Información de contacto */}
              <div>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-app-2xl font-app-bold mb-app-lg"
                >
                  San Emigdio CVC
                </motion.h3>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="space-y-app-sm mb-app-lg"
                >
                  <p className="text-app-base text-white/90">
                    Cra. 56 #11-36 Santiago de Cali<br />
                    Valle del Cauca, Colombia
                  </p>
                  <p className="text-app-base text-white/90">
                    correo@sanemigdioejemplo.com
                  </p>
                  <p className="text-app-base text-white/90">
                    Llámanos: +57 310 4045223
                  </p>
                </motion.div>

                {/* Iconos de redes sociales */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="flex space-x-app-sm"
                >
                  <a
                    href="#"
                    className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white hover:bg-teal-500 transition-colors duration-300"
                    aria-label="Facebook"
                  >
                    <Facebook size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white hover:bg-teal-500 transition-colors duration-300"
                    aria-label="Twitter"
                  >
                    <Twitter size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white hover:bg-teal-500 transition-colors duration-300"
                    aria-label="Instagram"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white hover:bg-teal-500 transition-colors duration-300"
                    aria-label="YouTube"
                  >
                    <Youtube size={20} />
                  </a>
                </motion.div>
              </div>

              {/* Columna derecha - Navegación */}
              <div>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className="text-app-2xl font-app-bold mb-app-lg"
                >
                  Navega
                </motion.h3>
                
                <motion.nav
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="space-y-app-sm"
                >
                  <a
                    href="/educacion"
                    className="block text-app-base text-white/90 hover:text-white transition-colors duration-300"
                  >
                    Educación
                  </a>
                  <a
                    href="/multimedia"
                    className="block text-app-base text-white/90 hover:text-white transition-colors duration-300"
                  >
                    Multimedia
                  </a>
                  <a
                    href="/noticias"
                    className="block text-app-base text-white/90 hover:text-white transition-colors duration-300"
                  >
                    Noticias
                  </a>
                  <a
                    href="/contacto"
                    className="block text-app-base text-white/90 hover:text-white transition-colors duration-300"
                  >
                    Contacto
                  </a>
                </motion.nav>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;