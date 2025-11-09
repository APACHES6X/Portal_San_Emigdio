import React, { useEffect } from "react";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/Button/Button";
import { VideoIcon, Camera } from "lucide-react";
import MultimediaCard, { VideoCard } from "./MultimediaCard";



function MultimediaPage() {
  useEffect(() => {
    //Aplica la clase al body cuando entras a esta página
    document.body.classList.add("main-pages", "page-multimedia");
    //La quita cuando sales
    return () => document.body.classList.remove("main-pages", "page-multimedia");
  }, []);
  
  return (
  <div className="min-h-screen">
        <Navbar />

        {/* Header */}
        <div className="main-content">
          <h1 className="secciones-main-title">Multimedia</h1>
          <p className="secciones-main-subtitle">
            <p>Sumérgete en la naturaleza del Centro de Educación Ambiental</p>
            <p>San Emigdio. Videos, imágenes y experiencias que muestran nuestra</p>
            <p>biodiversidad.</p>
          </p>
        </div>

        {/* Buttons */}
        <div className="section-buttons">
            
              <Button label="Videos" onClick={() => console.log('/education/activities')} />
              <Button label="Fotos" onClick={() => console.log('/education/materials')} />
              <Button label="Audios" onClick={() => console.log('/education/articles')} />
        </div>

        {/* Video Destacado */}
        <div className="main-content">
          <h1 className="secciones-main-title">Video Destacado</h1>
          <div className="secciones-main-subtitle">
            <p>Explora la biodiversidad del Centro de Educación Ambiental San Emigdio a través de nuestro video destacado</p>
            <MultimediaCard videoUrl="https://www.youtube.com/watch?v=suLBFcO54Lc" />
          </div>
        </div>

        {/* Mas Videos */}
        <div className="main-content">
        <h1 className="secciones-main-title">Videos Parque</h1>
        
        <div className="secciones-main-subtitle">
          <p>Descubre más contenido audiovisual que resalta la belleza y diversidad de nuestro entorno natural.</p>
        </div>

        <div className="more-videos-grid">
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Actividades Hambientales" description="Descripción de Actividades Hambientales" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Biodiversidad" description="Descripción de Biodiversidad" />
          <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Flora y Fauna" description="Descripción de Flora y Fauna" />
        </div>
      </div>

        {/* Galería de Fotos */}
        <div className="main-content">
          <h1 className="secciones-main-title">Fotos Parque</h1>
          <div className="secciones-main-subtitle">
            <p>Explora nuestra galería de fotos y sumérgete en la belleza natural del Centro de Educación Ambiental San Emigdio.</p>
          </div>
        </div>

        {/* Audios Destacados */}
        <div className="main-content">
          <h1 className="secciones-main-title">Audios Destacados</h1>
          <div className="secciones-main-subtitle">
            <p>Escucha los sonidos de la naturaleza y aprende sobre la biodiversidad del Centro de Educación Ambiental San Emigdio a través de nuestros audios destacados.</p>
          </div>
        </div>
      </div>
  );
}
export default MultimediaPage;