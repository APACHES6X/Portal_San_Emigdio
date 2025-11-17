import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const comunidadService = {
  async getAll() {
    try {
      const response = await axios.get(`${API_URL}/noticias/comunidad`);
      return response.data;
    } catch (error) {
      console.error('Error fetching comunidad:', error);
      throw error;
    }
  },

  async getById(id: number) {
    try {
      const response = await axios.get(`${API_URL}/noticias/comunidad/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching comunidad post:', error);
      throw error;
    }
  },

  async create(payload: any) {
    try {
      const formData = new FormData();
      formData.append('titulo', payload.titulo);
      formData.append('contenido', payload.contenido);
      formData.append('autor', payload.autor);
      formData.append('fecha', payload.fecha);

      const response = await axios.post(`${API_URL}/noticias/comunidad`, formData);
      return response.data;
    } catch (error) {
      console.error('Error creating comunidad post:', error);
      throw error;
    }
  },

  async update(id: number, payload: any) {
    try {
      const formData = new FormData();
      formData.append('titulo', payload.titulo);
      formData.append('contenido', payload.contenido);
      formData.append('autor', payload.autor);
      formData.append('fecha', payload.fecha);

      const response = await axios.put(`${API_URL}/noticias/comunidad/${id}`, formData);
      return response.data;
    } catch (error) {
      console.error('Error updating comunidad post:', error);
      throw error;
    }
  },

  async delete(id: number) {
    try {
      await axios.delete(`${API_URL}/noticias/comunidad/${id}`);
    } catch (error) {
      console.error('Error deleting comunidad post:', error);
      throw error;
    }
  },
};
