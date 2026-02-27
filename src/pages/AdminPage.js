// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { adminAPI } from '../api/admin';
// import { usersAPI } from '../api/users';
// import { transactionsAPI } from '../api/transactions';
// import toast from 'react-hot-toast';
// import '../styles/admin.css';

// const AdminPage = () => {
//   const { user } = useAuth();
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [users, setUsers] = useState([]);
//   const [transactions, setTransactions] = useState([]);
//   const [stats, setStats] = useState({});
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (user?.role === 'ADMIN') {
//       fetchAdminData();
//     }
//   }, [activeTab, user]);

//   const fetchAdminData = async () => {
//     try {
//       setLoading(true);

//       switch (activeTab) {
//         case 'users':
//           const usersResponse = await usersAPI.getAll();
//           setUsers(usersResponse.data || []);
//           break;
        
//         case 'transactions':
//           const transactionsResponse = await transactionsAPI.getAllAdmin();
//           setTransactions(transactionsResponse.data || []);
//           break;
        
//         case 'statistics':
//           const statsResponse = await adminAPI.getStatistics();
//           setStats(statsResponse.data || {});
//           break;
        
//         default:
//           const summaryResponse = await adminAPI.getSummary();
//           setStats(summaryResponse.data || {});
//           break;
//       }
//     } catch (error) {
//       toast.error('Админ деректерін жүктеу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUserStatusChange = async (userId, enabled) => {
//     try {
//       await adminAPI.updateUserStatus(userId, enabled);
//       toast.success('Пайдаланушы статусы өзгертілді');
//       fetchAdminData();
//     } catch (error) {
//       toast.error('Статусты өзгерту қатесі');
//     }
//   };

//   const handleDeleteUser = async (userId) => {
//     if (window.confirm('Пайдаланушыны жоюға сенімдісіз бе?')) {
//       try {
//         await usersAPI.deleteUser(userId);
//         toast.success('Пайдаланушы жойылды');
//         fetchAdminData();
//       } catch (error) {
//         toast.error('Жою қатесі');
//       }
//     }
//   };

//   const handleDeleteTransaction = async (transactionId) => {
//     if (window.confirm('Транзакцияны жоюға сенімдісіз бе?')) {
//       try {
//         await transactionsAPI.delete(transactionId);
//         toast.success('Транзакция жойылды');
//         fetchAdminData();
//       } catch (error) {
//         toast.error('Жою қатесі');
//       }
//     }
//   };

//   if (user?.role !== 'ADMIN') {
//     return (
//       <div className="admin-error">
//         <h2>Қол жеткізу құқығы жоқ</h2>
//         <p>Бұл бетке тек администраторлар кіре алады.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="admin-container">
//       <div className="admin-header">
//         <h1>Админ панелі</h1>
//         <p>Жүйені басқару панелі</p>
//       </div>

//       <div className="admin-tabs">
//         {['dashboard', 'users', 'transactions', 'statistics'].map(tab => (
//           <button
//             key={tab}
//             className={`admin-tab-btn ${activeTab === tab ? 'active' : ''}`}
//             onClick={() => setActiveTab(tab)}
//           >
//             {tab === 'dashboard' && 'Басқару тақтасы'}
//             {tab === 'users' && 'Пайдаланушылар'}
//             {tab === 'transactions' && 'Транзакциялар'}
//             {tab === 'statistics' && 'Статистика'}
//           </button>
//         ))}
//       </div>

//       <div className="admin-content">
//         {loading ? (
//           <div className="loading-container">
//             <div className="spinner"></div>
//           </div>
//         ) : (
//           <>
//             {activeTab === 'dashboard' && (
//               <div className="admin-dashboard">
//                 <div className="admin-stats-grid">
//                   <div className="admin-stat-card">
//                     <h3>Жалпы пайдаланушылар</h3>
//                     <p className="stat-value">{stats.totalUsers || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Белсенді пайдаланушылар</h3>
//                     <p className="stat-value">{stats.activeUsers || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Жалпы транзакциялар</h3>
//                     <p className="stat-value">{stats.totalTransactions || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Жүйе балансы</h3>
//                     <p className="stat-value">
//                       {stats.systemBalance ? `${stats.systemBalance.toLocaleString()} ₸` : '0 ₸'}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="admin-actions">
//                   <h3>Жүйе әрекеттері</h3>
//                   <div className="action-buttons">
//                     <button className="btn-secondary">
//                       Резервтік көшірме жасау
//                     </button>
//                     <button className="btn-secondary">
//                       Ескі деректерді тазалау
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'users' && (
//               <div className="users-table">
//                 <table>
//                   <thead>
//                     <tr>
//                       <th>Аты-жөні</th>
//                       <th>Email</th>
//                       <th>Тіркелген күні</th>
//                       <th>Статус</th>
//                       <th>Рөл</th>
//                       <th>Әрекеттер</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {users.map(userItem => (
//                       <tr key={userItem.id}>
//                         <td>{userItem.fullName}</td>
//                         <td>{userItem.email}</td>
//                         <td>
//                           {userItem.createdAt ? new Date(userItem.createdAt).toLocaleDateString('kk-KZ') : '-'}
//                         </td>
//                         <td>
//                           <span className={`status-badge ${userItem.enabled ? 'active' : 'inactive'}`}>
//                             {userItem.enabled ? 'Белсенді' : 'Белсенді емес'}
//                           </span>
//                         </td>
//                         <td>
//                           <span className="role-badge">
//                             {userItem.role === 'ADMIN' ? 'Админ' : 'Пайдаланушы'}
//                           </span>
//                         </td>
//                         <td>
//                           <button 
//                             className="btn-sm"
//                             onClick={() => handleUserStatusChange(userItem.id, !userItem.enabled)}
//                           >
//                             {userItem.enabled ? 'Өшіру' : 'Қосу'}
//                           </button>
//                           <button 
//                             className="btn-sm btn-danger"
//                             onClick={() => handleDeleteUser(userItem.id)}
//                           >
//                             Жою
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}

//             {activeTab === 'transactions' && (
//               <div className="transactions-table">
//                 <table>
//                   <thead>
//                     <tr>
//                       <th>Тақырып</th>
//                       <th>Сома</th>
//                       <th>Түрі</th>
//                       <th>Категория</th>
//                       <th>Пайдаланушы</th>
//                       <th>Күні</th>
//                       <th>Әрекеттер</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {transactions.map(transaction => (
//                       <tr key={transaction.id}>
//                         <td>{transaction.title}</td>
//                         <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                           {transaction.type === 'INCOME' ? '+' : '-'} 
//                           {transaction.amount?.toLocaleString()} ₸
//                         </td>
//                         <td>
//                           <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                             {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
//                           </span>
//                         </td>
//                         <td>{transaction.category}</td>
//                         <td>{transaction.userFullName}</td>
//                         <td>{transaction.date ? new Date(transaction.date).toLocaleDateString('kk-KZ') : '-'}</td>
//                         <td>
//                           <button 
//                             className="btn-sm btn-danger"
//                             onClick={() => handleDeleteTransaction(transaction.id)}
//                           >
//                             Жою
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}

//             {activeTab === 'statistics' && (
//               <div className="statistics-content">
//                 <div className="stat-card">
//                   <h3>Жүйе статистикасы</h3>
//                   <div className="stat-items">
//                     <div className="stat-item">
//                       <span className="label">Жалпы кіріс:</span>
//                       <span className="value">
//                         {stats.totalIncome ? `${stats.totalIncome.toLocaleString()} ₸` : '0 ₸'}
//                       </span>
//                     </div>
//                     <div className="stat-item">
//                       <span className="label">Жалпы шығын:</span>
//                       <span className="value">
//                         {stats.totalExpense ? `${stats.totalExpense.toLocaleString()} ₸` : '0 ₸'}
//                       </span>
//                     </div>
//                     <div className="stat-item">
//                       <span className="label">Орташа транзакция:</span>
//                       <span className="value">
//                         {stats.avgTransactionAmount ? `${stats.avgTransactionAmount.toLocaleString()} ₸` : '0 ₸'}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="stat-card">
//                   <h3>Пайдаланушылар статистикасы</h3>
//                   <div className="stat-items">
//                     <div className="stat-item">
//                       <span className="label">Белсенді пайдаланушылар:</span>
//                       <span className="value">{stats.activeUsers || 0}</span>
//                     </div>
//                     <div className="stat-item">
//                       <span className="label">Белсенді емес пайдаланушылар:</span>
//                       <span className="value">{stats.inactiveUsers || 0}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminPage;








// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { adminAPI } from '../api/admin';
// import { usersAPI } from '../api/users';
// import { transactionsAPI } from '../api/transactions';
// import toast from 'react-hot-toast';
// import '../styles/admin.css';

// const AdminPage = () => {
//   const { user } = useAuth();
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [users, setUsers] = useState([]);
//   const [transactions, setTransactions] = useState([]);
//   const [stats, setStats] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [dailyDate, setDailyDate] = useState(new Date().toISOString().split('T')[0]);
//   const [dailyStats, setDailyStats] = useState(null);
//   const [financialOverview, setFinancialOverview] = useState(null);
//   const [systemInfo, setSystemInfo] = useState(null);
//   const [topUsers, setTopUsers] = useState([]);
//   const [topLimit, setTopLimit] = useState(10);
//   const [startDate, setStartDate] = useState('');
//   const [endDate, setEndDate] = useState('');
//   const [cleanupDays, setCleanupDays] = useState(30);

//   useEffect(() => {
//     if (user?.role === 'ADMIN') {
//       fetchAdminData();
//     }
//   }, [activeTab, user]);

//   useEffect(() => {
//     if (activeTab === 'statistics') {
//       fetchFinancialOverview();
//     }
//   }, [startDate, endDate]);

//   const fetchAdminData = async () => {
//     try {
//       setLoading(true);

//       switch (activeTab) {
//         case 'users':
//           const usersResponse = await adminAPI.getUsers();
//           setUsers(usersResponse.data || []);
//           break;
        
//         case 'transactions':
//           const transactionsResponse = await adminAPI.getTransactions();
//           setTransactions(transactionsResponse.data || []);
//           break;
        
//         case 'statistics':
//           await Promise.all([
//             fetchStatsSummary(),
//             fetchDailyStats(),
//             fetchSystemInfo(),
//             fetchTopUsers()
//           ]);
//           break;
        
//         default:
//           await fetchStatsSummary();
//           break;
//       }
//     } catch (error) {
//       console.error('Admin data fetch error:', error);
//       toast.error('Админ деректерін жүктеу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchStatsSummary = async () => {
//     try {
//       const summaryResponse = await adminAPI.getSummary();
//       setStats(summaryResponse.data || {});
//     } catch (error) {
//       console.error('Stats summary error:', error);
//     }
//   };

//   const fetchDailyStats = async () => {
//     try {
//       // Бұл эндпоинт бэкендте болуы керек
//       // const response = await adminAPI.getDailyStatistics(dailyDate);
//       // setDailyStats(response.data);
      
//       // Уақытша деректер
//       setDailyStats({
//         date: dailyDate,
//         newUsers: 3,
//         newTransactions: 25,
//         dailyIncome: 150000,
//         dailyExpense: 120000,
//         mostActiveUser: "user@example.com"
//       });
//     } catch (error) {
//       console.error('Daily stats error:', error);
//     }
//   };

//   const fetchFinancialOverview = async () => {
//     try {
//       const params = {};
//       if (startDate) params.startDate = startDate;
//       if (endDate) params.endDate = endDate;
      
//       const response = await adminAPI.getStatistics();
//       setFinancialOverview(response.data || {});
//     } catch (error) {
//       console.error('Financial overview error:', error);
//     }
//   };

//   const fetchSystemInfo = async () => {
//     try {
//       // Бұл эндпоинт бэкендте болуы керек
//       // const response = await adminAPI.getSystemInfo();
//       // setSystemInfo(response.data);
      
//       // Уақытша деректер
//       setSystemInfo({
//         javaVersion: "17.0.1",
//         osName: "Windows 10",
//         totalMemory: "512 MB",
//         freeMemory: "256 MB",
//         maxMemory: "2048 MB",
//         availableProcessors: 8,
//         systemTime: new Date().toISOString()
//       });
//     } catch (error) {
//       console.error('System info error:', error);
//     }
//   };

