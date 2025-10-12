import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import { motion } from "framer-motion";
import VideoPlayer from "../components/multimedia/VideoPlayer";
import VideoGallery from "../components/multimedia/VideoGallery";
import Gallery from "../components/multimedia/Gallery";
import Audio from "../components/multimedia/AudioPlayer";

const MultimediaPage: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  const isVideos = path === "/multimedia/videos";
  const isFotos = path === "/multimedia/fotos";
  const isAudios = path === "/multimedia/audios";
  const isHome = path === "/multimedia";

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-emerald-50 to-teal-50">
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-b from-green-100 to-green-50">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-green-800 mb-4"
        >
          Galería Multimedia
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-700 text-lg max-w-2xl mx-auto"
        >
          Sumérgete en la naturaleza del Centro de Educación Ambiental San Emigdio.
          Videos, imágenes y experiencias que muestran nuestra biodiversidad.
        </motion.p>
      </section>

      {/* Home */}
      {isHome && (
        <>
          <VideoPlayer />
          <VideoGallery />
          <Gallery />
          <Audio />
        </>
      )}

      {/* Sección solo de Videos */}
      {isVideos && (
        <>
          <VideoPlayer />
          <VideoGallery />
        </>
      )}

      {/* Sección solo de Fotos */}
      {isFotos && <Gallery />}

      {/* Sección solo de Audios */}
      {isAudios && <Audio />}

      {/* CTA Final */}
      <section className="bg-gradient-to-r from-green-700 to-teal-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          ¡Ven y vive la experiencia del CEA San Emigdio!
        </h2>
        <p className="text-lg mb-6">
          Conoce de cerca nuestra flora, fauna y espacios de aprendizaje ambiental.
        </p>
        <a
          href="/visitanos"
          className="bg-white text-green-800 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-green-50 transition"
        >
          Agendar una visita
        </a>
      </section>
    </div>
  );
};

export default MultimediaPage;
