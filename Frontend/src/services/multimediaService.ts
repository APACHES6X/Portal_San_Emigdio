import api from './api';
import { MultimediaItem } from '../types/multimedia';

export class MultimediaService {
  private static readonly BASE_URL = '/multimedia';

  /**
   * 📋 Obtener todos los elementos multimedia
   */
  static async getAllMultimedia(): Promise<MultimediaItem[]> {
    try {
      console.log('🔍 Fetching multimedia from:', this.BASE_URL);
      const response = await api.get<{ status: string; data: MultimediaItem[] }>(
        this.BASE_URL
      );
      
      console.log('📦 Raw response:', response);
      console.log('📊 Response data:', response.data);
      
      // Manejar diferentes formatos de respuesta
      const data = response.data.data || response.data;
      console.log('✅ Processed data:', data);
      
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error('❌ Error fetching multimedia:', error);
      throw error;
    }
  }

  /**
   * 🔍 Obtener un elemento multimedia por ID
   */
  static async getMultimediaById(id: number): Promise<MultimediaItem> {
    try {
      const response = await api.get<{ status: string; data: MultimediaItem }>(
        `${this.BASE_URL}/${id}`
      );
      return response.data.data || response.data;
    } catch (error) {
      console.error(`Error fetching multimedia ${id}:`, error);
      throw error;
    }
  }

  /**
   * ➕ Crear nuevo elemento multimedia
   */
  static async createMultimedia(formData: FormData): Promise<MultimediaItem> {
    try {
      const token = localStorage.getItem('token');
      
      const response = await api.post<{ status: string; data: MultimediaItem }>(
        this.BASE_URL,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        }
      );
      
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error creating multimedia:', error);
      throw error;
    }
  }

  /**
   * ✏️ Actualizar elemento multimedia existente
   */
  static async updateMultimedia(id: number, formData: FormData): Promise<MultimediaItem> {
    try {
      const token = localStorage.getItem('token');
      
      const response = await api.put<{ status: string; data: MultimediaItem }>(
        `${this.BASE_URL}/${id}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        }
      );
      
      return response.data.data || response.data;
    } catch (error) {
      console.error(`Error updating multimedia ${id}:`, error);
      throw error;
    }
  }

  /**
   * 🗑️ Eliminar elemento multimedia
   */
  static async deleteMultimedia(id: number): Promise<void> {
    try {
      const token = localStorage.getItem('token');
      
      await api.delete(`${this.BASE_URL}/${id}`, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });
    } catch (error) {
      console.error(`Error deleting multimedia ${id}:`, error);
      throw error;
    }
  }
}
