import React from "react";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/Button/Button";
import { usePageTheme } from "../../hooks/usePageTheme";

function MultimediaPage() {
    usePageTheme('main-pages', 'pages-multimedia');

    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="main-content">
          <h1 className="secciones-main-title">Multimedia</h1>
          <p className="secciones-main-subtitle">
            Sumérgete en la naturaleza del Centro de Educación Ambiental San Emigdio. Videos, imágenes y experiencias que muestran nuestra biodiversidad.
          </p>

          <div className="section-buttons">
            <div className="section-button">
              <Button label="Videos" onClick={() => document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' })} />
            </div>
            <div className="section-button">
              <Button label="Fotos" onClick={() => document.getElementById('fotos')?.scrollIntoView({ behavior: 'smooth' })} />
            </div>
            <div className="section-button">
              <Button label="Audios" onClick={() => document.getElementById('audios')?.scrollIntoView({ behavior: 'smooth' })} />
            </div>
          </div>

          <section id="videos" className="mt-20 ">
            <div className="text-center">
              <h2 className="secciones-main-title">Video Destacado</h2>
              <div className="secciones-main-subtitle">
                Explora este video sobre la biodiversidad del CEA San Emigdio.
              </div>
            </div>
            <div className="mt-8">
              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: 12, maxWidth: 960, margin: '0 auto' }}>
                <iframe
                  title="CEA San Emigdio - Biodiversidad"
                  src="https://www.youtube.com/embed/suLBFcO54Lc"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '89%', border: 0 }}
                />
              </div>
            </div>
          </section>

          <section id="fotos" className="mt-10">
            <div className="text-center">
              <h2 className="secciones-main-title" style={{ marginBottom: 10 }}>Galería de Fotos</h2>
              <div className="secciones-main-subtitle">Momentos y paisajes del CEA San Emigdio.</div>
            </div>
            <div className="mt-8 grid gap-14" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {[1,2,3,4,5,6].map((i) => (
                <div key={i}>
                  <img
                    src={`https://img.freepik.com/foto-gratis/parque-camino-madera-bancos_1137-254.jpg?semt=ais_hybrid&w=740&q=80`}
                    alt={`Foto ${i} - CEA San Emigdio`}
                    style={{ width: '100%', height: 180, objectFit: 'cover' }}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </section>

          <section id="audios" className="mt-20">
            <div className="text-center">
              <h2 className="secciones-main-title">Audios Ambientales</h2>
              <div className="secciones-main-subtitle">Sonidos de la naturaleza para acompañar tu visita.</div>
            </div>
          
          </section>
        </div>
      </div>
    );
  }

export default MultimediaPage;

