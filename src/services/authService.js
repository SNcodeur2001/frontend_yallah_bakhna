import api from './api';

export const authService = {
  // Login user
  login: (credentials) => api.post('/auth/login', credentials),

  // Register user
  register: (userData) => api.post('/auth/register', userData),

  // Logout user
  logout: () => api.post('/auth/logout'),

  // Get current user profile
  getProfile: () => api.get('/auth/profile'),

  // Refresh token
  refreshToken: () => api.post('/auth/refresh')
};