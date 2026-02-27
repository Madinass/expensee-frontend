import api from './axiosConfig';

export const usersAPI = {
  getCurrent: () => api.get('/users/me'),
  
  updateProfile: (data) => api.put('/users/me', data),
  
  changePassword: (oldPassword, newPassword) =>
    api.post('/users/change-password', { oldPassword, newPassword }),
  
  getAll: () => api.get('/users'),
  
  deleteUser: (id) => api.delete(`/users/${id}`)
};