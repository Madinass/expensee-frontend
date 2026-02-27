// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { transactionsAPI } from '../api/transactions';
// import StatsCard from '../components/StatsCard';
// import '../styles/dashboard.css';

// const DashboardPage = () => {
//   const { user } = useAuth();
//   const [stats, setStats] = useState({
//     totalIncome: 0,
//     totalExpense: 0,
//     balance: 0,
//     transactionCount: 0
//   });
//   const [recentTransactions, setRecentTransactions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true);
//       setError(null);
      
//       console.log('Fetching dashboard data...');
      
//       // Транзакция статистикасы
//       try {
//         const summaryResponse = await transactionsAPI.getSummary();
//         console.log('Summary response:', summaryResponse);
        
//         if (summaryResponse.data) {
//           setStats({
//             totalIncome: summaryResponse.data.totalIncome || 0,
//             totalExpense: summaryResponse.data.totalExpense || 0,
//             balance: summaryResponse.data.balance || 0,
//             transactionCount: summaryResponse.data.transactionCount || 0
//           });
//         }
//       } catch (summaryError) {
//         console.warn('Could not fetch summary:', summaryError);
//         // Summary алу мүмкін болмаса, нөлге орнату
//       }

//       // Соңғы транзакциялар
//       try {
//         const transactionsResponse = await transactionsAPI.getAll({ page: 0, size: 5 });
//         console.log('Transactions response:', transactionsResponse);
        
//         if (transactionsResponse.data?.transactions) {
//           setRecentTransactions(transactionsResponse.data.transactions);
//         }
//       } catch (transactionsError) {
//         console.warn('Could not fetch transactions:', transactionsError);
//         // Транзакциялар алу мүмкін болмаса, бос массив қалдыру
//       }
//     } catch (error) {
//       console.error('Dashboard data fetch error:', error);
//       setError('Деректерді жүктеу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="loading-container">
//         <div className="spinner"></div>
//         <p>Жүктелуде...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="error-container">
//         <p className="error-message">{error}</p>
//         <button onClick={fetchDashboardData}>Қайта жүктеу</button>
//       </div>
//     );
//   }

//   return (
//     <div className="dashboard-container">
//       <div className="dashboard-header">
//         <h1>Басты бет</h1>
//         <p className="welcome-text">
//           Қош келдіңіз, <span className="user-name">{user?.fullName}</span>!
//         </p>
//       </div>

//       {/* Статистика карточкалары */}
//       <div className="stats-grid">
//         <StatsCard
//           title="Жалпы кіріс"
//           value={`${stats.totalIncome.toLocaleString()} ₸`}
//           type="income"
//           icon="💰"
//         />
//         <StatsCard
//           title="Жалпы шығын"
//           value={`${stats.totalExpense.toLocaleString()} ₸`}
//           type="expense"
//           icon="💸"
//         />
//         <StatsCard
//           title="Қалдық"
//           value={`${stats.balance.toLocaleString()} ₸`}
//           type="balance"
//           icon="💳"
//         />
//         <StatsCard
//           title="Жалпы транзакция"
//           value={stats.transactionCount}
//           type="transactions"
//           icon="📊"
//         />
//       </div>

//       {/* Соңғы транзакциялар */}
//       <div className="dashboard-content">
//         <div className="recent-transactions">
//           <div className="recent-header">
//             <h3>Соңғы транзакциялар</h3>
//             <button 
//               className="btn-view-all"
//               onClick={() => window.location.href = '/finance'}
//             >
//               Барлығын қарау →
//             </button>
//           </div>
          
//           {recentTransactions.length === 0 ? (
//             <div className="empty-state">
//               <p>Транзакциялар табылмады</p>
//               <p className="hint-text">Алдымен бірнеше транзакция қосыңыз</p>
//             </div>
//           ) : (
//             <div className="transactions-table">
//               <table>
//                 <thead>
//                   <tr>
//                     <th>Тақырып</th>
//                     <th>Сома</th>
//                     <th>Түрі</th>
//                     <th>Категория</th>
//                     <th>Күні</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {recentTransactions.map((transaction) => (
//                     <tr key={transaction.id}>
//                       <td>
//                         <div className="transaction-title">
//                           <span>{transaction.title}</span>
//                           {transaction.description && (
//                             <small className="description">{transaction.description}</small>
//                           )}
//                         </div>
//                       </td>
//                       <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                         {transaction.type === 'INCOME' ? '+' : '-'} 
//                         {transaction.amount?.toLocaleString()} ₸
//                       </td>
//                       <td>
//                         <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                           {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
//                         </span>
//                       </td>
//                       <td>{transaction.category}</td>
//                       <td>{transaction.date ? new Date(transaction.date).toLocaleDateString('kk-KZ') : '-'}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardPage;












// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { transactionsAPI } from '../api/transactions';
// import StatsCard from '../components/StatsCard';
// import toast from 'react-hot-toast';
// import '../styles/dashboard.css';

// const DashboardPage = () => {
//   const { user } = useAuth();
//   const [stats, setStats] = useState({
//     totalIncome: 0,
//     totalExpense: 0,
//     balance: 0,
//     transactionCount: 0,
//     incomeCount: 0,
//     expenseCount: 0
//   });
//   const [recentTransactions, setRecentTransactions] = useState([]);
//   const [categoryStats, setCategoryStats] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (user) {
//       fetchDashboardData();
//     }
//   }, [user]);

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true);
//       setError(null);
      
//       console.log('Fetching dashboard data for user:', user?.email);
      
//       // Транзакцияларды алу (барлық деректерді бір API-дан аламыз)
//       try {
//         // Барлық транзакцияларды алу
//         const transactionsResponse = await transactionsAPI.getAll({ 
//           page: 0, 
//           size: 1000, // Көп транзакция алу
//           sortBy: 'date',
//           direction: 'desc'
//         });
        
//         console.log('Transactions response data:', transactionsResponse.data);
        
//         let transactions = [];
//         if (transactionsResponse.data?.transactions) {
//           transactions = transactionsResponse.data.transactions;
//           setRecentTransactions(transactions.slice(0, 5)); // Соңғы 5 транзакция
//         }
        
//         // Статистиканы өзіміз есептейміз
//         calculateStatsFromTransactions(transactions);
        
//       } catch (transactionsError) {
//         console.error('Transactions fetch error:', transactionsError);
//         setRecentTransactions([]);
//         toast.error('Транзакцияларды жүктеу қатесі');
//       }
//     } catch (error) {
//       console.error('Dashboard data fetch error:', error);
//       setError('Деректерді жүктеу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const calculateStatsFromTransactions = (transactions) => {
//     try {
//       if (!transactions || transactions.length === 0) {
//         setStats({
//           totalIncome: 0,
//           totalExpense: 0,
//           balance: 0,
//           transactionCount: 0,
//           incomeCount: 0,
//           expenseCount: 0
//         });
//         setCategoryStats([]);
//         return;
//       }

//       const totalIncome = transactions
//         .filter(t => t.type === 'INCOME')
//         .reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0);
      
//       const totalExpense = transactions
//         .filter(t => t.type === 'EXPENSE')
//         .reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0);
      
//       const incomeTransactions = transactions.filter(t => t.type === 'INCOME');
//       const expenseTransactions = transactions.filter(t => t.type === 'EXPENSE');
      
//       const incomeCount = incomeTransactions.length;
//       const expenseCount = expenseTransactions.length;
      
//       // Категориялар статистикасы
//       const categoryCount = {};
//       transactions.forEach(t => {
//         categoryCount[t.category] = (categoryCount[t.category] || 0) + 1;
//       });
      
//       const categories = Object.entries(categoryCount)
//         .map(([category, count]) => ({
//           category,
//           count,
//           percentage: (count / transactions.length * 100).toFixed(1)
//         }))
//         .sort((a, b) => b.count - a.count)
//         .slice(0, 5);
      
//       setStats({
//         totalIncome,
//         totalExpense,
//         balance: totalIncome - totalExpense,
//         transactionCount: transactions.length,
//         incomeCount,
//         expenseCount
//       });
      
//       setCategoryStats(categories);
      
//     } catch (error) {
//       console.error('Stats calculation error:', error);
//     }
//   };

//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat('kk-KZ', {
//       style: 'currency',
//       currency: user?.currency || 'KZT',
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0
//     }).format(amount);
//   };

