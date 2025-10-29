import axios from 'axios';
import { Activity } from '../types/activity';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const ActivityService = {
  getAllActivities: async (): Promise<Activity[]> => {
    try {
      const response = await axios.get(`${API_URL}/education/activities`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching activities:', error);
      throw error;
    }
  },

  getActivityById: async (id: number): Promise<Activity> => {
    try {
      const response = await axios.get(`${API_URL}/education/activities/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching activity ${id}:`, error);
      throw error;
    }
  }
};