//   const fetchTopUsers = async () => {
//     try {
//       // Бұл эндпоинт бэкендте болуы керек
//       // const response = await adminAPI.getTopUsers(topLimit);
//       // setTopUsers(response.data || []);
      
//       // Уақытша деректер
//       setTopUsers([
//         { username: "user1@example.com", transactionCount: 150, totalAmount: 500000 },
//         { username: "user2@example.com", transactionCount: 120, totalAmount: 450000 },
//         { username: "user3@example.com", transactionCount: 100, totalAmount: 400000 }
//       ]);
//     } catch (error) {
//       console.error('Top users error:', error);
//     }
//   };

//   const handleUserStatusChange = async (userId, enabled) => {
//     try {
//       await adminAPI.updateUserStatus(userId, enabled);
//       toast.success('Пайдаланушы статусы өзгертілді');
//       fetchAdminData();
//     } catch (error) {
//       toast.error('Статусты өзгерту қатесі');
//     }
//   };

//   const handleDeleteUser = async (userId) => {
//     if (window.confirm('Пайдаланушыны жоюға сенімдісіз бе?')) {
//       try {
//         await usersAPI.deleteUser(userId);
//         toast.success('Пайдаланушы жойылды');
//         fetchAdminData();
//       } catch (error) {
//         toast.error('Жою қатесі');
//       }
//     }
//   };

//   const handleDeleteTransaction = async (transactionId) => {
//     if (window.confirm('Транзакцияны жоюға сенімдісіз бе?')) {
//       try {
//         await transactionsAPI.delete(transactionId);
//         toast.success('Транзакция жойылды');
//         fetchAdminData();
//       } catch (error) {
//         toast.error('Жою қатесі');
//       }
//     }
//   };

//   const handleCreateBackup = async () => {
//     try {
//       await adminAPI.createBackup();
//       toast.success('Резервтік көшірме жасалды');
//     } catch (error) {
//       toast.error('Резервтік көшірме қатесі');
//     }
//   };

//   const handleCleanup = async () => {
//     if (window.confirm(`${cleanupDays} күннен ескі деректерді жоюға сенімдісіз бе?`)) {
//       try {
//         await adminAPI.cleanup(cleanupDays);
//         toast.success('Жүйе тазартылды');
//       } catch (error) {
//         toast.error('Тазарту қатесі');
//       }
//     }
//   };

//   const handleGetUserTransactions = async (userId) => {
//     try {
//       // Бұл эндпоинт бэкендте бар
//       const response = await adminAPI.getUserTransactions(userId);
//       console.log('User transactions:', response.data);
//       toast.success('Пайдаланушы транзакциялары алынды');
//     } catch (error) {
//       console.error('Get user transactions error:', error);
//     }
//   };

//   if (user?.role !== 'ADMIN') {
//     return (
//       <div className="admin-error">
//         <h2>Қол жеткізу құқығы жоқ</h2>
//         <p>Бұл бетке тек администраторлар кіре алады.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="admin-container">
//       <div className="admin-header">
//         <h1>Админ панелі</h1>
//         <p>Жүйені басқару панелі</p>
//       </div>

//       <div className="admin-tabs">
//         {['dashboard', 'users', 'transactions', 'statistics', 'system'].map(tab => (
//           <button
//             key={tab}
//             className={`admin-tab-btn ${activeTab === tab ? 'active' : ''}`}
//             onClick={() => setActiveTab(tab)}
//           >
//             {tab === 'dashboard' && 'Басқару тақтасы'}
//             {tab === 'users' && 'Пайдаланушылар'}
//             {tab === 'transactions' && 'Транзакциялар'}
//             {tab === 'statistics' && 'Статистика'}
//             {tab === 'system' && 'Жүйе'}
//           </button>
//         ))}
//       </div>

