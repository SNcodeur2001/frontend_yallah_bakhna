import axios from 'axios';
import { authService } from './authService'; // Correction du chemin d'importation

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Intercepteur pour les requêtes
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour les réponses
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Si erreur 403 ou 401
    if ((error.response?.status === 403 || error.response?.status === 401) && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Redirection vers login si pas de token
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/login';
        return Promise.reject(error);
      }

      // Tentative de rafraîchissement du token
      try {
        const response = await authService.refreshToken();
        const { token: newToken } = response.data;
        
        localStorage.setItem('token', `Bearer ${newToken}`);
        api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
        
        // Réessayer la requête originale avec le nouveau token
        originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Si le rafraîchissement échoue, déconnexion
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;