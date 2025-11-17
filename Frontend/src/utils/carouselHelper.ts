/**
 * Helper para gestionar imágenes del carrusel
 * Este archivo contiene utilidades para añadir, renombrar y gestionar imágenes del carrusel
 */

// Función para generar el siguiente número disponible para una nueva imagen
export const getNextImageNumber = (existingImages: string[]): number => {
  const numbers = existingImages
    .map(img => {
      const match = img.match(/carousel-(\d+)\./);
      return match ? parseInt(match[1]) : 0;
    })
    .filter(num => num > 0)
    .sort((a, b) => a - b);

  // Encontrar el primer número faltante
  for (let i = 1; i <= 99; i++) {
    if (!numbers.includes(i)) {
      return i;
    }
  }

  // Si todos los números están ocupados, devolver el siguiente
  return Math.max(...numbers) + 1;
};

// Función para validar el nombre de archivo del carrusel
export const validateCarouselFileName = (fileName: string): boolean => {
  const pattern = /^carousel-\d{2}\.(jpg|jpeg|png|webp|gif)$/i;
  return pattern.test(fileName);
};

// Función para extraer el número de una imagen del carrusel
export const extractImageNumber = (fileName: string): number | null => {
  const match = fileName.match(/carousel-(\d+)\./);
  return match ? parseInt(match[1]) : null;
};

// Función para generar el nombre de archivo correcto
export const generateCarouselFileName = (number: number, extension: string = 'png'): string => {
  const paddedNumber = number.toString().padStart(2, '0');
  return `carousel-${paddedNumber}.${extension.toLowerCase()}`;
};

// Función para obtener información sobre las imágenes del carrusel
export const getCarouselImageInfo = (imagePath: string) => {
  const fileName = imagePath.split('/').pop() || '';
  const number = extractImageNumber(fileName);
  const isValid = validateCarouselFileName(fileName);
  
  return {
    fileName,
    number,
    isValid,
    extension: fileName.split('.').pop()?.toLowerCase() || ''
  };
};

// Función para ordenar imágenes por número
export const sortCarouselImages = (images: string[]): string[] => {
  return images.sort((a, b) => {
    const numA = extractImageNumber(a) || 0;
    const numB = extractImageNumber(b) || 0;
    return numA - numB;
  });
};

// Función para verificar si hay espacios en la numeración
export const findMissingNumbers = (images: string[]): number[] => {
  const numbers = images
    .map(img => extractImageNumber(img))
    .filter(num => num !== null)
    .sort((a, b) => a! - b!);

  const missing: number[] = [];
  const maxNumber = Math.max(...numbers);

  for (let i = 1; i <= maxNumber; i++) {
    if (!numbers.includes(i)) {
      missing.push(i);
    }
  }

  return missing;
};

// Función para renumerar imágenes (útil para reorganizar)
export const renumberImages = (images: string[]): { oldName: string; newName: string }[] => {
  const sortedImages = sortCarouselImages(images);
  const renumbering: { oldName: string; newName: string }[] = [];

  sortedImages.forEach((image, index) => {
    const newNumber = index + 1;
    const newName = generateCarouselFileName(newNumber, image.split('.').pop() || 'png');
    const oldName = image.split('/').pop() || '';
    
    if (oldName !== newName) {
      renumbering.push({ oldName, newName });
    }
  });

  return renumbering;
};
