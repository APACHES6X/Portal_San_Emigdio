/**
 * Utilidad para cargar todas las imágenes del carrusel
 * Las imágenes se importan estáticamente para que Vite las procese correctamente
 */

// Importar imágenes estaticamente para que Vite las procese correctamente
import carousel01 from '../assets/images/carrusel/carousel-01.png';
import carousel02 from '../assets/images/carrusel/carousel-02.png';
import carousel03 from '../assets/images/carrusel/carousel-03.png';
import carousel04 from '../assets/images/carrusel/carousel-04.png';
import carousel05 from '../assets/images/carrusel/carousel-05.png';
import carousel06 from '../assets/images/carrusel/carousel-06.png';
import carousel07 from '../assets/images/carrusel/carousel-07.png';
import carousel08 from '../assets/images/carrusel/carousel-08.png';
import carousel09 from '../assets/images/carrusel/carousel-09.png';
import carousel10 from '../assets/images/carrusel/carousel-10.png';
import carousel11 from '../assets/images/carrusel/carousel-11.png';
import carousel13 from '../assets/images/carrusel/carousel-13.jpg';
import carousel14 from '../assets/images/carrusel/carousel-14.png';

// Lista estática de imágenes conocidas (para mejor rendimiento)
export const carouselImages = [
  carousel01,
  carousel02,
  carousel03,
  carousel04,
  carousel05,
  carousel06,
  carousel07,
  carousel08,
  carousel09,
  carousel10,
  carousel11,
  carousel13,
  carousel14,
];

// Función para obtener todas las imágenes disponibles
export const getAllCarouselImages = (): string[] => {
  return carouselImages;
};
