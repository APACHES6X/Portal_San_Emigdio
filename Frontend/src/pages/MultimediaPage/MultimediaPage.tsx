import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/Button/Button";
import MultimediaCard, { VideoCard, PhotoCard} from "./MultimediaCard";
import Footer from "../../components/footer/footer";

function MultimediaPage() {
  const navigate = useNavigate();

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

        {/* Buttons - Navegación */}
        <div className="flex justify-center gap-5 mt-0">
              <Button label="Videos" onClick={() => navigate("/multimedia/videos")} />
              <Button label="Fotos" onClick={() => navigate("/multimedia/fotos")} />
              <Button label="Audios" onClick={() => navigate("/multimedia/audios")} />
        </div>

        {/* Video Destacado */}
        <div className="flex-col gap-10">
          <h1 className="secciones-main-title">Video Destacado</h1>
          <div className="secciones-main-subtitle">
            <p>Explora la biodiversidad del Centro de Educación Ambiental San Emigdio.</p>
          </div>
          <MultimediaCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" />
        </div>
    

        {/*  Videos Destacados */}
        <div className="main-content flex-col gap-10">
          <h1 className="secciones-main-title">Videos Destacados</h1>
          <div className="secciones-main-subtitle">
            <p>Descubre nuestros videos más populares y recomendados sobre la naturaleza y educación ambiental en el Centro de Educación Ambiental San Emigdio</p>
          </div>
          <div className="more-videos-grid">
            <VideoCard videoUrl="https://www.youtube.com/embed/suLBFcO54Lc" title="Actividades Ambientales" description="Aprende sobre nuestras actividades educativas" />
            <VideoCard videoUrl="https://www.youtube.com/embed/sZSbqUR8sqk" title="Biodiversidad" description="Conoce los senderos de nuestro parque" />
            <VideoCard videoUrl="https://www.youtube.com/embed/UJ2QJEqUlTU" title="Flora y Fauna" description="Descubre la vida silvestre del parque" />
          </div>

        {/* Fotos Destacadas */}
        <div className="main-content flex-col gap-10">
          <h1 className="secciones-main-title">Fotos Destacadas</h1>
          <div className="secciones-main-subtitle">
            <p>Explora nuestra galería de fotos y sumérgete en la belleza natural del Centro de Educación Ambiental San Emigdio</p>
          </div>

          <div className="fotos-container">
            <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Jardines" description="Belleza natural 🌿" />
            <PhotoCard imageUrl="https://weekend-bucket.s3.amazonaws.com/small_Parque_San_Pio_9_3b12bf5652.jpg" title="Sendero" description="Conectando vida 🌱" />
            <PhotoCard imageUrl="https://cvc.gov.co/sites/default/files/2020-04/094%20%20%285%29.jpg" title="Zona Picnic" description="Familia 🍃" />
          </div>
        </div>

        {/* Audios Destacados */}
        <div className="main-content flex-col gap-10">
          <h1 className="secciones-main-title">Audios Destacados</h1>
          <div className="secciones-main-subtitle">
            <p>Escucha los sonidos de la naturaleza y aprende sobre la biodiversidad del Centro de Educación Ambiental San Emigdio a través de nuestros audios destacados</p>
          </div>
          <div className="audios-container">
            <p>Próximamente...</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
export default MultimediaPage;