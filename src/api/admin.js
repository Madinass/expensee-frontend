// // import api from './axiosConfig';

// // export const adminAPI = {
// //   getSummary: () => api.get('/admin/statistics/summary'),
  
// //   getStatistics: () => api.get('/admin/statistics/financial-overview'),
  
// //   getUsers: () => api.get('/admin/users'),
  
// //   updateUserStatus: (id, enabled) =>
// //     api.put(`/admin/users/${id}/status`, null, { params: { enabled } }),
  
// //   getTransactions: () => api.get('/admin/transactions'),
  
// //   createBackup: () => api.post('/admin/system/backup'),
  
// //   cleanup: (daysOld) => api.post('/admin/system/cleanup', null, { params: { daysOld } })
// // };

// import api from './axiosConfig';

// export const adminAPI = {
//   getSummary: () => api.get('/admin/statistics/summary'),
  
//   getStatistics: (params) => api.get('/admin/statistics/financial-overview', { params }),
  
//   getUsers: () => api.get('/admin/users'),
  
//   getUserById: (id) => api.get(`/admin/users/${id}`),
  
//   getUserTransactions: (userId) => api.get(`/admin/users/${userId}/transactions`),
  
//   updateUserStatus: (id, enabled) =>
//     api.put(`/admin/users/${id}/status`, null, { params: { enabled } }),
  
//   getTransactions: () => api.get('/admin/transactions'),
  
//   createBackup: () => api.post('/admin/system/backup'),
  
//   cleanup: (daysOld) => api.post('/admin/system/cleanup', null, { params: { daysOld } }),
  
//   // Қосымша API-лер (бэкендте болса)
//   getDailyStatistics: (date) => api.get(`/admin/statistics/daily?date=${date}`),
  
//   getTopUsers: (limit) => api.get(`/admin/statistics/top-users?limit=${limit}`),
  
//   getSystemInfo: () => api.get('/admin/system/info'),
  
//   deleteAnyUser: (id) => api.delete(`/admin/users/${id}`),
  
//   deleteAnyTransaction: (id) => api.delete(`/admin/transactions/${id}`)
// };

// api/admin.js
import api from './axiosConfig';

export const adminAPI = {
  getSummary: () => api.get('/admin/statistics/summary'),
  
  getStatistics: (params) => api.get('/admin/statistics/financial-overview', { params }),
  
  getUsers: () => api.get('/admin/users'),
  
  getUserById: (id) => api.get(`/admin/users/${id}`),
  
  getUserTransactions: (userId) => api.get(`/admin/users/${userId}/transactions`),
  
  updateUserStatus: (id, enabled) =>
    api.put(`/admin/users/${id}/status`, null, { params: { enabled } }),
  
  // РӨЛ ӨЗГЕРТУ ФУНКЦИЯЛАРЫ
  updateUserRole: (id, role, add = true) =>
    api.put(`/admin/users/${id}/role`, null, { params: { role, add } }),
  
  getUsersByRole: (role) => api.get('/admin/users/by-role', { params: { role } }),
  
  getTransactions: () => api.get('/admin/transactions'),
  
  createBackup: () => api.post('/admin/system/backup'),
  
  cleanup: (daysOld) => api.post('/admin/system/cleanup', null, { params: { daysOld } }),
  
  // Қосымша API-лер
  getDailyStatistics: (date) => api.get(`/admin/statistics/daily?date=${date}`),
  
  getTopUsers: (limit) => api.get(`/admin/statistics/top-users?limit=${limit}`),
  
  getSystemInfo: () => api.get('/admin/system/info'),
  
  deleteAnyUser: (id) => api.delete(`/admin/users/${id}`),
  
  deleteAnyTransaction: (id) => api.delete(`/admin/transactions/${id}`)
};