import React from "react";

const VideoPlayer: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-semibold text-green-700 mb-6 text-center">
        🎥 Video Destacado
      </h2>
      <div className="rounded-2xl overflow-hidden shadow-2xl">
        <iframe
          className="w-full aspect-video rounded-xl"
          src="https://www.youtube.com/embed/suLBFcO54Lc"
          title="CEA San Emigdio Video Principal"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
};

export default VideoPlayer;