//   if (loading) {
//     return (
//       <div className="loading-container">
//         <div className="spinner"></div>
//         <p>Жүктелуде...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="dashboard-container">
//       <div className="dashboard-header">
//         <h1>Басты бет</h1>
//         <div className="user-welcome">
//           <p className="welcome-text">
//             Қош келдіңіз, <span className="user-name">{user?.fullName}</span>!
//           </p>
//           <p className="period-text">
//             Жеке қаржы статистикасы
//           </p>
//         </div>
//       </div>

//       {/* Статистика карточкалары */}
//       <div className="stats-grid">
//         <StatsCard
//           title="Жалпы кіріс"
//           value={formatCurrency(stats.totalIncome)}
//           type="income"
//           icon="💰"
//           subtitle={`${stats.incomeCount} транзакция`}
//         />
//         <StatsCard
//           title="Жалпы шығын"
//           value={formatCurrency(stats.totalExpense)}
//           type="expense"
//           icon="💸"
//           subtitle={`${stats.expenseCount} транзакция`}
//         />
//         <StatsCard
//           title="Қалдық"
//           value={formatCurrency(stats.balance)}
//           type={stats.balance >= 0 ? 'balance' : 'negative'}
//           icon={stats.balance >= 0 ? '💳' : '📉'}
//           subtitle={stats.balance >= 0 ? 'Оң баланс' : 'Теріс баланс'}
//         />
//         <StatsCard
//           title="Жалпы транзакция"
//           value={stats.transactionCount}
//           type="transactions"
//           icon="📊"
//           subtitle="Барлығы"
//         />
//       </div>

//       {/* Негізгі мазмұн */}
//       <div className="dashboard-content">
//         {/* Соңғы транзакциялар */}
//         <div className="recent-transactions">
//           <div className="recent-header">
//             <h3>Соңғы транзакциялар</h3>
//             <div className="header-actions">
//               <button 
//                 className="btn-view-all"
//                 onClick={() => window.location.href = '/finance'}
//               >
//                 Барлығын қарау →
//               </button>
//               <button 
//                 className="btn-secondary btn-refresh"
//                 onClick={fetchDashboardData}
//               >
//                 🔄 Жаңарту
//               </button>
//             </div>
//           </div>
          
//           {recentTransactions.length === 0 ? (
//             <div className="empty-state">
//               <div className="empty-icon">📊</div>
//               <p>Транзакциялар табылмады</p>
//               <p className="hint-text">Алдымен бірнеше транзакция қосыңыз</p>
//               <button 
//                 className="btn-primary"
//                 onClick={() => window.location.href = '/finance'}
//               >
//                 + Бірінші транзакцияны қосу
//               </button>
//             </div>
//           ) : (
//             <div className="transactions-table-container">
//               <table className="transactions-table">
//                 <thead>
//                   <tr>
//                     <th>Тақырып</th>
//                     <th>Сома</th>
//                     <th>Түрі</th>
//                     <th>Категория</th>
//                     <th>Күні</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {recentTransactions.map((transaction, index) => (
//                     <tr key={transaction.id || index} className="transaction-row">
//                       <td>
//                         <div className="transaction-title">
//                           <strong>{transaction.title || 'Атауы жоқ'}</strong>
//                           {transaction.description && (
//                             <small className="description">{transaction.description}</small>
//                           )}
//                         </div>
//                       </td>
//                       <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                         <span className="amount-sign">
//                           {transaction.type === 'INCOME' ? '+' : '-'}
//                         </span>
//                         {formatCurrency(parseFloat(transaction.amount) || 0)}
//                       </td>
//                       <td>
//                         <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                           {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
//                         </span>
//                       </td>
//                       <td>
//                         <div className="category-cell">
//                           <span className="category-icon">
//                             {transaction.category === 'Тамақ' && '🍕'}
//                             {transaction.category === 'Киім' && '👕'}
//                             {transaction.category === 'Транспорт' && '🚗'}
//                             {transaction.category === 'Коммуналдық' && '🏠'}
//                             {transaction.category === 'Жалақы' && '💰'}
//                             {transaction.category === 'Бонустар' && '🎁'}
//                             {transaction.category === 'Инвестиция' && '📈'}
//                             {!['Тамақ', 'Киім', 'Транспорт', 'Коммуналдық', 'Жалақы', 'Бонустар', 'Инвестиция'].includes(transaction.category) && '📋'}
//                           </span>
//                           <span>{transaction.category || 'Белгісіз'}</span>
//                         </div>
//                       </td>
//                       <td>
//                         <div className="date-cell">
//                           {transaction.date ? new Date(transaction.date).toLocaleDateString('kk-KZ') : '-'}
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>

