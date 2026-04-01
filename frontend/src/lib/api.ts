import axios from 'axios';

// Create a generic API client
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Pointing directly to Express backend
  headers: {
    'Content-Type': 'application/json',
  },
});

// Setup JWT Interceptors
api.interceptors.request.use(
  (config) => {
    // We are on the client side, retrieve the token from localStorage
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('nexus_token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Global handling for 401 Unauthorized
    if (error.response && error.response.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('nexus_token');
        // Let the UI components handle redirect by observing auth state
      }
    }
    return Promise.reject(error);
  }
);

export default api;
