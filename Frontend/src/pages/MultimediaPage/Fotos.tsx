import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/Button/Button";
import { PhotoCard } from "./MultimediaCard";
import Footer from "../../components/footer/footer";

function Fotos() {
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
        <h1 className="secciones-main-title">Fotos</h1>
        <p className="secciones-main-subtitle">
          <p>Explora nuestra galería fotográfica completa del Centro</p>
          <p>de Educación Ambiental San Emigdio.</p>
        </p>
      </div>

      {/* Botón Volver */}
      <div className="flex justify-center gap-5 mt-0">
        <Button label="← Volver a Multimedia" onClick={() => navigate("/multimedia")} />
      </div>

      {/* Galería de Fotos Destacadas */}
      <div className="flex-col gap-10">
        <h1 className="secciones-main-title">Fotos Destacadas</h1>
        <div className="secciones-main-subtitle">
          <p>Las mejores fotografías de nuestro centro ambiental.</p>
        </div>

        <div className="fotos-container">
          <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Jardines" description="Belleza natural 🌿" />
          <PhotoCard imageUrl="https://weekend-bucket.s3.amazonaws.com/small_Parque_San_Pio_9_3b12bf5652.jpg" title="Sendero" description="Conectando vida 🌱" />
          <PhotoCard imageUrl="https://cvc.gov.co/sites/default/files/2020-04/094%20%20%285%29.jpg" title="Zona Picnic" description="Familia 🍃" />
        </div>
      </div>

      {/* Galería de Fotos Adicionales */}
      <div className="main-content flex-col gap-10">
        <h1 className="secciones-main-title">Galeria de Fotos
        </h1>
        <div className="secciones-main-subtitle">
          <p>Más momentos capturados de nuestro hermoso centro ambiental.</p>
        </div>

        <div className="fotos-container">
          <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Bosque" description="Ecosistema 🌲" />
          <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Laguna" description="Agua cristalina 💧" />
          <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Atardecer" description="Cielo dorado 🌅" />
          <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Cascada" description="Fuerza natural 💦" />
          <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Sendero Verde" description="Caminata única 🥾" />
          <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Vida Silvestre" description="Encuentros mágicos 🦌" />
          <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Flora Local" description="Plantas nativas 🌸" />
          <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Puesta de Sol" description="Momentos especiales ✨" />
          <PhotoCard imageUrl="https://i.guim.co.uk/img/static/sys-images/Technology/Pix/pictures/2011/12/9/1323423965401/Minecraft-007.jpg?width=465&dpr=1&s=none&crop=none" title="Actividades" description="Educación en acción 👨‍🎓" />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Fotos;
