import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const eventosService = {
  async getAll() {
    try {
      const response = await axios.get(`${API_URL}/noticias/eventos`);
      return response.data;
    } catch (error) {
      console.error('Error fetching eventos:', error);
      throw error;
    }
  },

  async getById(id: number) {
    try {
      const response = await axios.get(`${API_URL}/noticias/eventos/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching evento:', error);
      throw error;
    }
  },

  async create(payload: any) {
    try {
      const formData = new FormData();
      formData.append('titulo', payload.titulo);
      formData.append('descripcion', payload.descripcion);
      formData.append('fecha', payload.fecha);
      formData.append('ubicacion', payload.ubicacion);

      const response = await axios.post(`${API_URL}/noticias/eventos`, formData);
      return response.data;
    } catch (error) {
      console.error('Error creating evento:', error);
      throw error;
    }
  },

  async update(id: number, payload: any) {
    try {
      const formData = new FormData();
      formData.append('titulo', payload.titulo);
      formData.append('descripcion', payload.descripcion);
      formData.append('fecha', payload.fecha);
      formData.append('ubicacion', payload.ubicacion);

      const response = await axios.put(`${API_URL}/noticias/eventos/${id}`, formData);
      return response.data;
    } catch (error) {
      console.error('Error updating evento:', error);
      throw error;
    }
  },

  async delete(id: number) {
    try {
      await axios.delete(`${API_URL}/noticias/eventos/${id}`);
    } catch (error) {
      console.error('Error deleting evento:', error);
      throw error;
    }
  },
};
