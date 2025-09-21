import api from './api';

export const taskService = {
  // Get all tasks
  getTasks: () => api.get('/taches'),

  // Get task by ID
  getTaskById: (id) => api.get(`/taches/${id}`),

  // Create new task
  createTask: (taskData) => api.post('/taches', taskData),

  // Update task
  updateTask: (id, taskData) => api.put(`/taches/${id}`, taskData),

  // Delete task
  deleteTask: (id) => api.delete(`/taches/${id}`),

  // Get task permissions
  getTaskPermissions: (taskId) => api.get(`/taches/${taskId}/permissions`),

  // Add permission to task
  addPermission: (taskId, permissionData) => api.post(`/taches/${taskId}/permissions`, permissionData),

  // Remove permission from task
  removePermission: (taskId, userId) => api.delete(`/taches/${taskId}/permissions/${userId}`),

  // Mark task as complete
  markAsComplete: (id) => api.patch(`/taches/${id}/complete`)
};