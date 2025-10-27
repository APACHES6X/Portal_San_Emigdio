import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, LogIn, UserPlus, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';
import logoSanEmigdio from '../assets/images/Logo_San_Emigdio.png';
import Button from '../components/ui/Button';
import Navbar from '../components/layout/Navbar';
import ImageCarousel from '../components/ui/ImageCarousel';
import { usePageTheme } from "../hooks/usePageTheme";


// Importar imágenes del carrusel
import carrusel1 from '../assets/images/carrusel/placeholde1.jpg';
import carrusel2 from '../assets/images/carrusel/placeholder2.png';


const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  usePageTheme('main-pages', 'pages-landing');
  

  // Imágenes del carrusel
  const carruselImages = [carrusel1, carrusel2,];

  
  return (
    <div className="min-h-screen overflow-y-auto">
      <Navbar onLogin={() => navigate('/login')} />
      
      {/* Sección de Inicio con fondo verde claro */}
      


      {/* Carrusel de Imágenes con tamaño original */}
      <section className="relative">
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

      <h1 className='secciones-main-title'>San Emigdio</h1>

      <p className='secciones-main-subtitle'>En un inicio la hacienda San Emigdio perteneció a una compañía de electricidad, los cuales se encargaban de la construcción de las plantas de energía del municipio de Palmira.</p>



      {/* Historia de San Emigdio */}
     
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