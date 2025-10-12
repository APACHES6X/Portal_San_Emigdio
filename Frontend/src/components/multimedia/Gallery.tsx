import React from "react";
import { motion } from "framer-motion";

const images = [
  {
    id: 1,
    title: "Sendero ecológico",
    src: "/images/gallery/sendero.jpg",
  },
  {
    id: 2,
    title: "Fauna local",
    src: "/images/gallery/fauna.jpg",
  },
  {
    id: 3,
    title: "Flora nativa",
    src: "/images/gallery/flora.jpg",
  },
  {
    id: 4,
    title: "Zona de conservación",
    src: "/images/gallery/conservacion.jpg",
  },
  {
    id: 5,
    title: "Mirador natural",
    src: "/images/gallery/mirador.jpg",
  },
  {
    id: 6,
    title: "Actividades ambientales",
    src: "/images/gallery/actividades.jpg",
  },
];

const Gallery: React.FC = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold text-green-800 text-center mb-10">
          🌿 Galería Fotográfica
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image) => (
            <motion.div
              key={image.id}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 250 }}
              className="relative overflow-hidden rounded-2xl shadow-lg group"
            >
              {/* Imagen */}
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-64 object-cover rounded-2xl group-hover:opacity-80 transition duration-300"
              />

              {/* Capa con título */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center opacity-0 group-hover:opacity-100 transition duration-500">
                <h3 className="text-white text-lg font-semibold mb-4 text-center px-3">
                  {image.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
