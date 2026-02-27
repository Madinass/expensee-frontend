import api from './axiosConfig';

export const authAPI = {
  login: (email, password) => 
    api.post('/auth/login', { email, password }),

  register: (fullName, email, password) =>
    api.post('/auth/register', { fullName, email, password }),

  logout: (token) =>
    api.post('/auth/logout', null, {
      headers: { Authorization: `Bearer ${token}` }
    }),

  validateToken: (token) =>
    api.get('/auth/validate', {
      headers: { Authorization: `Bearer ${token}` }
    })
};