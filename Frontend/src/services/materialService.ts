// src/services/materialService.ts
import axios from 'axios';
import { MaterialEducativo } from '../types/material';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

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
  }
};
