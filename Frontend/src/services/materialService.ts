// src/services/materialService.ts
import axios from 'axios';
import { MaterialEducativo, MaterialEducativoCreate, MaterialEducativoUpdate } from '../types/material';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const MaterialService = {
  // Obtener todos los materiales
  getAllMaterials: async (): Promise<MaterialEducativo[]> => {
    try {
      const response = await axios.get(`${API_URL}/education/materials`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching materials:', error);
      throw error;
    }
  },

  // Obtener un material por ID
  getMaterialById: async (id: number): Promise<MaterialEducativo> => {
    try {
      const response = await axios.get(`${API_URL}/education/materials/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching material ${id}:`, error);
      throw error;
    }
  },

  // Crear un nuevo material
  createMaterial: async (formData: FormData): Promise<MaterialEducativo> => {
    try {
      const token = localStorage.getItem('token');
      console.log('TOKEN ENVIADO:', token);

      
      console.log('Enviando FormData:', formData);
      for (const [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      const response = await axios.post(`${API_URL}/education/materials`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.data;
    } catch (error: any) {
      console.error('Error creating material:', error.response?.data);
      throw error;
    }
  },

  updateMaterial: async (id: number, formData: FormData): Promise<MaterialEducativo> => {
    try {
      const token = localStorage.getItem('token');

      const response = await axios.put(`${API_URL}/education/materials/${id}`, formData, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.data;
    } catch (error: any) {
      console.error(`Error updating material ${id}:`, error.response?.data);
      throw error;
    }
  },

 deleteMaterial: async (id: number): Promise<void> => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No token found");

        await axios.delete(`${API_URL}/education/materials/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      } catch (error) {
        console.error(`Error deleting material ${id}:`, error);
        throw error;
      }
    }
};
