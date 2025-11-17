import api from './api';

export interface ActivityData {
  actividadid?: number;
  nombre: string;
  descripcion: string;
  fecha?: string;
  hora?: string;
  cupomaximo?: number;
  estado?: string;
  destacada?: boolean;
}

export class ActivityService {
  private static readonly BASE_URL = '/education/activities';

  /**
   * 📋 Obtener todas las actividades
   */
  static async getAllActivities(): Promise<ActivityData[]> {
    try {
      console.log('🔍 Fetching activities from:', this.BASE_URL);
      const response = await api.get<{ status: string; data: ActivityData[] }>(
        this.BASE_URL
      );
      
      console.log('📦 Activities response:', response.data);
      const data = response.data.data || response.data;
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error('❌ Error fetching activities:', error);
      throw error;
    }
  }

  /**
   * 🔍 Obtener una actividad por ID
   */
  static async getActivityById(id: number): Promise<ActivityData> {
    try {
      const response = await api.get<{ status: string; data: ActivityData }>(
        `${this.BASE_URL}/${id}`
      );
      return response.data.data || response.data;
    } catch (error) {
      console.error(`Error fetching activity ${id}:`, error);
      throw error;
    }
  }

  /**
   * ➕ Crear nueva actividad
   */
  static async createActivity(data: Omit<ActivityData, 'actividadid'>): Promise<ActivityData> {
    try {
      const token = localStorage.getItem('token');
      
      const response = await api.post<{ status: string; data: ActivityData }>(
        this.BASE_URL,
        data,
        {
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        }
      );
      
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error creating activity:', error);
      throw error;
    }
  }

  /**
   * ✏️ Actualizar actividad existente
   */
  static async updateActivity(id: number, data: Partial<ActivityData>): Promise<ActivityData> {
    try {
      const token = localStorage.getItem('token');
      
      const response = await api.put<{ status: string; data: ActivityData }>(
        `${this.BASE_URL}/${id}`,
        data,
        {
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        }
      );
      
      return response.data.data || response.data;
    } catch (error) {
      console.error(`Error updating activity ${id}:`, error);
      throw error;
    }
  }

  /**
   * 🗑️ Eliminar actividad
   */
  static async deleteActivity(id: number): Promise<void> {
    try {
      const token = localStorage.getItem('token');
      
      await api.delete(`${this.BASE_URL}/${id}`, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });
    } catch (error) {
      console.error(`Error deleting activity ${id}:`, error);
      throw error;
    }
  }
}