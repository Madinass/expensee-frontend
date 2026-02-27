import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request интерсептор
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    console.log('Token in request:', token); // Debug үшін
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response интерсептор
api.interceptors.response.use(
  (response) => {
    console.log('Response success:', response.config.url);
    return response;
  },
  (error) => {
    console.error('Response error:', error.response?.status, error.config?.url);
    
    if (error.response?.status === 401) {
      console.log('401 error - logging out');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    if (error.response?.status === 403) {
      console.log('403 error - access denied');
      // 403 қатесі үшін логин бетіне бағыттамаймыз
    }
    
    return Promise.reject(error);
  }
);

export default api;