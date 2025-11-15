import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const fotoService = {
  getAll: async (): Promise<any[]> => {
    try {
      const res = await axios.get(`${API_URL}/multimedia/fotos-dashboard`);
      return res.data.data || [];
    } catch (error) {
      console.error('Error fetching fotos:', error);
      throw error;
    }
  },

  getById: async (id: number): Promise<any> => {
    const res = await axios.get(`${API_URL}/multimedia/fotos-dashboard/${id}`);
    return res.data.data;
  },

  create: async (payload: any): Promise<any> => {
    const formData = new FormData();
    Object.entries(payload).forEach(([k, v]) => {
      if (v !== undefined && v !== null) {
        if (k === 'file' && v instanceof File) {
          formData.append('file', v);
        } else {
          formData.append(k, v.toString());
        }
      }
    });
    const res = await axios.post(`${API_URL}/multimedia/fotos-dashboard`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data.data;
  },

  update: async (id: number, payload: any): Promise<any> => {
    const formData = new FormData();
    Object.entries(payload).forEach(([k, v]) => {
      if (v !== undefined && v !== null) {
        if (k === 'file' && v instanceof File) {
          formData.append('file', v);
        } else {
          formData.append(k, v.toString());
        }
      }
    });
    const res = await axios.put(`${API_URL}/multimedia/fotos-dashboard/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/multimedia/fotos-dashboard/${id}`);
  }
};
