import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/Button/Button";
import MultimediaCard, { VideoCard } from "./MultimediaCard";
import Footer from "../../components/footer/footer";

function Videos() {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("main-pages", "page-multimedia");
    return () => document.body.classList.remove("main-pages", "page-multimedia");
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="main-content">
        <h1 className="secciones-main-title">Videos</h1>
        <p className="secciones-main-subtitle">
          <p>Explora nuestra colección completa de videos sobre la naturaleza</p>
          <p>y educación ambiental del Centro de Educación Ambiental San Emigdio.</p>
        </p>
      </div>

      {/* Botón Volver */}
      <div className="flex justify-center gap-5 mt-0">
        <Button label="← Volver a Multimedia" onClick={() => navigate("/multimedia")} />
      </div>

      {/* Video Destacado */}
      <div className="flex-col gap-10">
        <h1 className="secciones-main-title">Video Destacado</h1>
        <div className="secciones-main-subtitle">
          <p>Nuestro video más visto y recomendado.</p>
        </div>
        <MultimediaCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" />
      </div>

      {/* Galería de Videos */}
      <div className="main-content flex-col gap-10">
        <h1 className="secciones-main-title">Galería de Videos</h1>
        <div className="secciones-main-subtitle">
          <p>Descubre nuestra colección completa de videos educativos y de contenido audiovisual.</p>
        </div>

        <div className="more-videos-grid">
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Actividades Ambientales" description="Aprende sobre nuestras actividades educativas" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Biodiversidad" description="Conoce la variedad de especies locales" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Flora y Fauna" description="Descubre la vida silvestre del parque" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Conservación" description="Iniciativas de protección ambiental" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Educación" description="Programas educativos disponibles" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Experiencias" description="Testimonios de visitantes y estudiantes" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Senderos Naturales" description="Recorrido por los senderos del centro" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Fauna Nocturna" description="Especies que actúan durante la noche" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Reforestación" description="Proyectos de reforestación urbana" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Ecosistemas Acuáticos" description="Ríos, lagos y humedales locales" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Especies en Peligro" description="Protección de fauna en riesgo" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Sostenibilidad" description="Prácticas sostenibles en el centro" />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Videos;




