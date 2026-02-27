import api from './axiosConfig';

export const categoriesAPI = {
  getAll: () => api.get('/categories'),
  
  getByType: (type) => api.get('/categories', { params: { type } }),
  
  create: (data) => api.post('/categories', data),
  
  update: (id, data) => api.put(`/categories/${id}`, data),
  
  delete: (id) => api.delete(`/categories/${id}`)
};