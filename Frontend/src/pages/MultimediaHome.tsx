import React from "react";
import VideoPlayer from "../components/multimedia/VideoPlayer";

const MultimediaHome: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* 🎥 Video destacado */}
      <VideoPlayer />

      <p className="text-center text-gray-600">
        Explora nuestras galerías de videos, fotos y audios usando el menú superior 📸🎧
      </p>
    </div>
  );
};

export default MultimediaHome;
