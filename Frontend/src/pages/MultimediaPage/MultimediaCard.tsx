import React, {useRef} from "react";
import "./multimedia.css";

interface MultimediaCardProps {
  videoUrl: string;
  title?: string;
}

const MultimediaCard: React.FC<MultimediaCardProps> = ({ videoUrl }) => {
  
  // Convierte link normal de YouTube -> embed
  const getEmbedUrl = (url: string) => {
    if (url.includes("embed")) return url;

    const videoID = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${videoID}`;
  };

  const embedUrl = getEmbedUrl(videoUrl);

  return (
    <div className="featured-video-container">
      <iframe
        className="featured-video"
        src={embedUrl}
        title="Video Destacado"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

//Tarjetas de Videos
interface VideoCardProps {
  videoUrl: string;
  title?: string;
  description?: string;
}

export const VideoCard: React.FC<VideoCardProps> = ({ videoUrl, title, description }) => {
  return (
    <div className="video-card">
      <div className="video-frame-container">
        <iframe
          src={videoUrl}
          className="video-iframe"
          allowFullScreen
        ></iframe>
      </div>

      {title && <h3 className="video-title">{title}</h3>}
      {description && <p className="video-description">{description}</p>}
    </div>
  );
};


//Tarjetas de Fotos 
interface PhotoCardProps {
  imageUrl: string;
  title: string;
  description: string;
}

export const PhotoCard: React.FC<PhotoCardProps> = ({
  imageUrl,
  title,
  description,
}) => {
  return (
    <div className="photo-card">
      <img className="photo-img" src={imageUrl} alt={title} />

      {title && <h3 className="video-title">{title}</h3>}
      {description && <p className="video-description">{description}</p>}
    </div>


  );
};

//Tarjetas de Audios
interface AudioCardProps {
  audioUrl: string;
  title?: string;
  description?: string;
}

export const AudioCard: React.FC<AudioCardProps> = ({ audioUrl, title, description }) => {
  return (
    <div className="audio-card">
      <audio controls src={audioUrl} className="audios-container" />
      {title && <h3 className="audio-title">{title}</h3>}
      {description && <p className="audio-description">{description}</p>}
    </div>
  );
};

export default MultimediaCard;
