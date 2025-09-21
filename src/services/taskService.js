import api from './api';

export const taskService = {
  // Get all tasks
  getTasks: async () => {
    try {
      const response = await api.get('/taches');
      return response.data;
    } catch (error) {
      console.error('Erreur getTasks:', error.response?.data);
      throw error;
    }
  },

  // Get task by ID
  getTaskById: async (id) => {
    try {
      const response = await api.get(`/taches/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Erreur lors de la récupération de la tâche');
    }
  },

  // Create task
  createTask: async (taskData) => {
    try {
      const response = await api.post('/taches', taskData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Erreur lors de la création de la tâche');
    }
  },

  // Update task
  updateTask: async (id, data) => {
    try {
      const response = await api.put(`/taches/${id}`, data);
      return response.data;
    } catch (error) {
      console.error('Erreur updateTask:', error.response?.data);
      throw error;
    }
  },

  // Delete task
  deleteTask: async (id) => {
    try {
      const response = await api.delete(`/taches/${id}`);
      return response.data;
    } catch (error) {
      console.error('Erreur deleteTask:', error.response?.data);
      throw error;
    }
  },

  // Mark task as complete
  markAsComplete: async (id) => {
    try {
      const response = await api.patch(`/taches/${id}/termine`);
      return response.data;
    } catch (error) {
      console.error('Erreur markAsComplete:', error.response?.data);
      throw error;
    }
  }
};