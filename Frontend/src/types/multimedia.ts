// 🎬 TIPOS MULTIMEDIA
export interface MultimediaItem {
  id: number;
  userId?: number | null;
  title: string;
  description?: string | null;
  fileType: string;
  fileUrl: string;
  uploadDate: string | Date;
  featured?: boolean;
}

export interface CreateMultimediaDTO {
  title: string;
  description?: string;
  fileType?: 'video' | 'imagen' | 'audio';
  file: File;
}

export interface UpdateMultimediaDTO {
  title?: string;
  description?: string;
  fileType?: 'video' | 'imagen' | 'audio';
  file?: File;
}
