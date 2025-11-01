// src/types/material.ts

export interface MaterialEducativo {
  materialid: number;            // ID único del material (PRIMARY KEY)
  usuarioid?: number | null;     // ID del usuario que lo subió (puede ser null)
  titulo: string;                // Título del material
  descripcion?: string;          // Descripción opcional del contenido
  tipo?: string;                 // Tipo de archivo (PDF, Video, Imagen/PDF, etc.)
  urlarchivo?: string;           // Enlace o ruta del archivo
}

/**
 * Tipo para crear un nuevo material (sin ID, porque el backend lo genera).
 * Útil al hacer POST (crear material nuevo).
 */
export type MaterialEducativoCreate = Omit<MaterialEducativo, 'materialid'>;

/**
 * Tipo para actualizar un material existente.
 * Todos los campos son opcionales, porque puede que solo edites uno.
 */
export type MaterialEducativoUpdate = Partial<MaterialEducativo>;
