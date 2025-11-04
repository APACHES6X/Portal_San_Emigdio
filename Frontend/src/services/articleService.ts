import axios from 'axios';
import { Article, ArticleFormData } from '../types/article';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const articleService = {
  getAll: async (): Promise<Article[]> => {
    try {
      const response = await axios.get(`${API_URL}/education/articles`);
      return response.data.data; // 👈 igual que en actividades
    } catch (error) {
      console.error('Error fetching articles:', error);
      throw error;
    }
  },

  getById: async (id: number): Promise<Article> => {
    const response = await axios.get(`${API_URL}/education/articles/${id}`);
    return response.data.data;
  },

  create: async (articleData: ArticleFormData): Promise<Article> => {
    const formData = new FormData();
    Object.entries(articleData).forEach(([key, value]) => {
      if (key === 'file' && value instanceof File) {
        formData.append('file', value);
      } else if (value !== null && value !== undefined) {
        formData.append(key, value.toString());
      }
    });

    const response = await axios.post(`${API_URL}/education/articles`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  },

  update: async (id: number, articleData: Partial<ArticleFormData>): Promise<Article> => {
    const formData = new FormData();
    Object.entries(articleData).forEach(([key, value]) => {
      if (key === 'file' && value instanceof File) {
        formData.append('file', value);
      } else if (value !== null && value !== undefined) {
        formData.append(key, value.toString());
      }
    });

    const response = await axios.put(`${API_URL}/education/articles/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/education/articles/${id}`);
  },

  downloadArticle: async (id: number): Promise<Blob> => {
    const response = await axios.get(`${API_URL}/education/articles/${id}/download`, {
      responseType: 'blob',
    });
    return response.data;
  }
};
