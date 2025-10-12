import React from "react";
import { Music, Mic, Bird } from "lucide-react";

const AudioPlayer: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 text-center">
      <h2 className="text-3xl font-bold text-green-800 mb-6">
        🎧 Audios y Sonidos Naturales
      </h2>
      <p className="text-gray-700 max-w-2xl mx-auto mb-10">
        Próximamente podrás escuchar los sonidos de la naturaleza, podcasts y guías auditivas del 
        Centro de Educación Ambiental San Emigdio. 🌿✨
      </p>

      {/* Cards de categorías (placeholder visual) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:scale-105 transition">
          <Bird className="text-green-700 mb-3" size={36} />
          <h3 className="text-lg font-semibold text-gray-800">Sonidos de aves</h3>
          <p className="text-gray-500 text-sm mt-2">
            Escucha el canto de especies nativas de nuestro ecosistema.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:scale-105 transition">
          <Mic className="text-green-700 mb-3" size={36} />
          <h3 className="text-lg font-semibold text-gray-800">Podcast ambiental</h3>
          <p className="text-gray-500 text-sm mt-2">
            Conversaciones inspiradoras sobre naturaleza y sostenibilidad.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:scale-105 transition">
          <Music className="text-green-700 mb-3" size={36} />
          <h3 className="text-lg font-semibold text-gray-800">Guías auditivas</h3>
          <p className="text-gray-500 text-sm mt-2">
            Explora nuestros senderos y espacios naturales con audio guías.
          </p>
        </div>
      </div>

      {/* Mensaje temporal */}
      <div className="mt-12 bg-green-50 border border-green-200 rounded-lg py-4 px-6 inline-block">
        <p className="text-green-800 font-medium">
          🚧 Esta sección está en construcción. Muy pronto podrás escuchar nuestros audios aquí.
        </p>
      </div>
    </div>
  );
};

export default AudioPlayer;
