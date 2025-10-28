import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, LogIn, UserPlus, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';
import logoSanEmigdio from '../assets/images/Logo_San_Emigdio.png';
import Button from '../components/ui/Button';
import Navbar from '../components/layout/Navbar';
import ImageCarousel from '../components/ui/ImageCarousel';
import { getAllCarouselImages } from '../utils/carouselImages';


const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  // Imágenes del carrusel - cargadas automáticamente
  const carruselImages = getAllCarouselImages();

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

    // Agregar clase al body para quitar el fondo borroso
    document.body.classList.add('landing-page-active');

    // Limpiar timer y clase al desmontar
    return () => {
      clearTimeout(timer);
      document.body.classList.remove('landing-page-active');
    };
  }, []);

  return (
    <div className="min-h-screen overflow-y-auto no-blur-bg">
      <Navbar onLogin={() => navigate('/login')} />
      
      {/* Sección de Inicio limpia */}
      <section className="bg-gradient-to-b from-green-50 via-emerald-50 to-teal-50 py-app-3xl">
        <div className="container mx-auto px-app-md">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="py-app-3xl"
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
              <p className="text-app-xl md:text-app-2xl font-app-medium text-gray-700">
                Centro de Educación Ambiental y Conservación
              </p>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Carrusel de Imágenes con tamaño original */}
      <section className="relative h-96 w-full pt-7">
        <ImageCarousel
          images={carruselImages}
          autoPlay={true}
          autoPlayInterval={5000}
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
      <section className="py-app-3xl bg-white">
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

      {/* Ubicacion*/}
      <section className="py-app-3xl bg-gradient-to-b from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-app-md">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-app-3xl md:text-app-4xl font-app-bold text-green-800 mb-app-lg"
            >
              ¿Cómo llegar?
            </motion.h2>
            
            <div className="mb-app-xl">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.6774799173544!2d-76.2811689!3d3.5483521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3a1bf2f51247f3%3A0xd3160b6b81e11996!2sUnnamed+Road%2C+Palmira%2C+Valle+del+Cauca!5e0!3m2!1ses!2sco!4v169818XXXXXX!5m2!1ses!2sco"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación CEA San Emigdio"
                  className="w-full"
                ></iframe>
              </div>
              <p className="mt-app-md text-app-lg text-gray-600">
                Nos encontramos en: Palmira, Valle del Cauca
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pie de página */}
      <footer className="footer-gradient-bg">
        <div className="container mx-auto px-app-md">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-app-3xl">
              {/* Columna izquierda - Información de contacto */}
              <div>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-app-2xl font-app-bold mb-app-lg footer-title"
                >
                  San Emigdio CVC
                </motion.h3>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="space-y-app-sm mb-app-lg"
                >
                  <p className="text-app-base footer-text">
                    Cra. 56 #11-36 Santiago de Cali<br />
                    Valle del Cauca, Colombia
                  </p>
                  <p className="text-app-base footer-text">
                    correo@sanemigdioejemplo.com
                  </p>
                  <p className="text-app-base footer-text">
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
                    className="w-10 h-10 footer-social-bg rounded-lg flex items-center justify-center text-white hover:bg-teal-500 transition-colors duration-300"
                    aria-label="Facebook"
                  >
                    <Facebook size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 footer-social-bg rounded-lg flex items-center justify-center text-white hover:bg-teal-500 transition-colors duration-300"
                    aria-label="Twitter"
                  >
                    <Twitter size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 footer-social-bg rounded-lg flex items-center justify-center text-white hover:bg-teal-500 transition-colors duration-300"
                    aria-label="Instagram"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 footer-social-bg rounded-lg flex items-center justify-center text-white hover:bg-teal-500 transition-colors duration-300"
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
                  className="text-app-2xl font-app-bold mb-app-lg footer-title"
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
                    className="block text-app-base footer-link"
                  >
                    Educación
                  </a>
                  <a
                    href="/multimedia"
                    className="block text-app-base footer-link"
                  >
                    Multimedia
                  </a>
                  <a
                    href="/noticias"
                    className="block text-app-base footer-link"
                  >
                    Noticias
                  </a>
                  <a
                    href="/contacto"
                    className="block text-app-base footer-link"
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