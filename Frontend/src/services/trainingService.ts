import axios from 'axios';
import { Training } from '../types/education';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const trainingService = {
  getAll: async (): Promise<Training[]> => {
    try {
      const res = await axios.get(`${API_URL}/education/trainings`);
      return res.data.data || [];
    } catch (error) {
      console.error('Error fetching trainings:', error);
      throw error;
    }
  },

  getById: async (id: number): Promise<Training> => {
    const res = await axios.get(`${API_URL}/education/trainings/${id}`);
    return res.data.data;
  },

  create: async (payload: any): Promise<Training> => {
    const formData = new FormData();
    Object.entries(payload).forEach(([k, v]) => {
      if (v !== undefined && v !== null) formData.append(k, v.toString());
    });
    const res = await axios.post(`${API_URL}/education/trainings`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data.data;
  },

  update: async (id: number, payload: any): Promise<Training> => {
    const formData = new FormData();
    Object.entries(payload).forEach(([k, v]) => {
      if (v !== undefined && v !== null) formData.append(k, v.toString());
    });
    const res = await axios.put(`${API_URL}/education/trainings/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/education/trainings/${id}`);
  }
};
