import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const ambientalService = {
  getAll: async (): Promise<any[]> => {
    try {
      const res = await axios.get(`${API_URL}/noticias/ambientales`);
      return res.data.data || [];
    } catch (error) {
      console.error('Error fetching ambientales:', error);
      throw error;
    }
  },

  getById: async (id: number): Promise<any> => {
    const res = await axios.get(`${API_URL}/noticias/ambientales/${id}`);
    return res.data.data;
  },

  create: async (payload: any): Promise<any> => {
    const formData = new FormData();
    Object.entries(payload).forEach(([k, v]) => {
      if (v !== undefined && v !== null) formData.append(k, v.toString());
    });
    const res = await axios.post(`${API_URL}/noticias/ambientales`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data.data;
  },

  update: async (id: number, payload: any): Promise<any> => {
    const formData = new FormData();
    Object.entries(payload).forEach(([k, v]) => {
      if (v !== undefined && v !== null) formData.append(k, v.toString());
    });
    const res = await axios.put(`${API_URL}/noticias/ambientales/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/noticias/ambientales/${id}`);
  }
};