//       <div className="admin-content">
//         {loading ? (
//           <div className="loading-container">
//             <div className="spinner"></div>
//             <p>Жүктелуде...</p>
//           </div>
//         ) : (
//           <>
//             {activeTab === 'dashboard' && (
//               <div className="admin-dashboard">
//                 <div className="admin-stats-grid">
//                   <div className="admin-stat-card">
//                     <h3>Жалпы пайдаланушылар</h3>
//                     <p className="stat-value">{stats.totalUsers || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Белсенді пайдаланушылар</h3>
//                     <p className="stat-value">{stats.activeUsers || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Жалпы транзакциялар</h3>
//                     <p className="stat-value">{stats.totalTransactions || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Жүйе балансы</h3>
//                     <p className="stat-value">
//                       {stats.systemBalance ? `${stats.systemBalance.toLocaleString()} ₸` : '0 ₸'}
//                     </p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Белсенді емес пайдаланушылар</h3>
//                     <p className="stat-value">{stats.inactiveUsers || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Орташа транзакция</h3>
//                     <p className="stat-value">
//                       {stats.avgTransactionAmount ? `${stats.avgTransactionAmount.toLocaleString()} ₸` : '0 ₸'}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="admin-actions">
//                   <h3>Жүйе әрекеттері</h3>
//                   <div className="action-buttons">
//                     <button 
//                       className="btn-secondary"
//                       onClick={handleCreateBackup}
//                     >
//                       Резервтік көшірме жасау
//                     </button>
//                     <div className="cleanup-section">
//                       <input
//                         type="number"
//                         value={cleanupDays}
//                         onChange={(e) => setCleanupDays(e.target.value)}
//                         min="1"
//                         style={{ width: '80px', marginRight: '10px' }}
//                       />
//                       <button 
//                         className="btn-secondary"
//                         onClick={handleCleanup}
//                       >
//                         Ескі деректерді тазалау
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'users' && (
//               <div className="users-table-container">
//                 <div className="table-header">
//                   <h3>Пайдаланушылар тізімі</h3>
//                   <span className="count-badge">{users.length} пайдаланушы</span>
//                 </div>
                
//                 <div className="users-table">
//                   <table>
//                     <thead>
//                       <tr>
//                         <th>Аты-жөні</th>
//                         <th>Email</th>
//                         <th>Тіркелген күні</th>
//                         <th>Соңғы кіру</th>
//                         <th>Статус</th>
//                         <th>Рөл</th>
//                         <th>Валюта</th>
//                         <th>Әрекеттер</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {users.map(userItem => (
//                         <tr key={userItem.id}>
//                           <td>
//                             <div className="user-cell">
//                               <div className="user-avatar-small">
//                                 {userItem.fullName?.charAt(0) || 'U'}
//                               </div>
//                               <span>{userItem.fullName}</span>
//                             </div>
//                           </td>
//                           <td>{userItem.email}</td>
//                           <td>
//                             {userItem.createdAt ? new Date(userItem.createdAt).toLocaleDateString('kk-KZ') : '-'}
//                           </td>
//                           <td>
//                             {userItem.lastLogin ? new Date(userItem.lastLogin).toLocaleDateString('kk-KZ') : '-'}
//                           </td>
//                           <td>
//                             <span className={`status-badge ${userItem.enabled ? 'active' : 'inactive'}`}>
//                               {userItem.enabled ? 'Белсенді' : 'Белсенді емес'}
//                             </span>
//                           </td>
//                           <td>
//                             <span className="role-badge">
//                               {userItem.role === 'ADMIN' ? 'Админ' : 'Пайдаланушы'}
//                             </span>
//                           </td>
//                           <td>{userItem.currency || 'KZT'}</td>
//                           <td>
//                             <div className="action-buttons">
//                               <button 
//                                 className="btn-sm"
//                                 onClick={() => handleUserStatusChange(userItem.id, !userItem.enabled)}
//                                 title={userItem.enabled ? 'Өшіру' : 'Қосу'}
//                               >
//                                 {userItem.enabled ? '🔴' : '🟢'}
//                               </button>
//                               <button 
//                                 className="btn-sm btn-secondary"
//                                 onClick={() => handleGetUserTransactions(userItem.id)}
//                                 title="Транзакцияларды көру"
//                               >
//                                 📊
//                               </button>
//                               <button 
//                                 className="btn-sm btn-danger"
//                                 onClick={() => handleDeleteUser(userItem.id)}
//                                 title="Жою"
//                               >
//                                 🗑️
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'transactions' && (
//               <div className="transactions-table-container">
//                 <div className="table-header">
//                   <h3>Барлық транзакциялар</h3>
//                   <span className="count-badge">{transactions.length} транзакция</span>
//                 </div>
                
//                 <div className="transactions-table">
//                   <table>
//                     <thead>
//                       <tr>
//                         <th>Тақырып</th>
//                         <th>Сома</th>
//                         <th>Түрі</th>
//                         <th>Категория</th>
//                         <th>Пайдаланушы</th>
//                         <th>Күні</th>
//                         <th>Әрекеттер</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {transactions.map(transaction => (
//                         <tr key={transaction.id}>
//                           <td>
//                             <div className="transaction-title">
//                               <strong>{transaction.title}</strong>
//                               {transaction.description && (
//                                 <small className="description">{transaction.description}</small>
//                               )}
//                             </div>
//                           </td>
//                           <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                             {transaction.type === 'INCOME' ? '+' : '-'} 
//                             {transaction.amount?.toLocaleString()} ₸
//                           </td>
//                           <td>
//                             <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                               {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
//                             </span>
//                           </td>
//                           <td>{transaction.category}</td>
//                           <td>
//                             <div className="user-cell">
//                               <div className="user-avatar-small">
//                                 {transaction.userFullName?.charAt(0) || 'U'}
//                               </div>
//                               <span>{transaction.userFullName}</span>
//                             </div>
//                           </td>
//                           <td>{transaction.date ? new Date(transaction.date).toLocaleDateString('kk-KZ') : '-'}</td>
//                           <td>
//                             <button 
//                               className="btn-sm btn-danger"
//                               onClick={() => handleDeleteTransaction(transaction.id)}
//                               title="Жою"
//                             >
//                               🗑️
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'statistics' && (
//               <div className="statistics-content">
//                 <div className="stats-section">
//                   <h3>Жалпы статистика</h3>
//                   <div className="stats-grid">
//                     <div className="stat-card">
//                       <h4>Жүйе статистикасы</h4>
//                       <div className="stat-items">
//                         <div className="stat-item">
//                           <span className="label">Жалпы кіріс:</span>
//                           <span className="value">
//                             {stats.totalIncome ? `${stats.totalIncome.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Жалпы шығын:</span>
//                           <span className="value">
//                             {stats.totalExpense ? `${stats.totalExpense.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Орташа транзакция:</span>
//                           <span className="value">
//                             {stats.avgTransactionAmount ? `${stats.avgTransactionAmount.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="stat-card">
//                       <h4>Пайдаланушылар статистикасы</h4>
//                       <div className="stat-items">
//                         <div className="stat-item">
//                           <span className="label">Белсенді пайдаланушылар:</span>
//                           <span className="value">{stats.activeUsers || 0}</span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Белсенді емес пайдаланушылар:</span>
//                           <span className="value">{stats.inactiveUsers || 0}</span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Жалпы пайдаланушылар:</span>
//                           <span className="value">{stats.totalUsers || 0}</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="stats-section">
//                   <h3>Қаржылық шолу</h3>
//                   <div className="date-filters">
//                     <div className="filter-group">
//                       <label>Басталу күні:</label>
//                       <input
//                         type="date"
//                         value={startDate}
//                         onChange={(e) => setStartDate(e.target.value)}
//                       />
//                     </div>
//                     <div className="filter-group">
//                       <label>Аяқталу күні:</label>
//                       <input
//                         type="date"
//                         value={endDate}
//                         onChange={(e) => setEndDate(e.target.value)}
//                       />
//                     </div>
//                   </div>
                  
//                   {financialOverview && (
//                     <div className="financial-overview">
//                       <div className="overview-grid">
//                         <div className="overview-item">
//                           <span className="label">Кезең:</span>
//                           <span className="value">{financialOverview.period || '-'}</span>
//                         </div>
//                         <div className="overview-item">
//                           <span className="label">Жүйе кірісі:</span>
//                           <span className="value income">
//                             {financialOverview.totalSystemIncome ? `${financialOverview.totalSystemIncome.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="overview-item">
//                           <span className="label">Жүйе шығыны:</span>
//                           <span className="value expense">
//                             {financialOverview.totalSystemExpense ? `${financialOverview.totalSystemExpense.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="overview-item">
//                           <span className="label">Табыс:</span>
//                           <span className="value positive">
//                             {financialOverview.systemProfit ? `${financialOverview.systemProfit.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 <div className="stats-section">
//                   <h3>Ең активті пайдаланушылар</h3>
//                   <div className="top-users-controls">
//                     <div className="filter-group">
//                       <label>Көрсету саны:</label>
//                       <select
//                         value={topLimit}
//                         onChange={(e) => setTopLimit(e.target.value)}
//                       >
//                         <option value="5">5</option>
//                         <option value="10">10</option>
//                         <option value="20">20</option>
//                         <option value="50">50</option>
//                       </select>
//                     </div>
//                   </div>
                  
//                   {topUsers.length > 0 ? (
//                     <div className="top-users-list">
//                       <table>
//                         <thead>
//                           <tr>
//                             <th>#</th>
//                             <th>Пайдаланушы</th>
//                             <th>Транзакция саны</th>
//                             <th>Жалпы сома</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {topUsers.map((user, index) => (
//                             <tr key={index}>
//                               <td>{index + 1}</td>
//                               <td>{user.username}</td>
//                               <td>{user.transactionCount}</td>
//                               <td className="amount">{user.totalAmount?.toLocaleString()} ₸</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="no-data">Деректер жоқ</p>
//                   )}
//                 </div>
//               </div>
//             )}

//             {activeTab === 'system' && (
//               <div className="system-content">
//                 <h3>Жүйе ақпараты</h3>
                
//                 {systemInfo ? (
//                   <div className="system-info-grid">
//                     <div className="info-card">
//                       <h4>Техникалық ақпарат</h4>
//                       <div className="info-items">
//                         <div className="info-item">
//                           <span className="label">Java нұсқасы:</span>
//                           <span className="value">{systemInfo.javaVersion}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Операциялық жүйе:</span>
//                           <span className="value">{systemInfo.osName}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Процессорлар:</span>
//                           <span className="value">{systemInfo.availableProcessors}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Жүйе уақыты:</span>
//                           <span className="value">
//                             {new Date(systemInfo.systemTime).toLocaleString('kk-KZ')}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="info-card">
//                       <h4>Жад статистикасы</h4>
//                       <div className="info-items">
//                         <div className="info-item">
//                           <span className="label">Жалпы жад:</span>
//                           <span className="value">{systemInfo.totalMemory}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Бос жад:</span>
//                           <span className="value">{systemInfo.freeMemory}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Максималды жад:</span>
//                           <span className="value">{systemInfo.maxMemory}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Пайдаланылуда:</span>
//                           <span className="value">
//                             {((parseInt(systemInfo.totalMemory) - parseInt(systemInfo.freeMemory)) / parseInt(systemInfo.maxMemory) * 100).toFixed(1)}%
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ) : (
//                   <p>Жүйе ақпараты жүктелуде...</p>
//                 )}

//                 <div className="system-actions">
//                   <h4>Жүйе әрекеттері</h4>
//                   <div className="action-grid">
//                     <div className="action-card">
//                       <h5>Резервтік көшірме</h5>
//                       <p>Барлық деректердің резервтік көшірмесін жасау</p>
//                       <button 
//                         className="btn-primary"
//                         onClick={handleCreateBackup}
//                       >
//                         Резервтік көшірме жасау
//                       </button>
//                     </div>

//                     <div className="action-card">
//                       <h5>Жүйені тазарту</h5>
//                       <p>Ескі деректерді жою</p>
//                       <div className="cleanup-controls">
//                         <input
//                           type="number"
//                           value={cleanupDays}
//                           onChange={(e) => setCleanupDays(e.target.value)}
//                           min="1"
//                           placeholder="Күн саны"
//                         />
//                         <button 
//                           className="btn-danger"
//                           onClick={handleCleanup}
//                         >
//                           Тазарту
//                         </button>
//                       </div>
//                       <small>{cleanupDays} күннен ескі деректер жойылады</small>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminPage;










// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { adminAPI } from '../api/admin';
// import { usersAPI } from '../api/users';
// import { transactionsAPI } from '../api/transactions';
// import toast from 'react-hot-toast';
// import '../styles/admin.css';

// const AdminPage = () => {
//   const { user } = useAuth();
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [users, setUsers] = useState([]);
//   const [transactions, setTransactions] = useState([]);
//   const [stats, setStats] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [dailyDate, setDailyDate] = useState(new Date().toISOString().split('T')[0]);
//   const [dailyStats, setDailyStats] = useState(null);
//   const [financialOverview, setFinancialOverview] = useState(null);
//   const [systemInfo, setSystemInfo] = useState(null);
//   const [topUsers, setTopUsers] = useState([]);
//   const [topLimit, setTopLimit] = useState(10);
//   const [startDate, setStartDate] = useState('');
//   const [endDate, setEndDate] = useState('');
//   const [cleanupDays, setCleanupDays] = useState(30);
  
//   // Рөл өзгерту модалдық терезесі үшін state
//   const [roleChangeModal, setRoleChangeModal] = useState({
//     show: false,
//     userId: null,
//     userName: '',
//     currentRole: '',
//     newRole: 'USER',
//     loading: false
//   });

//   useEffect(() => {
//     if (user?.role === 'ADMIN') {
//       fetchAdminData();
//     }
//   }, [activeTab, user]);

//   useEffect(() => {
//     if (activeTab === 'statistics') {
//       fetchFinancialOverview();
//     }
//   }, [startDate, endDate]);

//   const fetchAdminData = async () => {
//     try {
//       setLoading(true);

//       switch (activeTab) {
//         case 'users':
//           const usersResponse = await adminAPI.getUsers();
//           setUsers(usersResponse.data || []);
//           break;
        
//         case 'transactions':
//           const transactionsResponse = await adminAPI.getTransactions();
//           setTransactions(transactionsResponse.data || []);
//           break;
        
//         case 'statistics':
//           await Promise.all([
//             fetchStatsSummary(),
//             fetchDailyStats(),
//             fetchSystemInfo(),
//             fetchTopUsers()
//           ]);
//           break;
        
//         default:
//           await fetchStatsSummary();
//           break;
//       }
//     } catch (error) {
//       console.error('Admin data fetch error:', error);
//       toast.error('Админ деректерін жүктеу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchStatsSummary = async () => {
//     try {
//       const summaryResponse = await adminAPI.getSummary();
//       setStats(summaryResponse.data || {});
//     } catch (error) {
//       console.error('Stats summary error:', error);
//     }
//   };

//   const fetchDailyStats = async () => {
//     try {
//       // Бұл эндпоинт бэкендте болуы керек
//       // const response = await adminAPI.getDailyStatistics(dailyDate);
//       // setDailyStats(response.data);
      
//       // Уақытша деректер
//       setDailyStats({
//         date: dailyDate,
//         newUsers: 3,
//         newTransactions: 25,
//         dailyIncome: 150000,
//         dailyExpense: 120000,
//         mostActiveUser: "user@example.com"
//       });
//     } catch (error) {
//       console.error('Daily stats error:', error);
//     }
//   };

//   const fetchFinancialOverview = async () => {
//     try {
//       const params = {};
//       if (startDate) params.startDate = startDate;
//       if (endDate) params.endDate = endDate;
      
//       const response = await adminAPI.getStatistics(params);
//       setFinancialOverview(response.data || {});
//     } catch (error) {
//       console.error('Financial overview error:', error);
//     }
//   };

//   const fetchSystemInfo = async () => {
//     try {
//       // Бұл эндпоинт бэкендте болуы керек
//       // const response = await adminAPI.getSystemInfo();
//       // setSystemInfo(response.data);
      
//       // Уақытша деректер
//       setSystemInfo({
//         javaVersion: "17.0.1",
//         osName: navigator.platform,
//         totalMemory: "512 MB",
//         freeMemory: "256 MB",
//         maxMemory: "2048 MB",
//         availableProcessors: navigator.hardwareConcurrency || 4,
//         systemTime: new Date().toISOString()
//       });
//     } catch (error) {
//       console.error('System info error:', error);
//     }
//   };

//   const fetchTopUsers = async () => {
//     try {
//       // Бұл эндпоинт бэкендте болуы керек
//       // const response = await adminAPI.getTopUsers(topLimit);
//       // setTopUsers(response.data || []);
      
//       // Уақытша деректер
//       setTopUsers([
//         { username: "user1@example.com", transactionCount: 150, totalAmount: 500000 },
//         { username: "user2@example.com", transactionCount: 120, totalAmount: 450000 },
//         { username: "user3@example.com", transactionCount: 100, totalAmount: 400000 }
//       ]);
//     } catch (error) {
//       console.error('Top users error:', error);
//     }
//   };

//   // РӨЛДІ ӨЗГЕРТУ ФУНКЦИЯЛАРЫ

//   const openRoleChangeModal = (userItem) => {
//     setRoleChangeModal({
//       show: true,
//       userId: userItem.id,
//       userName: userItem.fullName || userItem.email,
//       currentRole: userItem.role || 'USER',
//       newRole: userItem.role || 'USER',
//       loading: false
//     });
//   };

//   const closeRoleChangeModal = () => {
//     setRoleChangeModal({
//       show: false,
//       userId: null,
//       userName: '',
//       currentRole: '',
//       newRole: 'USER',
//       loading: false
//     });
//   };

//   const handleRoleChange = async () => {
//     const { userId, newRole } = roleChangeModal;
    
//     if (!userId || !newRole) {
//       toast.error('Рөлді таңдаңыз');
//       return;
//     }

//     try {
//       setRoleChangeModal(prev => ({ ...prev, loading: true }));
      
//       // Бекендте /admin/users/{id}/role эндпоинті болуы керек
//       // Егер жоқ болса, уақытша шешім
//       toast.warning('Рөлді өзгерту функциясы дайын емес. Бекенд API қажет.');
      
//       // Уақытша: бекенд API жоқ болса, фронтендте жаңарту
//       setUsers(prevUsers => 
//         prevUsers.map(u => 
//           u.id === userId ? { ...u, role: newRole } : u
//         )
//       );
      
//       toast.success(`Пайдаланушы рөлі "${newRole}" болып өзгертілді`);
//       closeRoleChangeModal();
      
//     } catch (error) {
//       console.error('Role change error:', error);
//       toast.error('Рөлді өзгерту қатесі');
//       setRoleChangeModal(prev => ({ ...prev, loading: false }));
//     }
//   };

//   const updateUserRole = async (userId, newRole) => {
//     try {
//       // Егер бекендте API болса, мынаны қолданыңыз:
//       // const response = await adminAPI.updateUserRole(userId, newRole);
      
//       // Уақытша фронтенд жаңарту
//       setUsers(prevUsers => 
//         prevUsers.map(u => 
//           u.id === userId ? { ...u, role: newRole } : u
//         )
//       );
      
//       toast.success(`Рөл "${newRole}" болып өзгертілді`);
//     } catch (error) {
//       console.error('Update role error:', error);
//       toast.error('Рөлді жаңарту қатесі');
//     }
//   };

//   const handleUserStatusChange = async (userId, enabled) => {
//     try {
//       await adminAPI.updateUserStatus(userId, enabled);
//       toast.success('Пайдаланушы статусы өзгертілді');
//       fetchAdminData();
//     } catch (error) {
//       toast.error('Статусты өзгерту қатесі');
//     }
//   };

//   const handleDeleteUser = async (userId) => {
//     if (window.confirm('Пайдаланушыны жоюға сенімдісіз бе?')) {
//       try {
//         await usersAPI.deleteUser(userId);
//         toast.success('Пайдаланушы жойылды');
//         fetchAdminData();
//       } catch (error) {
//         toast.error('Жою қатесі');
//       }
//     }
//   };

//   const handleDeleteTransaction = async (transactionId) => {
//     if (window.confirm('Транзакцияны жоюға сенімдісіз бе?')) {
//       try {
//         await transactionsAPI.delete(transactionId);
//         toast.success('Транзакция жойылды');
//         fetchAdminData();
//       } catch (error) {
//         toast.error('Жою қатесі');
//       }
//     }
//   };

//   const handleCreateBackup = async () => {
//     try {
//       await adminAPI.createBackup();
//       toast.success('Резервтік көшірме жасалды');
//     } catch (error) {
//       toast.error('Резервтік көшірме қатесі');
//     }
//   };

//   const handleCleanup = async () => {
//     if (window.confirm(`${cleanupDays} күннен ескі деректерді жоюға сенімдісіз бе?`)) {
//       try {
//         await adminAPI.cleanup(cleanupDays);
//         toast.success('Жүйе тазартылды');
//       } catch (error) {
//         toast.error('Тазарту қатесі');
//       }
//     }
//   };

//   const handleGetUserTransactions = async (userId) => {
//     try {
//       // Бұл эндпоинт бэкендте бар
//       const response = await adminAPI.getUserTransactions(userId);
//       console.log('User transactions:', response.data);
//       toast.success('Пайдаланушы транзакциялары алынды');
//     } catch (error) {
//       console.error('Get user transactions error:', error);
//       toast.error('Транзакцияларды алу қатесі');
//     }
//   };

//   if (user?.role !== 'ADMIN') {
//     return (
//       <div className="admin-error">
//         <h2>Қол жеткізу құқығы жоқ</h2>
//         <p>Бұл бетке тек администраторлар кіре алады.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="admin-container">
//       <div className="admin-header">
//         <h1>Админ панелі</h1>
//         <p>Жүйені басқару панелі</p>
//       </div>

//       <div className="admin-tabs">
//         {['dashboard', 'users', 'transactions', 'statistics', 'system'].map(tab => (
//           <button
//             key={tab}
//             className={`admin-tab-btn ${activeTab === tab ? 'active' : ''}`}
//             onClick={() => setActiveTab(tab)}
//           >
//             {tab === 'dashboard' && 'Басқару тақтасы'}
//             {tab === 'users' && 'Пайдаланушылар'}
//             {tab === 'transactions' && 'Транзакциялар'}
//             {tab === 'statistics' && 'Статистика'}
//             {tab === 'system' && 'Жүйе'}
//           </button>
//         ))}
//       </div>

//       <div className="admin-content">
//         {loading ? (
//           <div className="loading-container">
//             <div className="spinner"></div>
//             <p>Жүктелуде...</p>
//           </div>
//         ) : (
//           <>
//             {activeTab === 'dashboard' && (
//               <div className="admin-dashboard">
//                 <div className="admin-stats-grid">
//                   <div className="admin-stat-card">
//                     <h3>Жалпы пайдаланушылар</h3>
//                     <p className="stat-value">{stats.totalUsers || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Белсенді пайдаланушылар</h3>
//                     <p className="stat-value">{stats.activeUsers || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Жалпы транзакциялар</h3>
//                     <p className="stat-value">{stats.totalTransactions || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Жүйе балансы</h3>
//                     <p className="stat-value">
//                       {stats.systemBalance ? `${stats.systemBalance.toLocaleString()} ₸` : '0 ₸'}
//                     </p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Белсенді емес пайдаланушылар</h3>
//                     <p className="stat-value">{stats.inactiveUsers || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <h3>Орташа транзакция</h3>
//                     <p className="stat-value">
//                       {stats.avgTransactionAmount ? `${stats.avgTransactionAmount.toLocaleString()} ₸` : '0 ₸'}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="admin-actions">
//                   <h3>Жүйе әрекеттері</h3>
//                   <div className="action-buttons">
//                     <button 
//                       className="btn-secondary"
//                       onClick={handleCreateBackup}
//                     >
//                       Резервтік көшірме жасау
//                     </button>
//                     <div className="cleanup-section">
//                       <input
//                         type="number"
//                         value={cleanupDays}
//                         onChange={(e) => setCleanupDays(e.target.value)}
//                         min="1"
//                         style={{ width: '80px', marginRight: '10px' }}
//                       />
//                       <button 
//                         className="btn-secondary"
//                         onClick={handleCleanup}
//                       >
//                         Ескі деректерді тазалау
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'users' && (
//               <div className="users-table-container">
//                 <div className="table-header">
//                   <h3>Пайдаланушылар тізімі</h3>
//                   <span className="count-badge">{users.length} пайдаланушы</span>
//                 </div>
                
//                 <div className="users-table">
//                   <table>
//                     <thead>
//                       <tr>
//                         <th>Аты-жөні</th>
//                         <th>Email</th>
//                         <th>Тіркелген күні</th>
//                         <th>Соңғы кіру</th>
//                         <th>Статус</th>
//                         <th>Рөл</th>
//                         <th>Валюта</th>
//                         <th>Әрекеттер</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {users.map(userItem => (
//                         <tr key={userItem.id}>
//                           <td>
//                             <div className="user-cell">
//                               <div className="user-avatar-small">
//                                 {userItem.fullName?.charAt(0) || 'U'}
//                               </div>
//                               <span>{userItem.fullName}</span>
//                             </div>
//                           </td>
//                           <td>{userItem.email}</td>
//                           <td>
//                             {userItem.createdAt ? new Date(userItem.createdAt).toLocaleDateString('kk-KZ') : '-'}
//                           </td>
//                           <td>
//                             {userItem.lastLogin ? new Date(userItem.lastLogin).toLocaleDateString('kk-KZ') : '-'}
//                           </td>
//                           <td>
//                             <span className={`status-badge ${userItem.enabled ? 'active' : 'inactive'}`}>
//                               {userItem.enabled ? 'Белсенді' : 'Белсенді емес'}
//                             </span>
//                           </td>
//                           <td>
//                             <span className={`role-badge ${userItem.role === 'ADMIN' ? 'admin' : 'user'}`}>
//                               {userItem.role === 'ADMIN' ? 'Админ' : 'Пайдаланушы'}
//                             </span>
//                           </td>
//                           <td>{userItem.currency || 'KZT'}</td>
//                           <td>
//                             <div className="action-buttons">
//                               {/* Рөлді өзгерту түймесі */}
//                               <button 
//                                 className="btn-sm btn-primary"
//                                 onClick={() => openRoleChangeModal(userItem)}
//                                 title="Рөлді өзгерту"
//                               >
//                                 👑
//                               </button>
                              
//                               <button 
//                                 className="btn-sm"
//                                 onClick={() => handleUserStatusChange(userItem.id, !userItem.enabled)}
//                                 title={userItem.enabled ? 'Өшіру' : 'Қосу'}
//                               >
//                                 {userItem.enabled ? '🔴' : '🟢'}
//                               </button>
//                               <button 
//                                 className="btn-sm btn-secondary"
//                                 onClick={() => handleGetUserTransactions(userItem.id)}
//                                 title="Транзакцияларды көру"
//                               >
//                                 📊
//                               </button>
//                               <button 
//                                 className="btn-sm btn-danger"
//                                 onClick={() => handleDeleteUser(userItem.id)}
//                                 title="Жою"
//                               >
//                                 🗑️
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'transactions' && (
//               <div className="transactions-table-container">
//                 <div className="table-header">
//                   <h3>Барлық транзакциялар</h3>
//                   <span className="count-badge">{transactions.length} транзакция</span>
//                 </div>
                
//                 <div className="transactions-table">
//                   <table>
//                     <thead>
//                       <tr>
//                         <th>Тақырып</th>
//                         <th>Сома</th>
//                         <th>Түрі</th>
//                         <th>Категория</th>
//                         <th>Пайдаланушы</th>
//                         <th>Күні</th>
//                         <th>Әрекеттер</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {transactions.map(transaction => (
//                         <tr key={transaction.id}>
//                           <td>
//                             <div className="transaction-title">
//                               <strong>{transaction.title}</strong>
//                               {transaction.description && (
//                                 <small className="description">{transaction.description}</small>
//                               )}
//                             </div>
//                           </td>
//                           <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                             {transaction.type === 'INCOME' ? '+' : '-'} 
//                             {transaction.amount?.toLocaleString()} ₸
//                           </td>
//                           <td>
//                             <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                               {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
//                             </span>
//                           </td>
//                           <td>{transaction.category}</td>
//                           <td>
//                             <div className="user-cell">
//                               <div className="user-avatar-small">
//                                 {transaction.userFullName?.charAt(0) || 'U'}
//                               </div>
//                               <span>{transaction.userFullName}</span>
//                             </div>
//                           </td>
//                           <td>{transaction.date ? new Date(transaction.date).toLocaleDateString('kk-KZ') : '-'}</td>
//                           <td>
//                             <button 
//                               className="btn-sm btn-danger"
//                               onClick={() => handleDeleteTransaction(transaction.id)}
//                               title="Жою"
//                             >
//                               🗑️
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'statistics' && (
//               <div className="statistics-content">
//                 <div className="stats-section">
//                   <h3>Жалпы статистика</h3>
//                   <div className="stats-grid">
//                     <div className="stat-card">
//                       <h4>Жүйе статистикасы</h4>
//                       <div className="stat-items">
//                         <div className="stat-item">
//                           <span className="label">Жалпы кіріс:</span>
//                           <span className="value">
//                             {stats.totalIncome ? `${stats.totalIncome.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Жалпы шығын:</span>
//                           <span className="value">
//                             {stats.totalExpense ? `${stats.totalExpense.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Орташа транзакция:</span>
//                           <span className="value">
//                             {stats.avgTransactionAmount ? `${stats.avgTransactionAmount.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="stat-card">
//                       <h4>Пайдаланушылар статистикасы</h4>
//                       <div className="stat-items">
//                         <div className="stat-item">
//                           <span className="label">Белсенді пайдаланушылар:</span>
//                           <span className="value">{stats.activeUsers || 0}</span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Белсенді емес пайдаланушылар:</span>
//                           <span className="value">{stats.inactiveUsers || 0}</span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Жалпы пайдаланушылар:</span>
//                           <span className="value">{stats.totalUsers || 0}</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="stats-section">
//                   <h3>Қаржылық шолу</h3>
//                   <div className="date-filters">
//                     <div className="filter-group">
//                       <label>Басталу күні:</label>
//                       <input
//                         type="date"
//                         value={startDate}
//                         onChange={(e) => setStartDate(e.target.value)}
//                       />
//                     </div>
//                     <div className="filter-group">
//                       <label>Аяқталу күні:</label>
//                       <input
//                         type="date"
//                         value={endDate}
//                         onChange={(e) => setEndDate(e.target.value)}
//                       />
//                     </div>
//                   </div>
                  
//                   {financialOverview && (
//                     <div className="financial-overview">
//                       <div className="overview-grid">
//                         <div className="overview-item">
//                           <span className="label">Кезең:</span>
//                           <span className="value">{financialOverview.period || '-'}</span>
//                         </div>
//                         <div className="overview-item">
//                           <span className="label">Жүйе кірісі:</span>
//                           <span className="value income">
//                             {financialOverview.totalSystemIncome ? `${financialOverview.totalSystemIncome.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="overview-item">
//                           <span className="label">Жүйе шығыны:</span>
//                           <span className="value expense">
//                             {financialOverview.totalSystemExpense ? `${financialOverview.totalSystemExpense.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="overview-item">
//                           <span className="label">Табыс:</span>
//                           <span className="value positive">
//                             {financialOverview.systemProfit ? `${financialOverview.systemProfit.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 <div className="stats-section">
//                   <h3>Ең активті пайдаланушылар</h3>
//                   <div className="top-users-controls">
//                     <div className="filter-group">
//                       <label>Көрсету саны:</label>
//                       <select
//                         value={topLimit}
//                         onChange={(e) => setTopLimit(e.target.value)}
//                       >
//                         <option value="5">5</option>
//                         <option value="10">10</option>
//                         <option value="20">20</option>
//                         <option value="50">50</option>
//                       </select>
//                     </div>
//                   </div>
                  
//                   {topUsers.length > 0 ? (
//                     <div className="top-users-list">
//                       <table>
//                         <thead>
//                           <tr>
//                             <th>#</th>
//                             <th>Пайдаланушы</th>
//                             <th>Транзакция саны</th>
//                             <th>Жалпы сома</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {topUsers.map((user, index) => (
//                             <tr key={index}>
//                               <td>{index + 1}</td>
//                               <td>{user.username}</td>
//                               <td>{user.transactionCount}</td>
//                               <td className="amount">{user.totalAmount?.toLocaleString()} ₸</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="no-data">Деректер жоқ</p>
//                   )}
//                 </div>
//               </div>
//             )}

//             {activeTab === 'system' && (
//               <div className="system-content">
//                 <h3>Жүйе ақпараты</h3>
                
//                 {systemInfo ? (
//                   <div className="system-info-grid">
//                     <div className="info-card">
//                       <h4>Техникалық ақпарат</h4>
//                       <div className="info-items">
//                         <div className="info-item">
//                           <span className="label">Java нұсқасы:</span>
//                           <span className="value">{systemInfo.javaVersion}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Операциялық жүйе:</span>
//                           <span className="value">{systemInfo.osName}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Процессорлар:</span>
//                           <span className="value">{systemInfo.availableProcessors}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Жүйе уақыты:</span>
//                           <span className="value">
//                             {new Date(systemInfo.systemTime).toLocaleString('kk-KZ')}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="info-card">
//                       <h4>Жад статистикасы</h4>
//                       <div className="info-items">
//                         <div className="info-item">
//                           <span className="label">Жалпы жад:</span>
//                           <span className="value">{systemInfo.totalMemory}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Бос жад:</span>
//                           <span className="value">{systemInfo.freeMemory}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Максималды жад:</span>
//                           <span className="value">{systemInfo.maxMemory}</span>
//                         </div>
//                         <div className="info-item">
//                           <span className="label">Пайдаланылуда:</span>
//                           <span className="value">
//                             {((parseInt(systemInfo.totalMemory) - parseInt(systemInfo.freeMemory)) / parseInt(systemInfo.maxMemory) * 100).toFixed(1)}%
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ) : (
//                   <p>Жүйе ақпараты жүктелуде...</p>
//                 )}

//                 <div className="system-actions">
//                   <h4>Жүйе әрекеттері</h4>
//                   <div className="action-grid">
//                     <div className="action-card">
//                       <h5>Резервтік көшірме</h5>
//                       <p>Барлық деректердің резервтік көшірмесін жасау</p>
//                       <button 
//                         className="btn-primary"
//                         onClick={handleCreateBackup}
//                       >
//                         Резервтік көшірме жасау
//                       </button>
//                     </div>

//                     <div className="action-card">
//                       <h5>Жүйені тазарту</h5>
//                       <p>Ескі деректерді жою</p>
//                       <div className="cleanup-controls">
//                         <input
//                           type="number"
//                           value={cleanupDays}
//                           onChange={(e) => setCleanupDays(e.target.value)}
//                           min="1"
//                           placeholder="Күн саны"
//                         />
//                         <button 
//                           className="btn-danger"
//                           onClick={handleCleanup}
//                         >
//                           Тазарту
//                         </button>
//                       </div>
//                       <small>{cleanupDays} күннен ескі деректер жойылады</small>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       {/* Рөл өзгерту модалдық терезесі */}
//       {roleChangeModal.show && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h3>Рөлді өзгерту</h3>
//               <button className="close-btn" onClick={closeRoleChangeModal}>×</button>
//             </div>
            
//             <div className="modal-body">
//               <div className="role-change-info">
//                 <p><strong>Пайдаланушы:</strong> {roleChangeModal.userName}</p>
//                 <p><strong>Қазіргі рөл:</strong> 
//                   <span className={`current-role ${roleChangeModal.currentRole}`}>
//                     {roleChangeModal.currentRole === 'ADMIN' ? 'Админ' : 'Пайдаланушы'}
//                   </span>
//                 </p>
//               </div>
              
//               <div className="form-group">
//                 <label>Жаңа рөл</label>
//                 <select
//                   value={roleChangeModal.newRole}
//                   onChange={(e) => setRoleChangeModal(prev => ({ ...prev, newRole: e.target.value }))}
//                   className="role-select"
//                 >
//                   <option value="USER">Пайдаланушы</option>
//                   <option value="ADMIN">Администратор</option>
//                 </select>
//               </div>
              
//               <div className="warning-message">
//                 <p>⚠️ <strong>Назар аударыңыз:</strong></p>
//                 <p>Админ рөлін беру пайдаланушыға толық құқық береді:</p>
//                 <ul>
//                   <li>Барлық пайдаланушыларды көру</li>
//                   <li>Барлық транзакцияларды көру және жою</li>
//                   <li>Жүйе статистикасын көру</li>
//                   <li>Админ панеліне кіру</li>
//                 </ul>
//               </div>
//             </div>
            
//             <div className="modal-actions">
//               <button 
//                 type="button" 
//                 className="btn-secondary"
//                 onClick={closeRoleChangeModal}
//                 disabled={roleChangeModal.loading}
//               >
//                 Бас тарту
//               </button>
//               <button 
//                 type="button" 
//                 className="btn-primary"
//                 onClick={handleRoleChange}
//                 disabled={roleChangeModal.loading || roleChangeModal.currentRole === roleChangeModal.newRole}
//               >
//                 {roleChangeModal.loading ? 'Өзгертілуде...' : 'Рөлді өзгерту'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminPage; 




// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { adminAPI } from '../api/admin';
// import { usersAPI } from '../api/users';
// import { transactionsAPI } from '../api/transactions';
// import toast from 'react-hot-toast';
// import '../styles/admin.css';

// const AdminPage = () => {
//   const { user } = useAuth();
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [users, setUsers] = useState([]);
//   const [transactions, setTransactions] = useState([]);
//   const [stats, setStats] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [startDate, setStartDate] = useState('');
//   const [endDate, setEndDate] = useState('');
//   const [cleanupDays, setCleanupDays] = useState(30);
  
//   // Рөл өзгерту модалдық терезесі
//   const [roleChangeModal, setRoleChangeModal] = useState({
//     show: false,
//     userId: null,
//     userName: '',
//     currentRoles: [],
//     newRole: 'USER',
//     isAdding: true,
//     loading: false
//   });

//   useEffect(() => {
//     if (user?.role === 'ADMIN') {
//       fetchAdminData();
//     }
//   }, [activeTab, user]);

//   const fetchAdminData = async () => {
//     try {
//       setLoading(true);

//       switch (activeTab) {
//         case 'users':
//           await fetchUsers();
//           break;
        
//         case 'transactions':
//           await fetchTransactions();
//           break;
        
//         case 'statistics':
//           await fetchStatsSummary();
//           break;
        
//         default:
//           await fetchStatsSummary();
//           break;
//       }
//     } catch (error) {
//       console.error('Admin data fetch error:', error);
//       toast.error('Админ деректерін жүктеу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchUsers = async () => {
//     try {
//       const response = await adminAPI.getUsers();
//       const usersWithRoles = response.data.map(userItem => ({
//         ...userItem,
//         role: userItem.roles && userItem.roles.includes('ADMIN') ? 'ADMIN' : 'USER',
//         roles: userItem.roles || ['USER']
//       }));
//       setUsers(usersWithRoles);
//     } catch (error) {
//       console.error('Fetch users error:', error);
//       toast.error('Пайдаланушыларды жүктеу қатесі');
//     }
//   };

//   const fetchTransactions = async () => {
//     try {
//       const response = await adminAPI.getTransactions();
//       setTransactions(response.data || []);
//     } catch (error) {
//       console.error('Fetch transactions error:', error);
//       toast.error('Транзакцияларды жүктеу қатесі');
//     }
//   };

//   const fetchStatsSummary = async () => {
//     try {
//       const response = await adminAPI.getSummary();
//       setStats(response.data || {});
//     } catch (error) {
//       console.error('Stats summary error:', error);
//     }
//   };

//   const fetchFinancialOverview = async () => {
//     try {
//       const params = {};
//       if (startDate) params.startDate = startDate;
//       if (endDate) params.endDate = endDate;
      
//       const response = await adminAPI.getStatistics(params);
//       setStats(prev => ({ ...prev, financialOverview: response.data }));
//     } catch (error) {
//       console.error('Financial overview error:', error);
//     }
//   };

//   // РӨЛ ӨЗГЕРТУ ФУНКЦИЯЛАРЫ
//   const openRoleChangeModal = (userItem) => {
//     const currentRoles = userItem.roles || [];
//     const isAdmin = currentRoles.includes('ADMIN');
    
//     setRoleChangeModal({
//       show: true,
//       userId: userItem.id,
//       userName: userItem.fullName || userItem.email,
//       currentRoles: currentRoles,
//       newRole: isAdmin ? 'ADMIN' : 'USER',
//       isAdding: !isAdmin,
//       loading: false
//     });
//   };

//   const closeRoleChangeModal = () => {
//     setRoleChangeModal({
//       show: false,
//       userId: null,
//       userName: '',
//       currentRoles: [],
//       newRole: 'USER',
//       isAdding: true,
//       loading: false
//     });
//   };

//   const handleRoleChange = async () => {
//     const { userId, newRole, isAdding } = roleChangeModal;
    
//     if (!userId || !newRole) {
//       toast.error('Рөлді таңдаңыз');
//       return;
//     }

//     try {
//       setRoleChangeModal(prev => ({ ...prev, loading: true }));
      
//       // API шақыру
//       await adminAPI.updateUserRole(userId, newRole, isAdding);
      
//       // Жергілікті жаңарту
//       setUsers(prevUsers => 
//         prevUsers.map(u => {
//           if (u.id === userId) {
//             const roles = new Set(u.roles || []);
//             if (isAdding) {
//               roles.add(newRole);
//             } else {
//               roles.delete(newRole);
//             }
            
//             if (roles.size === 0) {
//               roles.add('USER');
//             }
            
//             return {
//               ...u,
//               roles: Array.from(roles),
//               role: roles.has('ADMIN') ? 'ADMIN' : 'USER'
//             };
//           }
//           return u;
//         })
//       );
      
//       toast.success(
//         isAdding 
//           ? `Пайдаланушыға "${newRole}" рөлі берілді`
//           : `Пайдаланушыдан "${newRole}" рөлі алынды`
//       );
//       closeRoleChangeModal();
      
//     } catch (error) {
//       console.error('Role change error:', error);
//       toast.error(error.response?.data?.message || 'Рөлді өзгерту қатесі');
//       setRoleChangeModal(prev => ({ ...prev, loading: false }));
//     }
//   };

//   const handleUserStatusChange = async (userId, enabled) => {
//     try {
//       await adminAPI.updateUserStatus(userId, enabled);
      
//       setUsers(prevUsers => 
//         prevUsers.map(u => 
//           u.id === userId ? { ...u, enabled } : u
//         )
//       );
      
//       toast.success(
//         enabled 
//           ? 'Пайдаланушы белсенді түрде қосылды'
//           : 'Пайдаланушы өшірілді'
//       );
//     } catch (error) {
//       console.error('Status change error:', error);
//       toast.error('Статусты өзгерту қатесі');
//     }
//   };

//   const handleDeleteUser = async (userId) => {
//     if (window.confirm('Пайдаланушыны жоюға сенімдісіз бе? Бұл әрекетті кері қайтару мүмкін емес.')) {
//       try {
//         await adminAPI.deleteAnyUser(userId);
        
//         setUsers(prevUsers => prevUsers.filter(u => u.id !== userId));
        
//         toast.success('Пайдаланушы сәтті жойылды');
//       } catch (error) {
//         console.error('Delete user error:', error);
//         toast.error(error.response?.data?.message || 'Жою қатесі');
//       }
//     }
//   };

//   const handleDeleteTransaction = async (transactionId) => {
//     if (window.confirm('Транзакцияны жоюға сенімдісіз бе?')) {
//       try {
//         await adminAPI.deleteAnyTransaction(transactionId);
        
//         setTransactions(prevTransactions => 
//           prevTransactions.filter(t => t.id !== transactionId)
//         );
        
//         toast.success('Транзакция жойылды');
//       } catch (error) {
//         console.error('Delete transaction error:', error);
//         toast.error('Жою қатесі');
//       }
//     }
//   };

//   const handleCreateBackup = async () => {
//     try {
//       await adminAPI.createBackup();
//       toast.success('Резервтік көшірме жасалды');
//     } catch (error) {
//       console.error('Backup error:', error);
//       toast.error('Резервтік көшірме қатесі');
//     }
//   };

//   const handleCleanup = async () => {
//     if (window.confirm(`${cleanupDays} күннен ескі деректерді жоюға сенімдісіз бе?`)) {
//       try {
//         await adminAPI.cleanup(cleanupDays);
//         toast.success('Жүйе тазартылды');
//       } catch (error) {
//         console.error('Cleanup error:', error);
//         toast.error('Тазарту қатесі');
//       }
//     }
//   };

//   const handleGetUserTransactions = async (userId) => {
//     try {
//       const response = await adminAPI.getUserTransactions(userId);
//       console.log('User transactions:', response.data);
      
//       // Транзакцияларды көрсету үшін
//       setTransactions(response.data);
//       setActiveTab('transactions');
      
//       toast.success(`${response.data.length} транзакция табылды`);
//     } catch (error) {
//       console.error('Get user transactions error:', error);
//       toast.error('Транзакцияларды алу қатесі');
//     }
//   };

//   // Жалғыз админды тексеру
//   const isLastAdmin = (userItem) => {
//     const adminUsers = users.filter(u => 
//       u.roles && u.roles.includes('ADMIN') && u.enabled
//     );
//     return userItem.roles && userItem.roles.includes('ADMIN') && adminUsers.length <= 1;
//   };

//   if (user?.role !== 'ADMIN') {
//     return (
//       <div className="admin-error">
//         <h2>Қол жеткізу құқығы жоқ</h2>
//         <p>Бұл бетке тек администраторлар кіре алады.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="admin-container">
//       <div className="admin-header">
//         <h1>Админ панелі</h1>
//         <p>Жүйені басқару панелі</p>
//       </div>

//       <div className="admin-tabs">
//         <button
//           className={`admin-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
//           onClick={() => setActiveTab('dashboard')}
//         >
//           Басқару тақтасы
//         </button>
//         <button
//           className={`admin-tab-btn ${activeTab === 'users' ? 'active' : ''}`}
//           onClick={() => setActiveTab('users')}
//         >
//           Пайдаланушылар
//         </button>
//         <button
//           className={`admin-tab-btn ${activeTab === 'transactions' ? 'active' : ''}`}
//           onClick={() => setActiveTab('transactions')}
//         >
//           Транзакциялар
//         </button>
//         <button
//           className={`admin-tab-btn ${activeTab === 'statistics' ? 'active' : ''}`}
//           onClick={() => setActiveTab('statistics')}
//         >
//           Статистика
//         </button>
//       </div>

//       <div className="admin-content">
//         {loading ? (
//           <div className="loading-container">
//             <div className="spinner"></div>
//             <p>Жүктелуде...</p>
//           </div>
//         ) : (
//           <>
//             {activeTab === 'dashboard' && (
//               <div className="admin-dashboard">
//                 <div className="admin-stats-grid">
//                   <div className="admin-stat-card">
//                     <div className="stat-icon">👥</div>
//                     <h3>Жалпы пайдаланушылар</h3>
//                     <p className="stat-value">{stats.totalUsers || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <div className="stat-icon">✅</div>
//                     <h3>Белсенді пайдаланушылар</h3>
//                     <p className="stat-value">{stats.activeUsers || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <div className="stat-icon">📊</div>
//                     <h3>Жалпы транзакциялар</h3>
//                     <p className="stat-value">{stats.totalTransactions || 0}</p>
//                   </div>
//                   <div className="admin-stat-card">
//                     <div className="stat-icon">💰</div>
//                     <h3>Жүйе балансы</h3>
//                     <p className="stat-value">
//                       {stats.systemBalance ? `${stats.systemBalance.toLocaleString()} ₸` : '0 ₸'}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="admin-actions">
//                   <h3>Жүйе әрекеттері</h3>
//                   <div className="action-buttons">
//                     <button 
//                       className="btn-secondary"
//                       onClick={handleCreateBackup}
//                     >
//                       📂 Резервтік көшірме жасау
//                     </button>
//                     <div className="cleanup-section">
//                       <input
//                         type="number"
//                         value={cleanupDays}
//                         onChange={(e) => setCleanupDays(e.target.value)}
//                         min="1"
//                         className="cleanup-input"
//                       />
//                       <button 
//                         className="btn-secondary"
//                         onClick={handleCleanup}
//                       >
//                         🧹 Тазалау
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'users' && (
//               <div className="users-table-container">
//                 <div className="table-header">
//                   <h3>Пайдаланушылар тізімі</h3>
//                   <span className="count-badge">{users.length} пайдаланушы</span>
//                 </div>
                
//                 <div className="users-table">
//                   <table>
//                     <thead>
//                       <tr>
//                         <th>Аты-жөні</th>
//                         <th>Email</th>
//                         <th>Тіркелген күні</th>
//                         <th>Статус</th>
//                         <th>Рөл</th>
//                         <th>Валюта</th>
//                         <th>Әрекеттер</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {users.map(userItem => {
//                         const isUserLastAdmin = isLastAdmin(userItem);
//                         const roles = userItem.roles || ['USER'];
                        
//                         return (
//                           <tr key={userItem.id}>
//                             <td>
//                               <div className="user-cell">
//                                 <div className="user-avatar-small">
//                                   {userItem.fullName?.charAt(0) || 'U'}
//                                 </div>
//                                 <span>{userItem.fullName}</span>
//                               </div>
//                             </td>
//                             <td>{userItem.email}</td>
//                             <td>
//                               {userItem.createdAt ? new Date(userItem.createdAt).toLocaleDateString('kk-KZ') : '-'}
//                             </td>
//                             <td>
//                               <span className={`status-badge ${userItem.enabled ? 'active' : 'inactive'}`}>
//                                 {userItem.enabled ? 'Белсенді' : 'Өшірілген'}
//                               </span>
//                             </td>
//                             <td>
//                               <div className="roles-container">
//                                 {roles.map(role => (
//                                   <span 
//                                     key={role} 
//                                     className={`role-badge ${role === 'ADMIN' ? 'admin' : 'user'}`}
//                                   >
//                                     {role === 'ADMIN' ? 'Админ' : 'Пайдаланушы'}
//                                   </span>
//                                 ))}
//                               </div>
//                             </td>
//                             <td>{userItem.currency || 'KZT'}</td>
//                             <td>
//                               <div className="action-buttons">
//                                 {/* Рөлді өзгерту */}
//                                 <button 
//                                   className={`btn-sm ${roles.includes('ADMIN') ? 'btn-warning' : 'btn-primary'}`}
//                                   onClick={() => openRoleChangeModal(userItem)}
//                                   title={roles.includes('ADMIN') ? 'Админ рөлін алу' : 'Админ рөлін беру'}
//                                   disabled={isUserLastAdmin && roles.includes('ADMIN')}
//                                 >
//                                   {roles.includes('ADMIN') ? '👑 Алу' : '👤 Беру'}
//                                 </button>
                                
//                                 {/* Статусты өзгерту */}
//                                 <button 
//                                   className={`btn-sm ${userItem.enabled ? 'btn-danger' : 'btn-success'}`}
//                                   onClick={() => handleUserStatusChange(userItem.id, !userItem.enabled)}
//                                   title={userItem.enabled ? 'Өшіру' : 'Қосу'}
//                                   disabled={isUserLastAdmin && userItem.enabled}
//                                 >
//                                   {userItem.enabled ? '🔴 Өшіру' : '🟢 Қосу'}
//                                 </button>
                                
//                                 {/* Транзакцияларды көру */}
//                                 <button 
//                                   className="btn-sm btn-info"
//                                   onClick={() => handleGetUserTransactions(userItem.id)}
//                                   title="Транзакцияларды көру"
//                                 >
//                                   📊 Көру
//                                 </button>
                                
//                                 {/* Жою */}
//                                 <button 
//                                   className="btn-sm btn-danger"
//                                   onClick={() => handleDeleteUser(userItem.id)}
//                                   title="Жою"
//                                   disabled={isUserLastAdmin}
//                                 >
//                                   🗑️ Жою
//                                 </button>
//                               </div>
                              
//                               {isUserLastAdmin && (
//                                 <small className="warning-text">
//                                   ⚠️ Бұл соңғы белсенді админ
//                                 </small>
//                               )}
//                             </td>
//                           </tr>
//                         );
//                       })}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'transactions' && (
//               <div className="transactions-table-container">
//                 <div className="table-header">
//                   <h3>Барлық транзакциялар</h3>
//                   <span className="count-badge">{transactions.length} транзакция</span>
//                 </div>
                
//                 <div className="transactions-table">
//                   <table>
//                     <thead>
//                       <tr>
//                         <th>Тақырып</th>
//                         <th>Сома</th>
//                         <th>Түрі</th>
//                         <th>Категория</th>
//                         <th>Пайдаланушы</th>
//                         <th>Күні</th>
//                         <th>Әрекеттер</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {transactions.map(transaction => (
//                         <tr key={transaction.id}>
//                           <td>
//                             <div className="transaction-title">
//                               <strong>{transaction.title}</strong>
//                               {transaction.description && (
//                                 <small className="description">{transaction.description}</small>
//                               )}
//                             </div>
//                           </td>
//                           <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                             {transaction.type === 'INCOME' ? '+' : '-'} 
//                             {transaction.amount?.toLocaleString()} ₸
//                           </td>
//                           <td>
//                             <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                               {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
//                             </span>
//                           </td>
//                           <td>{transaction.category}</td>
//                           <td>
//                             <div className="user-cell">
//                               <div className="user-avatar-small">
//                                 {transaction.userFullName?.charAt(0) || 'U'}
//                               </div>
//                               <span>{transaction.userFullName || transaction.userEmail || 'Белгісіз'}</span>
//                             </div>
//                           </td>
//                           <td>{transaction.date ? new Date(transaction.date).toLocaleDateString('kk-KZ') : '-'}</td>
//                           <td>
//                             <button 
//                               className="btn-sm btn-danger"
//                               onClick={() => handleDeleteTransaction(transaction.id)}
//                               title="Жою"
//                             >
//                               🗑️ Жою
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'statistics' && (
//               <div className="statistics-content">
//                 <div className="stats-section">
//                   <h3>Жалпы статистика</h3>
//                   <div className="stats-grid">
//                     <div className="stat-card">
//                       <h4>Қаржылық статистика</h4>
//                       <div className="stat-items">
//                         <div className="stat-item">
//                           <span className="label">Жалпы кіріс:</span>
//                           <span className="value income">
//                             {stats.totalIncome ? `${stats.totalIncome.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Жалпы шығын:</span>
//                           <span className="value expense">
//                             {stats.totalExpense ? `${stats.totalExpense.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Жүйе балансы:</span>
//                           <span className="value positive">
//                             {stats.systemBalance ? `${stats.systemBalance.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="stat-card">
//                       <h4>Пайдаланушылар статистикасы</h4>
//                       <div className="stat-items">
//                         <div className="stat-item">
//                           <span className="label">Жалпы пайдаланушылар:</span>
//                           <span className="value">{stats.totalUsers || 0}</span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Белсенді пайдаланушылар:</span>
//                           <span className="value">{stats.activeUsers || 0}</span>
//                         </div>
//                         <div className="stat-item">
//                           <span className="label">Белсенді емес пайдаланушылар:</span>
//                           <span className="value">{stats.inactiveUsers || 0}</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="stats-section">
//                   <h3>Қаржылық шолу</h3>
//                   <div className="date-filters">
//                     <div className="filter-group">
//                       <label>Басталу күні:</label>
//                       <input
//                         type="date"
//                         value={startDate}
//                         onChange={(e) => setStartDate(e.target.value)}
//                       />
//                     </div>
//                     <div className="filter-group">
//                       <label>Аяқталу күні:</label>
//                       <input
//                         type="date"
//                         value={endDate}
//                         onChange={(e) => setEndDate(e.target.value)}
//                       />
//                     </div>
//                     <button 
//                       className="btn-primary"
//                       onClick={fetchFinancialOverview}
//                     >
//                       Шолу алу
//                     </button>
//                   </div>
                  
//                   {stats.financialOverview && (
//                     <div className="financial-overview">
//                       <div className="overview-grid">
//                         <div className="overview-item">
//                           <span className="label">Кезең:</span>
//                           <span className="value">{stats.financialOverview.period || '-'}</span>
//                         </div>
//                         <div className="overview-item">
//                           <span className="label">Жүйе кірісі:</span>
//                           <span className="value income">
//                             {stats.financialOverview.totalSystemIncome ? `${stats.financialOverview.totalSystemIncome.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="overview-item">
//                           <span className="label">Жүйе шығыны:</span>
//                           <span className="value expense">
//                             {stats.financialOverview.totalSystemExpense ? `${stats.financialOverview.totalSystemExpense.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                         <div className="overview-item">
//                           <span className="label">Табыс:</span>
//                           <span className="value positive">
//                             {stats.financialOverview.systemProfit ? `${stats.financialOverview.systemProfit.toLocaleString()} ₸` : '0 ₸'}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       {/* Рөл өзгерту модалдық терезесі */}
//       {roleChangeModal.show && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h3>Рөлді басқару</h3>
//               <button className="close-btn" onClick={closeRoleChangeModal}>×</button>
//             </div>
            
//             <div className="modal-body">
//               <div className="role-change-info">
//                 <p><strong>Пайдаланушы:</strong> {roleChangeModal.userName}</p>
//                 <p><strong>Қазіргі рөлдер:</strong></p>
//                 <div className="current-roles">
//                   {roleChangeModal.currentRoles.map(role => (
//                     <span key={role} className={`role-badge-small ${role}`}>
//                       {role === 'ADMIN' ? 'Админ' : 'Пайдаланушы'}
//                     </span>
//                   ))}
//                 </div>
//               </div>
              
//               <div className="form-group">
//                 <label>
//                   {roleChangeModal.isAdding ? 'Рөл қосу' : 'Рөл алып тастау'}
//                 </label>
//                 <select
//                   value={roleChangeModal.newRole}
//                   onChange={(e) => setRoleChangeModal(prev => ({ ...prev, newRole: e.target.value }))}
//                   className="role-select"
//                   disabled={roleChangeModal.loading}
//                 >
//                   <option value="USER">Пайдаланушы</option>
//                   <option value="ADMIN">Администратор</option>
//                 </select>
//               </div>
              
//               <div className="warning-message">
//                 {roleChangeModal.isAdding ? (
//                   <>
//                     <p>⚠️ <strong>Админ рөлін беру:</strong></p>
//                     <ul>
//                       <li>Пайдаланушы админ панеліне кіре алады</li>
//                       <li>Барлық пайдаланушыларды көре алады</li>
//                       <li>Барлық транзакцияларды көре алады</li>
//                       <li>Барлық транзакцияларды жоя алады</li>
//                       <li>Пайдаланушыларды және олардың рөлдерін өзгерте алады</li>
//                     </ul>
//                   </>
//                 ) : (
//                   <>
//                     <p>⚠️ <strong>Админ рөлін алу:</strong></p>
//                     <ul>
//                       <li>Пайдаланушы админ құқықтарынан айырылады</li>
//                       <li>Админ панеліне кіре алмайды</li>
//                       <li>Тек өзінің транзакцияларын көре алады</li>
//                     </ul>
//                   </>
//                 )}
//               </div>
//             </div>
            
//             <div className="modal-actions">
//               <button 
//                 type="button" 
//                 className="btn-secondary"
//                 onClick={closeRoleChangeModal}
//                 disabled={roleChangeModal.loading}
//               >
//                 Бас тарту
//               </button>
//               <button 
//                 type="button" 
//                 className={`btn-${roleChangeModal.isAdding ? 'primary' : 'warning'}`}
//                 onClick={handleRoleChange}
//                 disabled={roleChangeModal.loading || 
//                   (roleChangeModal.currentRoles.includes(roleChangeModal.newRole) && roleChangeModal.isAdding) ||
//                   (!roleChangeModal.currentRoles.includes(roleChangeModal.newRole) && !roleChangeModal.isAdding)}
//               >
//                 {roleChangeModal.loading ? 'Өңделуде...' : 
//                  roleChangeModal.isAdding ? 'Рөл қосу' : 'Рөл алу'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminPage;



import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { adminAPI } from '../api/admin';
import { usersAPI } from '../api/users';
import { transactionsAPI } from '../api/transactions';
import toast from 'react-hot-toast';
import '../styles/admin.css';
import { useCurrency } from '../contexts/CurrencyContext';

const AdminPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [cleanupDays, setCleanupDays] = useState(30);
  const { formatCurrency } = useCurrency();
  
  // Рөл өзгерту модалдық терезесі
  const [roleChangeModal, setRoleChangeModal] = useState({
    show: false,
    userId: null,
    userName: '',
    currentRoles: [],
    newRole: 'USER',
    isAdding: true,
    loading: false
  });

  // ДОБАВЬТЕ ЭТУ ПРОВЕРКУ В НАЧАЛЕ КОМПОНЕНТА
  const isUserAdmin = user?.roles?.includes('ADMIN') || user?.role === 'ADMIN';

  console.log('AdminPage - User:', user);
  console.log('AdminPage - User roles:', user?.roles);
  console.log('AdminPage - Is user admin?', isUserAdmin);

  useEffect(() => {
    if (isUserAdmin) {
      fetchAdminData();
    }
  }, [activeTab, isUserAdmin]);

  const fetchAdminData = async () => {
    try {
      setLoading(true);

      switch (activeTab) {
        case 'users':
          await fetchUsers();
          break;
        
        case 'transactions':
          await fetchTransactions();
          break;
        
        case 'statistics':
          await fetchStatsSummary();
          break;
        
        default:
          await fetchStatsSummary();
          break;
      }
    } catch (error) {
      console.error('Admin data fetch error:', error);
      toast.error('Админ деректерін жүктеу қатесі');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await adminAPI.getUsers();
      const usersWithRoles = response.data.map(userItem => ({
        ...userItem,
        role: userItem.roles && userItem.roles.includes('ADMIN') ? 'ADMIN' : 'USER',
        roles: userItem.roles || ['USER']
      }));
      setUsers(usersWithRoles);
    } catch (error) {
      console.error('Fetch users error:', error);
      toast.error('Пайдаланушыларды жүктеу қатесі');
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await adminAPI.getTransactions();
      setTransactions(response.data || []);
    } catch (error) {
      console.error('Fetch transactions error:', error);
      toast.error('Транзакцияларды жүктеу қатесі');
    }
  };

  const fetchStatsSummary = async () => {
    try {
      const response = await adminAPI.getSummary();
      setStats(response.data || {});
    } catch (error) {
      console.error('Stats summary error:', error);
    }
  };

  const fetchFinancialOverview = async () => {
    try {
      const params = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      
      const response = await adminAPI.getStatistics(params);
      setStats(prev => ({ ...prev, financialOverview: response.data }));
    } catch (error) {
      console.error('Financial overview error:', error);
    }
  };

  // РӨЛ ӨЗГЕРТУ ФУНКЦИЯЛАРЫ
  const openRoleChangeModal = (userItem) => {
    const currentRoles = userItem.roles || [];
    const isAdmin = currentRoles.includes('ADMIN');
    
    setRoleChangeModal({
      show: true,
      userId: userItem.id,
      userName: userItem.fullName || userItem.email,
      currentRoles: currentRoles,
      newRole: isAdmin ? 'ADMIN' : 'USER',
      isAdding: !isAdmin,
      loading: false
    });
  };

  const closeRoleChangeModal = () => {
    setRoleChangeModal({
      show: false,
      userId: null,
      userName: '',
      currentRoles: [],
      newRole: 'USER',
      isAdding: true,
      loading: false
    });
  };

  const handleRoleChange = async () => {
    const { userId, newRole, isAdding } = roleChangeModal;
    
    if (!userId || !newRole) {
      toast.error('Рөлді таңдаңыз');
      return;
    }

    try {
      setRoleChangeModal(prev => ({ ...prev, loading: true }));
      
      // API шақыру
      await adminAPI.updateUserRole(userId, newRole, isAdding);
      
      // Жергілікті жаңарту
      setUsers(prevUsers => 
        prevUsers.map(u => {
          if (u.id === userId) {
            const roles = new Set(u.roles || []);
            if (isAdding) {
              roles.add(newRole);
            } else {
              roles.delete(newRole);
            }
            
            if (roles.size === 0) {
              roles.add('USER');
            }
            
            return {
              ...u,
              roles: Array.from(roles),
              role: roles.has('ADMIN') ? 'ADMIN' : 'USER'
            };
          }
          return u;
        })
      );
      
      toast.success(
        isAdding 
          ? `Пайдаланушыға "${newRole}" рөлі берілді`
          : `Пайдаланушыдан "${newRole}" рөлі алынды`
      );
      closeRoleChangeModal();
      
    } catch (error) {
      console.error('Role change error:', error);
      toast.error(error.response?.data?.message || 'Рөлді өзгерту қатесі');
      setRoleChangeModal(prev => ({ ...prev, loading: false }));
    }
  };

  const handleUserStatusChange = async (userId, enabled) => {
    try {
      await adminAPI.updateUserStatus(userId, enabled);
      
      setUsers(prevUsers => 
        prevUsers.map(u => 
          u.id === userId ? { ...u, enabled } : u
        )
      );
      
      toast.success(
        enabled 
          ? 'Пайдаланушы белсенді түрде қосылды'
          : 'Пайдаланушы өшірілді'
      );
    } catch (error) {
      console.error('Status change error:', error);
      toast.error('Статусты өзгерту қатесі');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Пайдаланушыны жоюға сенімдісіз бе? Бұл әрекетті кері қайтару мүмкін емес.')) {
      try {
        await adminAPI.deleteAnyUser(userId);
        
        setUsers(prevUsers => prevUsers.filter(u => u.id !== userId));
        
        toast.success('Пайдаланушы сәтті жойылды');
      } catch (error) {
        console.error('Delete user error:', error);
        toast.error(error.response?.data?.message || 'Жою қатесі');
      }
    }
  };

  const handleDeleteTransaction = async (transactionId) => {
    if (window.confirm('Транзакцияны жоюға сенімдісіз бе?')) {
      try {
        await adminAPI.deleteAnyTransaction(transactionId);
        
        setTransactions(prevTransactions => 
          prevTransactions.filter(t => t.id !== transactionId)
        );
        
        toast.success('Транзакция жойылды');
      } catch (error) {
        console.error('Delete transaction error:', error);
        toast.error('Жою қатесі');
      }
    }
  };

  const handleCreateBackup = async () => {
    try {
      await adminAPI.createBackup();
      toast.success('Резервтік көшірме жасалды');
    } catch (error) {
      console.error('Backup error:', error);
      toast.error('Резервтік көшірме қатесі');
    }
  };

  const handleCleanup = async () => {
    if (window.confirm(`${cleanupDays} күннен ескі деректерді жоюға сенімдісіз бе?`)) {
      try {
        await adminAPI.cleanup(cleanupDays);
        toast.success('Жүйе тазартылды');
      } catch (error) {
        console.error('Cleanup error:', error);
        toast.error('Тазарту қатесі');
      }
    }
  };

  const handleGetUserTransactions = async (userId) => {
    try {
      const response = await adminAPI.getUserTransactions(userId);
      console.log('User transactions:', response.data);
      
      // Транзакцияларды көрсету үшін
      setTransactions(response.data);
      setActiveTab('transactions');
      
      toast.success(`${response.data.length} транзакция табылды`);
    } catch (error) {
      console.error('Get user transactions error:', error);
      toast.error('Транзакцияларды алу қатесі');
    }
  };

  // Жалғыз админды тексеру
  const isLastAdmin = (userItem) => {
    const adminUsers = users.filter(u => 
      u.roles && u.roles.includes('ADMIN') && u.enabled
    );
    return userItem.roles && userItem.roles.includes('ADMIN') && adminUsers.length <= 1;
  };

  // ИСПРАВЬТЕ ЭТУ ПРОВЕРКУ
  if (!isUserAdmin) {
    console.log('User is not admin, showing access denied');
    return (
      <div className="admin-error">
        <h2>Қол жеткізу құқығы жоқ</h2>
        <p>Бұл бетке тек администраторлар кіре алады.</p>
        <p>Рөлдер: {JSON.stringify(user?.roles)}</p>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Админ панелі</h1>
        <p>Жүйені басқару панелі</p>
      </div>

      <div className="admin-tabs">
        <button
          className={`admin-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Басқару тақтасы
        </button>
        <button
          className={`admin-tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Пайдаланушылар
        </button>
        <button
          className={`admin-tab-btn ${activeTab === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveTab('transactions')}
        >
          Транзакциялар
        </button>
        <button
          className={`admin-tab-btn ${activeTab === 'statistics' ? 'active' : ''}`}
          onClick={() => setActiveTab('statistics')}
        >
          Статистика
        </button>
      </div>

      <div className="admin-content">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Жүктелуде...</p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <div className="admin-dashboard">
                <div className="admin-stats-grid">
                  <div className="admin-stat-card">
                    <div className="stat-icon">👥</div>
                    <h3>Жалпы пайдаланушылар</h3>
                    <p className="stat-value">{stats.totalUsers || 0}</p>
                  </div>
                  <div className="admin-stat-card">
                    <div className="stat-icon">✅</div>
                    <h3>Белсенді пайдаланушылар</h3>
                    <p className="stat-value">{stats.activeUsers || 0}</p>
                  </div>
                  <div className="admin-stat-card">
                    <div className="stat-icon">📊</div>
                    <h3>Жалпы транзакциялар</h3>
                    <p className="stat-value">{stats.totalTransactions || 0}</p>
                  </div>
                  <div className="admin-stat-card">
                    <div className="stat-icon">💰</div>
                    <h3>Жүйе балансы</h3>
                    <p className="stat-value">
                      {stats.systemBalance ? `${stats.systemBalance.toLocaleString()} ₸` : '0 ₸'}
                    </p>
                  </div>
                </div>

                {/* <div className="admin-actions">
                  <h3>Жүйе әрекеттері</h3>
                  <div className="action-buttons">
                    <button 
                      className="btn-secondary"
                      onClick={handleCreateBackup}
                    >
                      📂 Резервтік көшірме жасау
                    </button>
                    <div className="cleanup-section">
                      <input
                        type="number"
                        value={cleanupDays}
                        onChange={(e) => setCleanupDays(e.target.value)}
                        min="1"
                        className="cleanup-input"
                      />
                      <button 
                        className="btn-secondary"
                        onClick={handleCleanup}
                      >
                        🧹 Тазалау
                      </button>
                    </div>
                  </div>
                </div> */}
              </div>
            )}

            {activeTab === 'users' && (
              <div className="users-table-container">
                <div className="table-header">
                  <h3>Пайдаланушылар тізімі</h3>
                  <span className="count-badge">{users.length} пайдаланушы</span>
                </div>
                
                <div className="users-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Аты-жөні</th>
                        <th>Email</th>
                        <th>Тіркелген күні</th>
                        <th>Статус</th>
                        <th>Рөл</th>
                        <th>Валюта</th>
                        <th>Әрекеттер</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(userItem => {
                        const isUserLastAdmin = isLastAdmin(userItem);
                        const roles = userItem.roles || ['USER'];
                        
                        return (
                          <tr key={userItem.id}>
                            <td>
                              <div className="user-cell">
                                <div className="user-avatar-small">
                                  {userItem.fullName?.charAt(0) || 'U'}
                                </div>
                                <span>{userItem.fullName}</span>
                              </div>
                            </td>
                            <td>{userItem.email}</td>
                            <td>
                              {userItem.createdAt ? new Date(userItem.createdAt).toLocaleDateString('kk-KZ') : '-'}
                            </td>
                            <td>
                              <span className={`status-badge ${userItem.enabled ? 'active' : 'inactive'}`}>
                                {userItem.enabled ? 'Белсенді' : 'Өшірілген'}
                              </span>
                            </td>
                            <td>
                              <div className="roles-container">
                                {roles.map(role => (
                                  <span 
                                    key={role} 
                                    className={`role-badge ${role === 'ADMIN' ? 'admin' : 'user'}`}
                                  >
                                    {role === 'ADMIN' ? 'Админ' : 'Пайдаланушы'}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td>{userItem.currency || 'KZT'}</td>
                            <td>
                              <div className="action-buttons">
                                {/* Рөлді өзгерту */}
                                <button 
                                  className={`btn-sm ${roles.includes('ADMIN') ? 'btn-warning' : 'btn-primary'}`}
                                  onClick={() => openRoleChangeModal(userItem)}
                                  title={roles.includes('ADMIN') ? 'Админ рөлін алу' : 'Админ рөлін беру'}
                                  disabled={isUserLastAdmin && roles.includes('ADMIN')}
                                >
                                  {roles.includes('ADMIN') ? '👑 Алу' : '👤 Беру'}
                                </button>
                                
                                {/* Статусты өзгерту */}
                                <button 
                                  className={`btn-sm ${userItem.enabled ? 'btn-danger' : 'btn-success'}`}
                                  onClick={() => handleUserStatusChange(userItem.id, !userItem.enabled)}
                                  title={userItem.enabled ? 'Өшіру' : 'Қосу'}
                                  disabled={isUserLastAdmin && userItem.enabled}
                                >
                                  {userItem.enabled ? '🔴 Өшіру' : '🟢 Қосу'}
                                </button>
                                
                                {/* Транзакцияларды көру */}
                                <button 
                                  className="btn-sm btn-info"
                                  onClick={() => handleGetUserTransactions(userItem.id)}
                                  title="Транзакцияларды көру"
                                >
                                  📊 Көру
                                </button>
                                
                                {/* Жою */}
                                <button 
                                  className="btn-sm btn-danger"
                                  onClick={() => handleDeleteUser(userItem.id)}
                                  title="Жою"
                                  disabled={isUserLastAdmin}
                                >
                                  🗑️ Жою
                                </button>
                              </div>
                              
                              {isUserLastAdmin && (
                                <small className="warning-text">
                                  ⚠️ Бұл соңғы белсенді админ
                                </small>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="transactions-table-container">
                <div className="table-header">
                  <h3>Барлық транзакциялар</h3>
                  <span className="count-badge">{transactions.length} транзакция</span>
                </div>
                
                <div className="transactions-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Тақырып</th>
                        <th>Сома</th>
                        <th>Түрі</th>
                        <th>Категория</th>
                        <th>Пайдаланушы</th>
                        <th>Күні</th>
                        <th>Әрекеттер</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map(transaction => (
                        <tr key={transaction.id}>
                          <td>
                            <div className="transaction-title">
                              <strong>{transaction.title}</strong>
                              {transaction.description && (
                                <small className="description">{transaction.description}</small>
                              )}
                            </div>
                          </td>
                          <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
                            {transaction.type === 'INCOME' ? '+' : '-'} 
                            {transaction.amount?.toLocaleString()} ₸
                          </td>
                          <td>
                            <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
                              {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
                            </span>
                          </td>
                          <td>{transaction.category}</td>
                          <td>
                            <div className="user-cell">
                              <div className="user-avatar-small">
                                {transaction.userFullName?.charAt(0) || 'U'}
                              </div>
                              <span>{transaction.userFullName || transaction.userEmail || 'Белгісіз'}</span>
                            </div>
                          </td>
                          <td>{transaction.date ? new Date(transaction.date).toLocaleDateString('kk-KZ') : '-'}</td>
                          <td>
                            <button 
                              className="btn-sm btn-danger"
                              onClick={() => handleDeleteTransaction(transaction.id)}
                              title="Жою"
                            >
                              🗑️ Жою
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'statistics' && (
              <div className="statistics-content">
                <div className="stats-section">
                  <h3>Жалпы статистика</h3>
                  <div className="stats-grid">
                    <div className="stat-card">
                      <h4>Қаржылық статистика</h4>
                      <div className="stat-items">
                        <div className="stat-item">
                          <span className="label">Жалпы кіріс:</span>
                          <span className="value income">
                            {stats.totalIncome ? `${stats.totalIncome.toLocaleString()} ₸` : '0 ₸'}
                          </span>
                        </div>
                        <div className="stat-item">
                          <span className="label">Жалпы шығын:</span>
                          <span className="value expense">
                            {stats.totalExpense ? `${stats.totalExpense.toLocaleString()} ₸` : '0 ₸'}
                          </span>
                        </div>
                        <div className="stat-item">
                          <span className="label">Жүйе балансы:</span>
                          <span className="value positive">
                            {stats.systemBalance ? `${stats.systemBalance.toLocaleString()} ₸` : '0 ₸'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="stat-card">
                      <h4>Пайдаланушылар статистикасы</h4>
                      <div className="stat-items">
                        <div className="stat-item">
                          <span className="label">Жалпы пайдаланушылар:</span>
                          <span className="value">{stats.totalUsers || 0}</span>
                        </div>
                        <div className="stat-item">
                          <span className="label">Белсенді пайдаланушылар:</span>
                          <span className="value">{stats.activeUsers || 0}</span>
                        </div>
                        <div className="stat-item">
                          <span className="label">Белсенді емес пайдаланушылар:</span>
                          <span className="value">{stats.inactiveUsers || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="stats-section">
                  <h3>Қаржылық шолу</h3>
                  <div className="date-filters">
                    <div className="filter-group">
                      <label>Басталу күні:</label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                    </div>
                    <div className="filter-group">
                      <label>Аяқталу күні:</label>
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                      />
                    </div>
                    <button 
                      className="btn-primary"
                      onClick={fetchFinancialOverview}
                    >
                      Шолу алу
                    </button>
                  </div>
                  
                  {stats.financialOverview && (
                    <div className="financial-overview">
                      <div className="overview-grid">
                        <div className="overview-item">
                          <span className="label">Кезең:</span>
                          <span className="value">{stats.financialOverview.period || '-'}</span>
                        </div>
                        <div className="overview-item">
                          <span className="label">Жүйе кірісі:</span>
                          <span className="value income">
                            {stats.financialOverview.totalSystemIncome ? `${stats.financialOverview.totalSystemIncome.toLocaleString()} ₸` : '0 ₸'}
                          </span>
                        </div>
                        <div className="overview-item">
                          <span className="label">Жүйе шығыны:</span>
                          <span className="value expense">
                            {stats.financialOverview.totalSystemExpense ? `${stats.financialOverview.totalSystemExpense.toLocaleString()} ₸` : '0 ₸'}
                          </span>
                        </div>
                        <div className="overview-item">
                          <span className="label">Табыс:</span>
                          <span className="value positive">
                            {stats.financialOverview.systemProfit ? `${stats.financialOverview.systemProfit.toLocaleString()} ₸` : '0 ₸'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Рөл өзгерту модалдық терезесі */}
      {roleChangeModal.show && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Рөлді басқару</h3>
              <button className="close-btn" onClick={closeRoleChangeModal}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="role-change-info">
                <p><strong>Пайдаланушы:</strong> {roleChangeModal.userName}</p>
                <p><strong>Қазіргі рөлдер:</strong></p>
                <div className="current-roles">
                  {roleChangeModal.currentRoles.map(role => (
                    <span key={role} className={`role-badge-small ${role}`}>
                      {role === 'ADMIN' ? 'Админ' : 'Пайдаланушы'}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label>
                  {roleChangeModal.isAdding ? 'Рөл қосу' : 'Рөл алып тастау'}
                </label>
                <select
                  value={roleChangeModal.newRole}
                  onChange={(e) => setRoleChangeModal(prev => ({ ...prev, newRole: e.target.value }))}
                  className="role-select"
                  disabled={roleChangeModal.loading}
                >
                  <option value="USER">Пайдаланушы</option>
                  <option value="ADMIN">Администратор</option>
                </select>
              </div>
              
              <div className="warning-message">
                {roleChangeModal.isAdding ? (
                  <>
                    <p>⚠️ <strong>Админ рөлін беру:</strong></p>
                    <ul>
                      <li>Пайдаланушы админ панеліне кіре алады</li>
                      <li>Барлық пайдаланушыларды көре алады</li>
                      <li>Барлық транзакцияларды көре алады</li>
                      <li>Барлық транзакцияларды жоя алады</li>
                      <li>Пайдаланушыларды және олардың рөлдерін өзгерте алады</li>
                    </ul>
                  </>
                ) : (
                  <>
                    <p>⚠️ <strong>Админ рөлін алу:</strong></p>
                    <ul>
                      <li>Пайдаланушы админ құқықтарынан айырылады</li>
                      <li>Админ панеліне кіре алмайды</li>
                      <li>Тек өзінің транзакцияларын көре алады</li>
                    </ul>
                  </>
                )}
              </div>
            </div>
            
            <div className="modal-actions">
              <button 
                type="button" 
                className="btn-secondary"
                onClick={closeRoleChangeModal}
                disabled={roleChangeModal.loading}
              >
                Бас тарту
              </button>
              <button 
                type="button" 
                className={`btn-${roleChangeModal.isAdding ? 'primary' : 'warning'}`}
                onClick={handleRoleChange}
                disabled={roleChangeModal.loading || 
                  (roleChangeModal.currentRoles.includes(roleChangeModal.newRole) && roleChangeModal.isAdding) ||
                  (!roleChangeModal.currentRoles.includes(roleChangeModal.newRole) && !roleChangeModal.isAdding)}
              >
                {roleChangeModal.loading ? 'Өңделуде...' : 
                 roleChangeModal.isAdding ? 'Рөл қосу' : 'Рөл алу'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;