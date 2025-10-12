import React from "react";
import { motion } from "framer-motion";

const videos = [
  {
    id: 1,
    title: "Recorrido por el CEA San Emigdio",
    src: "https://www.youtube.com/embed/VIDEO_ID_1",
  },
  {
    id: 2,
    title: "Biodiversidad del parque",
    src: "https://www.youtube.com/embed/VIDEO_ID_2",
  },
  {
    id: 3,
    title: "Actividades ambientales",
    src: "https://www.youtube.com/embed/VIDEO_ID_3",
  },
];

const VideoGallery: React.FC = () => {
  return (
    <section className="bg-green-100 py-16">
      <h2 className="text-3xl font-semibold text-green-800 mb-10 text-center">
        🌳 Más Videos del Parque
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {videos.map((video) => (
          <motion.div
            key={video.id}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white shadow-md rounded-xl overflow-hidden border border-green-200"
          >
            <iframe
              className="w-full aspect-video"
              src={video.src}
              title={video.title}
              allowFullScreen
            ></iframe>
            <div className="p-4 text-center">
              <h3 className="text-green-700 font-semibold">{video.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default VideoGallery;
