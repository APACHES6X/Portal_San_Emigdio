import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';



const Footer: React.FC = () => {
  // Pie de página
  return (
    <footer className="footer-gradient-bg">
      <div className="container mx-auto px-app-md">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-app-3xl">
              {/* Columna izquierda - Información de contacto */}
              <div>
                <h3 className="text-app-2xl font-app-bold mb-app-lg mt-app-lg footer-title">San Emigdio CVC</h3>
                
                <div className="space-y-app-sm mb-app-lg">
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
                </div>

                {/* Iconos de redes sociales */}
                <div className="flex space-x-app-sm">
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
                </div>
              </div>

              {/* Columna derecha - Navegación */}
              <div>
                <h3 className="text-app-2xl font-app-bold mb-app-lg mt-app-lg footer-title">Navega</h3>
                
                <nav className="space-y-app-sm">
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
                </nav>
              </div>
            </div>
          </div>
        </div>
      </footer>
  );
};

export default Footer;