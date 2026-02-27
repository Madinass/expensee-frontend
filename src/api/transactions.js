import api from './axiosConfig';

export const transactionsAPI = {
  getAll: (params) => api.get('/transactions/paginated', { params }),
  
  getSummary: (params) => api.get('/transactions/summary', { params }),
  
  getById: (id) => api.get(`/transactions/${id}`),
  
  create: (data) => api.post('/transactions', data),
  
  update: (id, data) => api.put(`/transactions/${id}`, data),
  
  delete: (id) => api.delete(`/transactions/${id}`),
  
  filter: (params) => api.get('/transactions/filter', { params }),
  
  search: (keyword) => api.get('/transactions/search', { params: { keyword } }),
  
  getAllAdmin: () => api.get('/transactions/admin/all')
};