//         {/* Категориялар статистикасы */}
//         {categoryStats.length > 0 && (
//           <div className="category-stats">
//             <div className="category-header">
//               <h3>Көп қолданылатын категориялар</h3>
//               <span className="subtitle">Транзакциялар бойынша</span>
//             </div>
//             <div className="category-list">
//               {categoryStats.map((item, index) => (
//                 <div key={index} className="category-item">
//                   <div className="category-info">
//                     <span className="category-name">{item.category}</span>
//                     <span className="category-count">{item.count} транзакция</span>
//                   </div>
//                   <div className="category-progress">
//                     <div 
//                       className="progress-bar"
//                       style={{ width: `${item.percentage}%` }}
//                     ></div>
//                     <span className="percentage">{item.percentage}%</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Қысқаша статистика */}
//         <div className="quick-stats">
//           <div className="stat-card quick">
//             <h4>Орташа күнделік шығын</h4>
//             <p className="stat-value">
//               {formatCurrency(stats.totalExpense / 30)}
//             </p>
//             <small>30 күнге есептелген</small>
//           </div>
          
//           <div className="stat-card quick">
//             <h4>Орташа транзакция</h4>
//             <p className="stat-value">
//               {stats.transactionCount > 0 
//                 ? formatCurrency((stats.totalIncome + stats.totalExpense) / stats.transactionCount)
//                 : formatCurrency(0)
//               }
//             </p>
//             <small>Барлық транзакциялар бойынша</small>
//           </div>
          
//           <div className="stat-card quick">
//             <h4>Кіріс/Шығын арақатынасы</h4>
//             <p className="stat-value">
//               {stats.totalExpense > 0 
//                 ? `${((stats.totalIncome / stats.totalExpense) * 100).toFixed(1)}%`
//                 : '0%'
//               }
//             </p>
//             <small>Кіріс шығынға қатынасы</small>
//           </div>
//         </div>
//       </div>

//       {/* Акция кеңестер */}
//       <div className="finance-tips">
//         <h3>Қаржылық кеңестер</h3>
//         <div className="tips-grid">
//           <div className="tip-card">
//             <div className="tip-icon">💡</div>
//             <h5>Шығындарды қадағалаңыз</h5>
//             <p>Әр апта сайын шығындарыңызды талдап, артық шығындарды азайтыңыз.</p>
//           </div>
//           <div className="tip-card">
//             <div className="tip-icon">🎯</div>
//             <h5>Мақсат қойыңыз</h5>
//             <p>Айлық жинау мақсатыңызды белгілеп, оған жету жоспарын жасаңыз.</p>
//           </div>
//           <div className="tip-card">
//             <div className="tip-icon">📈</div>
//             <h5>Жиналған қаражатты бағалаңыз</h5>
//             <p>Қаражатыңыздың 20% жинақ ретінде қалдырыңыз.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardPage;






import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCurrency } from '../contexts/CurrencyContext'; // Добавить
import { transactionsAPI } from '../api/transactions';
import StatsCard from '../components/StatsCard';
import toast from 'react-hot-toast';
import '../styles/dashboard.css';

