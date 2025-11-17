export enum MediaType {
  VIDEO = "Video",
  GALLERY = "Galería"
}

export interface Training {
  id: number;
  emoji: string;
  title: string;
  description: string;
  instructor: string;
  durationMinutes?: number;
  photoCount?: number;
  type: MediaType;
  videoUrl?: string;
  galleryUrls?: string[];
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

// Base de datos simulada (reemplazar con implementación real de base de datos)
let trainings: Training[] = [
  {
    id: 1,
    emoji: "🎓",
    title: "Introducción a la Educación Ambiental",
    description: "Fundamentos teóricos y prácticos para educadores ambientales",
    instructor: "Prof. Juan Pérez",
    durationMinutes: 45,
    type: MediaType.VIDEO,
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true
  },
  {
    id: 2,
    emoji: "🔭",
    title: "Técnicas de Monitoreo de Biodiversidad",
    description: "Métodos científicos para el seguimiento de especies",
    instructor: "Dra. Carmen López",
    durationMinutes: 80,
    type: MediaType.VIDEO,
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true
  },
  {
    id: 3,
    emoji: "🏞️",
    title: "Gestión de Áreas Protegidas",
    description: "Estrategias para la administración efectiva de parques naturales",
    instructor: "Ing. Miguel Ángel Torres",
    durationMinutes: 120,
    type: MediaType.VIDEO,
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true
  },
  {
    id: 4,
    emoji: "🌺",
    title: "Flora del Parque San Emigdio",
    description: "Colección fotográfica de las especies vegetales del parque",
    instructor: "Equipo Botánico",
    photoCount: 120,
    type: MediaType.GALLERY,
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true
  },
  {
    id: 5,
    emoji: "🦌",
    title: "Fauna Silvestre",
    description: "Registro visual de la vida animal en su hábitat natural",
    instructor: "Equipo de Conservación",
    photoCount: 85,
    type: MediaType.GALLERY,
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true
  },
  {
    id: 6,
    emoji: "📷",
    title: "Senderos y Paisajes",
    description: "Recorrido fotográfico por los principales senderos del parque",
    instructor: "Equipo de Fotografía",
    photoCount: 200,
    type: MediaType.GALLERY,
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true
  }
];

export const getTrainings = (): Training[] => {
  return trainings.filter(training => training.isActive);
};

export const getTrainingById = (id: number): Training | undefined => {
  return trainings.find(training => training.id === id && training.isActive);
};

export const getTrainingsByType = (type: MediaType): Training[] => {
  return trainings.filter(training => training.type === type && training.isActive);
};

export const getTrainingsByInstructor = (instructor: string): Training[] => {
  return trainings.filter(training => 
    training.instructor.toLowerCase().includes(instructor.toLowerCase()) && 
    training.isActive
  );
};

export const searchTrainings = (query: string): Training[] => {
  const lowerQuery = query.toLowerCase();
  return trainings.filter(training => 
    training.isActive && (
      training.title.toLowerCase().includes(lowerQuery) ||
      training.description.toLowerCase().includes(lowerQuery) ||
      training.instructor.toLowerCase().includes(lowerQuery)
    )
  );
};

export const createTraining = (trainingData: Omit<Training, 'id' | 'createdAt' | 'updatedAt'>): Training => {
  const newTraining: Training = {
    ...trainingData,
    id: Math.max(...trainings.map(t => t.id), 0) + 1,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  trainings.push(newTraining);
  return newTraining;
};

export const updateTraining = (id: number, updates: Partial<Omit<Training, 'id' | 'createdAt'>>): Training | null => {
  const index = trainings.findIndex(training => training.id === id);
  if (index === -1) return null;
  
  trainings[index] = {
    ...trainings[index],
    ...updates,
    updatedAt: new Date()
  };
  return trainings[index];
};

export const deleteTraining = (id: number): boolean => {
  const index = trainings.findIndex(training => training.id === id);
  if (index === -1) return false;
  
  trainings[index].isActive = false;
  trainings[index].updatedAt = new Date();
  return true;
};
