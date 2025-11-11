import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/Button/Button";
import MultimediaCard, { VideoCard } from "./MultimediaCard";

function Audios() {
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
        <h1 className="secciones-main-title">Audios</h1>
        <p className="secciones-main-subtitle">
          <p>Explora nuestra colección completa de audios sobre la naturaleza</p>
          <p>y educación ambiental del Centro de Educación Ambiental San Emigdio.</p>
        </p>
      </div>

      {/* Botón Volver */}
      <div className="flex justify-center gap-5 mt-0">
        <Button label="← Volver a Multimedia" onClick={() => navigate("/multimedia")} />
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
  );
}

export default Audios;