const DashboardPage = () => {
  const { user } = useAuth();
  const { formatCurrency } = useCurrency(); // Использовать контекст валюты
  const [stats, setStats] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    transactionCount: 0,
    incomeCount: 0,
    expenseCount: 0
  });
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [categoryStats, setCategoryStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching dashboard data for user:', user?.email);
      
      // Транзакцияларды алу (барлық деректерді бір API-дан аламыз)
      try {
        // Барлық транзакцияларды алу
        const transactionsResponse = await transactionsAPI.getAll({ 
          page: 0, 
          size: 1000, // Көп транзакция алу
          sortBy: 'date',
          direction: 'desc'
        });
        
        console.log('Transactions response data:', transactionsResponse.data);
        
        let transactions = [];
        if (transactionsResponse.data?.transactions) {
          transactions = transactionsResponse.data.transactions;
          setRecentTransactions(transactions.slice(0, 5)); // Соңғы 5 транзакция
        }
        
        // Статистиканы өзіміз есептейміз
        calculateStatsFromTransactions(transactions);
        
      } catch (transactionsError) {
        console.error('Transactions fetch error:', transactionsError);
        setRecentTransactions([]);
        toast.error('Транзакцияларды жүктеу қатесі');
      }
    } catch (error) {
      console.error('Dashboard data fetch error:', error);
      setError('Деректерді жүктеу қатесі');
    } finally {
      setLoading(false);
    }
  };

  const calculateStatsFromTransactions = (transactions) => {
    try {
      if (!transactions || transactions.length === 0) {
        setStats({
          totalIncome: 0,
          totalExpense: 0,
          balance: 0,
          transactionCount: 0,
          incomeCount: 0,
          expenseCount: 0
        });
        setCategoryStats([]);
        return;
      }

      const totalIncome = transactions
        .filter(t => t.type === 'INCOME')
        .reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0);
      
      const totalExpense = transactions
        .filter(t => t.type === 'EXPENSE')
        .reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0);
      
      const incomeTransactions = transactions.filter(t => t.type === 'INCOME');
      const expenseTransactions = transactions.filter(t => t.type === 'EXPENSE');
      
      const incomeCount = incomeTransactions.length;
      const expenseCount = expenseTransactions.length;
      
      // Категориялар статистикасы
      const categoryCount = {};
      transactions.forEach(t => {
        categoryCount[t.category] = (categoryCount[t.category] || 0) + 1;
      });
      
      const categories = Object.entries(categoryCount)
        .map(([category, count]) => ({
          category,
          count,
          percentage: (count / transactions.length * 100).toFixed(1)
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
      
      setStats({
        totalIncome,
        totalExpense,
        balance: totalIncome - totalExpense,
        transactionCount: transactions.length,
        incomeCount,
        expenseCount
      });
      
      setCategoryStats(categories);
      
    } catch (error) {
      console.error('Stats calculation error:', error);
    }
  };

  // УДАЛИТЕ старую функцию formatCurrency - используйте из контекста

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Жүктелуде...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Басты бет</h1>
        <div className="user-welcome">
          <p className="welcome-text">
            Қош келдіңіз, <span className="user-name">{user?.fullName}</span>!
          </p>
          <p className="period-text">
            Жеке қаржы статистикасы ({user?.currency === 'USD' ? 'USD' : 'KZT'})
          </p>
        </div>
      </div>

      {/* Статистика карточкалары */}
      <div className="stats-grid">
        <StatsCard
          title="Жалпы кіріс"
          value={formatCurrency(stats.totalIncome)}
          type="income"
          icon="💰"
          subtitle={`${stats.incomeCount} транзакция`}
        />
        <StatsCard
          title="Жалпы шығын"
          value={formatCurrency(stats.totalExpense)}
          type="expense"
          icon="💸"
          subtitle={`${stats.expenseCount} транзакция`}
        />
        <StatsCard
          title="Қалдық"
          value={formatCurrency(stats.balance)}
          type={stats.balance >= 0 ? 'balance' : 'negative'}
          icon={stats.balance >= 0 ? '💳' : '📉'}
          subtitle={stats.balance >= 0 ? 'Оң баланс' : 'Теріс баланс'}
        />
        <StatsCard
          title="Жалпы транзакция"
          value={stats.transactionCount}
          type="transactions"
          icon="📊"
          subtitle="Барлығы"
        />
      </div>

      {/* Негізгі мазмұн */}
      <div className="dashboard-content">
        {/* Соңғы транзакциялар */}
        <div className="recent-transactions">
          <div className="recent-header">
            <h3>Соңғы транзакциялар</h3>
            <div className="header-actions">
              <button 
                className="btn-view-all"
                onClick={() => window.location.href = '/finance'}
              >
                Барлығын қарау →
              </button>
              <button 
                className="btn-secondary btn-refresh"
                onClick={fetchDashboardData}
              >
                🔄 Жаңарту
              </button>
            </div>
          </div>
          
          {recentTransactions.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📊</div>
              <p>Транзакциялар табылмады</p>
              <p className="hint-text">Алдымен бірнеше транзакция қосыңыз</p>
              <button 
                className="btn-primary"
                onClick={() => window.location.href = '/finance'}
              >
                + Бірінші транзакцияны қосу
              </button>
            </div>
          ) : (
            <div className="transactions-table-container">
              <table className="transactions-table">
                <thead>
                  <tr>
                    <th>Тақырып</th>
                    <th>Сома</th>
                    <th>Түрі</th>
                    <th>Категория</th>
                    <th>Күні</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map((transaction, index) => (
                    <tr key={transaction.id || index} className="transaction-row">
                      <td>
                        <div className="transaction-title">
                          <strong>{transaction.title || 'Атауы жоқ'}</strong>
                          {transaction.description && (
                            <small className="description">{transaction.description}</small>
                          )}
                        </div>
                      </td>
                      <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
                        <span className="amount-sign">
                          {transaction.type === 'INCOME' ? '+' : '-'}
                        </span>
                        {formatCurrency(parseFloat(transaction.amount) || 0)}
                      </td>
                      <td>
                        <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
                          {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
                        </span>
                      </td>
                      <td>
                        <div className="category-cell">
                          <span className="category-icon">
                            {transaction.category === 'Тамақ' && '🍕'}
                            {transaction.category === 'Киім' && '👕'}
                            {transaction.category === 'Транспорт' && '🚗'}
                            {transaction.category === 'Коммуналдық' && '🏠'}
                            {transaction.category === 'Жалақы' && '💰'}
                            {transaction.category === 'Бонустар' && '🎁'}
                            {transaction.category === 'Инвестиция' && '📈'}
                            {!['Тамақ', 'Киім', 'Транспорт', 'Коммуналдық', 'Жалақы', 'Бонустар', 'Инвестиция'].includes(transaction.category) && '📋'}
                          </span>
                          <span>{transaction.category || 'Белгісіз'}</span>
                        </div>
                      </td>
                      <td>
                        <div className="date-cell">
                          {transaction.date ? new Date(transaction.date).toLocaleDateString('kk-KZ') : '-'}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Категориялар статистикасы */}
        {categoryStats.length > 0 && (
          <div className="category-stats">
            <div className="category-header">
              <h3>Көп қолданылатын категориялар</h3>
              <span className="subtitle">Транзакциялар бойынша</span>
            </div>
            <div className="category-list">
              {categoryStats.map((item, index) => (
                <div key={index} className="category-item">
                  <div className="category-info">
                    <span className="category-name">{item.category}</span>
                    <span className="category-count">{item.count} транзакция</span>
                  </div>
                  <div className="category-progress">
                    <div 
                      className="progress-bar"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                    <span className="percentage">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Қысқаша статистика */}
        <div className="quick-stats">
          <div className="stat-card quick">
            <h4>Орташа күнделік шығын</h4>
            <p className="stat-value">
              {formatCurrency(stats.totalExpense / 30)}
            </p>
            <small>30 күнге есептелген</small>
          </div>
          
          <div className="stat-card quick">
            <h4>Орташа транзакция</h4>
            <p className="stat-value">
              {stats.transactionCount > 0 
                ? formatCurrency((stats.totalIncome + stats.totalExpense) / stats.transactionCount)
                : formatCurrency(0)
              }
            </p>
            <small>Барлық транзакциялар бойынша</small>
          </div>
          
          <div className="stat-card quick">
            <h4>Кіріс/Шығын арақатынасы</h4>
            <p className="stat-value">
              {stats.totalExpense > 0 
                ? `${((stats.totalIncome / stats.totalExpense) * 100).toFixed(1)}%`
                : '0%'
              }
            </p>
            <small>Кіріс шығынға қатынасы</small>
          </div>
        </div>
      </div>

      {/* Акция кеңестер */}
      <div className="finance-tips">
        <h3>Қаржылық кеңестер</h3>
        <div className="tips-grid">
          <div className="tip-card">
            <div className="tip-icon">💡</div>
            <h5>Шығындарды қадағалаңыз</h5>
            <p>Әр апта сайын шығындарыңызды талдап, артық шығындарды азайтыңыз.</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">🎯</div>
            <h5>Мақсат қойыңыз</h5>
            <p>Айлық жинау мақсатыңызды белгілеп, оған жету жоспарын жасаңыз.</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">📈</div>
            <h5>Жиналған қаражатты бағалаңыз</h5>
            <p>Қаражатыңыздың 20% жинақ ретінде қалдырыңыз.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;