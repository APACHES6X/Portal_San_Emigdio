import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';
import logoSanEmigdio from '../../assets/images/Logo_San_Emigdio.png';
import Navbar from '../../components/layout/Navbar';
import ImageCarousel from '../../components/ui/ImageCarousel';
import { getAllCarouselImages } from '../../utils/carouselImages';
import { usePageTheme } from "../../hooks/usePageTheme";
import Footer from '../../components/footer/footer';


const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  
  // Mantener el hook de tema
  usePageTheme('main-pages', 'page-landing');

  // Imágenes del carrusel - cargadas automáticamente
  const carruselImages = getAllCarouselImages();

  // Restaurar la posición de scroll al recargar o volver a la página
  useEffect(() => {
    const STORAGE_KEY = 'landing_scrollY';

    const restore = () => {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const y = parseInt(saved, 10) || 0;
        // restaurar inmediatamente y también en el próximo frame por si faltan imágenes
        window.scrollTo({ top: y, left: 0, behavior: 'auto' });
        requestAnimationFrame(() => window.scrollTo({ top: y, left: 0, behavior: 'auto' }));
      }
    };

    let debounceId: number | undefined;
    const saveDebounced = () => {
      if (debounceId) window.clearTimeout(debounceId);
      debounceId = window.setTimeout(() => {
        try { sessionStorage.setItem(STORAGE_KEY, String(window.scrollY)); } catch {}
      }, 120);
    };

    // Intentar restaurar al montar y tras una breve espera
    restore();
    const retryId = window.setTimeout(restore, 350);
    window.addEventListener('load', restore);

    // Guardar durante el scroll y antes de salir
    window.addEventListener('scroll', saveDebounced, { passive: true });
    window.addEventListener('beforeunload', saveDebounced);
    window.addEventListener('pagehide', saveDebounced);

    return () => {
      if (debounceId) window.clearTimeout(debounceId);
      window.clearTimeout(retryId);
      window.removeEventListener('load', restore);
      window.removeEventListener('scroll', saveDebounced as EventListener);
      window.removeEventListener('beforeunload', saveDebounced as EventListener);
      window.removeEventListener('pagehide', saveDebounced as EventListener);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      {/* Header */}
      <section className="main-content">
        <div className="container mx-auto px-app-md">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              className="py-app-3xl"
              initial="hidden"
              animate="visible"
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
            >
              <motion.div
                className="relative overflow-visible w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] md:w-[220px] md:h-[220px] mx-auto mb-app-lg rounded-2xl flex items-center justify-center"
                variants={{ hidden: { opacity: 0, y: 30, scale: 0.96 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.1, ease: 'easeOut' } } }}
              >
                <div className="pointer-events-none absolute -inset-2 rounded-[88px] bg-white/10 blur-lg"></div>
                <img
                  src={logoSanEmigdio}
                  alt="Logo San Emigdio"
                  className="w-[168px] h-[168px] sm:w-[188px] sm:h-[188px] md:w-[208px] md:h-[208px] object-contain"
                  width={208}
                  height={208}
                />
              </motion.div>
              <motion.h1
                className="secciones-main-title"
                variants={{ hidden: { opacity: 0, y: 24, scale: 0.985 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } } }}
              >
                Portal CEA San Emigdio
              </motion.h1>
              <motion.p
                className="secciones-main-subtitle"
                variants={{ hidden: { opacity: 0, y: 20, scale: 0.985 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.75, ease: 'easeOut' } } }}
              >
                Centro de Educación Ambiental San Emigdio
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Carrusel de Imágenes */}
      <section className="relative w-full pt-7 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-35 sm:px-9 md:px-18 lg:px-12">
          <ImageCarousel
            images={carruselImages}
            autoPlay={true}
            autoPlayInterval={5000}
            showControls={true}
            showDots={false} /* Aqui desactiva o activa los puntos del card */
            showMultiple={true}
            visibleSlides={3}
           
          />
        </div>
      </section>

      {/* Historia de San Emigdio */}
      <section className="secciones-main-title">
        <div className="container mx-auto px-app-md">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="secciones-main-title mb-app-lg py-20">
              Historia de San Emigdio<span className="relative">
                
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-600"></div>
              </span>
            </h2>

            <div>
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
            </div>
          </div>
        </div>
      </section>

      {/* Ubicacion*/}
      <section className="secciones-main-title">
        <div className="container mx-auto px-app-md">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="secciones-main-title mb-app-lg py-20">¿Cómo llegar?</h2>
            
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

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default LandingPage;