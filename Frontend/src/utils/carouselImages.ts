/**
 * Utilidad para cargar automáticamente todas las imágenes del carrusel
 * Solo necesitas añadir imágenes con el formato: carousel-XX.ext
 * donde XX es un número de 01 a 99
 */

// Función para cargar automáticamente todas las imágenes del carrusel
export const loadCarouselImages = (): string[] => {
  const images: string[] = [];
  
  // Lista de extensiones soportadas
  const supportedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
  
  // Función para importar dinámicamente las imágenes
  const importImage = (imagePath: string): string => {
    try {
      // En Vite, necesitamos usar import.meta.url para las rutas dinámicas
      return new URL(imagePath, import.meta.url).href;
    } catch (error) {
      console.warn(`No se pudo cargar la imagen: ${imagePath}`);
      return '';
    }
  };

  // Cargar imágenes con nombres predefinidos (carousel-01, carousel-02, etc.)
  for (let i = 1; i <= 99; i++) {
    const number = i.toString().padStart(2, '0');
    
    // Intentar cargar con cada extensión
    for (const ext of supportedExtensions) {
      try {
        const imagePath = `/src/assets/images/carrusel/carousel-${number}.${ext}`;
        const imageUrl = importImage(imagePath);
        if (imageUrl) {
          images.push(imageUrl);
          break; // Si encontramos la imagen, no probamos otras extensiones
        }
      } catch (error) {
        // Continuar con la siguiente extensión
        continue;
      }
    }
  }

  return images.filter(img => img !== ''); // Filtrar imágenes vacías
};

// Lista estática de imágenes conocidas (para mejor rendimiento)
export const carouselImages = [
  '/src/assets/images/carrusel/carousel-01.png',
  '/src/assets/images/carrusel/carousel-02.png',
  '/src/assets/images/carrusel/carousel-03.png',
  '/src/assets/images/carrusel/carousel-04.png',
  '/src/assets/images/carrusel/carousel-05.png',
  '/src/assets/images/carrusel/carousel-06.png',
  '/src/assets/images/carrusel/carousel-07.png',
  '/src/assets/images/carrusel/carousel-08.png',
  '/src/assets/images/carrusel/carousel-09.png',
  '/src/assets/images/carrusel/carousel-10.png',
  '/src/assets/images/carrusel/carousel-11.png',
  '/src/assets/images/carrusel/carousel-12.png',
  '/src/assets/images/carrusel/carousel-13.jpg',
  '/src/assets/images/carrusel/carousel-14.png',
];

// Función para añadir nuevas imágenes automáticamente
export const addNewCarouselImage = (imageNumber: number, extension: string = 'png'): string => {
  const number = imageNumber.toString().padStart(2, '0');
  return `/src/assets/images/carrusel/carousel-${number}.${extension}`;
};

// Función para obtener todas las imágenes disponibles
export const getAllCarouselImages = (): string[] => {
  return carouselImages;
};

// Función para verificar si una imagen existe
export const checkImageExists = async (imagePath: string): Promise<boolean> => {
  try {
    const response = await fetch(imagePath, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
};
