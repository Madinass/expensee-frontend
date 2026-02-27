// import React, { useState, useEffect } from 'react';
// import { transactionsAPI } from '../api/transactions';
// import { useAuth } from '../contexts/AuthContext';
// import toast from 'react-hot-toast';

// const FinanceOverview = ({ refreshTrigger = 0 }) => {
//   const { user } = useAuth();
//   const [overview, setOverview] = useState({
//     totalIncome: 0,
//     totalExpense: 0,
//     balance: 0,
//     incomeCount: 0,
//     expenseCount: 0,
//     transactionCount: 0
//   });
//   const [loading, setLoading] = useState(true);
//   const [lastUpdated, setLastUpdated] = useState(new Date());
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (user) {
//       fetchOverview();
//     }
//   }, [user, refreshTrigger]);

//   const fetchOverview = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       console.log('FinanceOverview: Fetching transactions...');
      
//       try {
//         // DashboardPage сияқты транзакцияларды алып өздігінен есептеу
//         const transactionsResponse = await transactionsAPI.getAll({ 
//           page: 0, 
//           size: 10000,
//           sortBy: 'date',
//           direction: 'desc'
//         });
        
//         console.log('FinanceOverview API response:', transactionsResponse.data);
        
//         let transactions = [];
        
//         // API жауабын парсинг жасау (DashboardPage сияқты)
//         if (transactionsResponse.data?.transactions) {
//           transactions = transactionsResponse.data.transactions;
//           console.log(`Got ${transactions.length} transactions from response.data.transactions`);
//         } else if (transactionsResponse.data?.content) {
//           transactions = transactionsResponse.data.content;
//           console.log(`Got ${transactions.length} transactions from response.data.content`);
//         } else if (Array.isArray(transactionsResponse.data)) {
//           transactions = transactionsResponse.data;
//           console.log(`Got ${transactions.length} transactions from response.data array`);
//         } else {
//           console.warn('No transactions found in response:', transactionsResponse);
//           transactions = [];
//         }
        
//         console.log(`FinanceOverview found ${transactions.length} transactions`);
        
//         if (transactions.length === 0) {
//           console.log('No transactions found, showing zeros');
//           setOverview({
//             totalIncome: 0,
//             totalExpense: 0,
//             balance: 0,
//             incomeCount: 0,
//             expenseCount: 0,
//             transactionCount: 0
//           });
//           setLastUpdated(new Date());
//           return;
//         }
        
//         // DashboardPage сияқты статистиканы есептеу
//         const incomeTransactions = transactions.filter(t => t.type === 'INCOME');
//         const expenseTransactions = transactions.filter(t => t.type === 'EXPENSE');
        
//         const totalIncome = incomeTransactions.reduce((sum, t) => {
//           const amount = parseFloat(t.amount) || 0;
//           return sum + amount;
//         }, 0);
        
//         const totalExpense = expenseTransactions.reduce((sum, t) => {
//           const amount = parseFloat(t.amount) || 0;
//           return sum + amount;
//         }, 0);
        
//         const incomeCount = incomeTransactions.length;
//         const expenseCount = expenseTransactions.length;
        
//         const newOverview = {
//           totalIncome,
//           totalExpense,
//           balance: totalIncome - totalExpense,
//           incomeCount,
//           expenseCount,
//           transactionCount: transactions.length
//         };
        
//         console.log('FinanceOverview calculated:', newOverview);
//         setOverview(newOverview);
//         setLastUpdated(new Date());
        
//       } catch (apiError) {
//         console.error('FinanceOverview API error:', apiError);
//         setError('Транзакцияларды жүктеу қатесі');
//         toast.error('Транзакцияларды жүктеу қатесі');
        
//         // Бос статистиканы көрсету
//         setOverview({
//           totalIncome: 0,
//           totalExpense: 0,
//           balance: 0,
//           incomeCount: 0,
//           expenseCount: 0,
//           transactionCount: 0
//         });
//       }
      
//     } catch (error) {
//       console.error('FinanceOverview fetch error:', error);
//       setError('Жиынтық ақпаратты жүктеу қатесі');
//       toast.error('Жиынтық ақпаратты жүктеу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleManualRefresh = () => {
//     console.log('FinanceOverview manual refresh');
//     fetchOverview();
//   };

//   if (loading) {
//     return (
//       <div className="overview-loading">
//         <div className="spinner"></div>
//         <small>Жүктелуде...</small>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="overview-container">
//         <div className="overview-card error-card">
//           <h3>Қаржылық шолу</h3>
//           <div className="error-message">
//             <p>❌ {error}</p>
//             <button 
//               className="btn-sm btn-primary"
//               onClick={handleManualRefresh}
//             >
//               Қайта жүктеу
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // DashboardPage сияқты валютаны форматтау
//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat('kk-KZ', {
//       style: 'currency',
//       currency: user?.currency || 'KZT',
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0
//     }).format(amount);
//   };

//   return (
//     <div className="overview-container">
//       <div className="overview-card">
//         <div className="overview-header">
//           <h3>Қаржылық шолу</h3>
//           <div className="header-controls">
//             <button 
//               className="btn-sm btn-secondary"
//               onClick={handleManualRefresh}
//               title="Жаңарту"
//             >
//               Жаңарту
//             </button>
//             <button 
//               className="btn-sm btn-info"
//               onClick={() => {
//                 console.log('=== FINANCE OVERVIEW DEBUG ===');
//                 console.log('User:', user?.email);
//                 console.log('Overview data:', overview);
//                 console.log('Last updated:', lastUpdated);
//                 console.log('Refresh trigger:', refreshTrigger);
//                 console.log('Error:', error);
//               }}
//               title="Debug ақпараты"
//             >
//               Debug ақпараты
//             </button>
//           </div>
//         </div>
        
//         <div className="overview-stats">
//           <div className="overview-stat">
//             <span className="stat-label">Жалпы кіріс:</span>
//             <span className="stat-value income">
//               {formatCurrency(overview.totalIncome)}
//               <small className="stat-sub"></small>
//             </span>
//           </div>
          
//           <div className="overview-stat">
//             <span className="stat-label">Жалпы шығын:</span>
//             <span className="stat-value expense">
//               {formatCurrency(overview.totalExpense)}
//               <small className="stat-sub"></small>
//             </span>
//           </div>
          
//           <div className="overview-stat">
//             <span className="stat-label">Баланс:</span>
//             <span className={`stat-value ${overview.balance >= 0 ? 'positive' : 'negative'}`}>
//               {formatCurrency(overview.balance)}
//               <small className="stat-sub"> 
//                 {overview.balance >= 0 ? ' Оң баланс' : ' Теріс баланс'}
//               </small>
//             </span>
//           </div>
//         </div>

//         <div className="overview-details">
//           <div className="detail-item">
//             <span className="detail-label">Барлық транзакциялар:</span>
//             <span className="detail-value">{overview.transactionCount}</span>
//           </div>
          
//           <div className="detail-item">
//             <span className="detail-label">Кіріс транзакциялары:</span>
//             <span className="detail-value">{overview.incomeCount}</span>
//           </div>
          
//           <div className="detail-item">
//             <span className="detail-label">Шығын транзакциялары:</span>
//             <span className="detail-value">{overview.expenseCount}</span>
//           </div>
          
//           <div className="detail-item">
//             <span className="detail-label">Соңғы жаңартылған:</span>
//             <span className="detail-value">
//               {lastUpdated.toLocaleTimeString('kk-KZ')}
//             </span>
//           </div>
//         </div>
        
//         {overview.transactionCount === 0 && (
//           <div className="overview-empty">
//             <p className="empty-text">Транзакциялар табылмады</p>
//             <small className="empty-subtext">Алдымен бірнеше транзакция қосыңыз</small>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default FinanceOverview;


import React, { useState, useEffect } from 'react';
import { transactionsAPI } from '../api/transactions';
import { useAuth } from '../contexts/AuthContext';
import { useCurrency } from '../contexts/CurrencyContext'; // Добавить
import toast from 'react-hot-toast';

const FinanceOverview = ({ refreshTrigger = 0 }) => {
  const { user } = useAuth();
  const { formatCurrency } = useCurrency(); // Использовать контекст валюты
  const [overview, setOverview] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    incomeCount: 0,
    expenseCount: 0,
    transactionCount: 0
  });
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      fetchOverview();
    }
  }, [user, refreshTrigger]);

  const fetchOverview = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('FinanceOverview: Fetching transactions...');
      
      try {
        // DashboardPage сияқты транзакцияларды алып өздігінен есептеу
        const transactionsResponse = await transactionsAPI.getAll({ 
          page: 0, 
          size: 10000,
          sortBy: 'date',
          direction: 'desc'
        });
        
        console.log('FinanceOverview API response:', transactionsResponse.data);
        
        let transactions = [];
        
        // API жауабын парсинг жасау (DashboardPage сияқты)
        if (transactionsResponse.data?.transactions) {
          transactions = transactionsResponse.data.transactions;
          console.log(`Got ${transactions.length} transactions from response.data.transactions`);
        } else if (transactionsResponse.data?.content) {
          transactions = transactionsResponse.data.content;
          console.log(`Got ${transactions.length} transactions from response.data.content`);
        } else if (Array.isArray(transactionsResponse.data)) {
          transactions = transactionsResponse.data;
          console.log(`Got ${transactions.length} transactions from response.data array`);
        } else {
          console.warn('No transactions found in response:', transactionsResponse);
          transactions = [];
        }
        
        console.log(`FinanceOverview found ${transactions.length} transactions`);
        
        if (transactions.length === 0) {
          console.log('No transactions found, showing zeros');
          setOverview({
            totalIncome: 0,
            totalExpense: 0,
            balance: 0,
            incomeCount: 0,
            expenseCount: 0,
            transactionCount: 0
          });
          setLastUpdated(new Date());
          return;
        }
        
        // DashboardPage сияқты статистиканы есептеу
        const incomeTransactions = transactions.filter(t => t.type === 'INCOME');
        const expenseTransactions = transactions.filter(t => t.type === 'EXPENSE');
        
        const totalIncome = incomeTransactions.reduce((sum, t) => {
          const amount = parseFloat(t.amount) || 0;
          return sum + amount;
        }, 0);
        
        const totalExpense = expenseTransactions.reduce((sum, t) => {
          const amount = parseFloat(t.amount) || 0;
          return sum + amount;
        }, 0);
        
        const incomeCount = incomeTransactions.length;
        const expenseCount = expenseTransactions.length;
        
        const newOverview = {
          totalIncome,
          totalExpense,
          balance: totalIncome - totalExpense,
          incomeCount,
          expenseCount,
          transactionCount: transactions.length
        };
        
        console.log('FinanceOverview calculated:', newOverview);
        setOverview(newOverview);
        setLastUpdated(new Date());
        
      } catch (apiError) {
        console.error('FinanceOverview API error:', apiError);
        setError('Транзакцияларды жүктеу қатесі');
        toast.error('Транзакцияларды жүктеу қатесі');
        
        // Бос статистиканы көрсету
        setOverview({
          totalIncome: 0,
          totalExpense: 0,
          balance: 0,
          incomeCount: 0,
          expenseCount: 0,
          transactionCount: 0
        });
      }
      
    } catch (error) {
      console.error('FinanceOverview fetch error:', error);
      setError('Жиынтық ақпаратты жүктеу қатесі');
      toast.error('Жиынтық ақпаратты жүктеу қатесі');
    } finally {
      setLoading(false);
    }
  };

  const handleManualRefresh = () => {
    console.log('FinanceOverview manual refresh');
    fetchOverview();
  };

  // УДАЛИТЕ старую функцию formatCurrency - используйте из контекста

  if (loading) {
    return (
      <div className="overview-loading">
        <div className="spinner"></div>
        <small>Жүктелуде...</small>
      </div>
    );
  }

  if (error) {
    return (
      <div className="overview-container">
        <div className="overview-card error-card">
          <h3>Қаржылық шолу</h3>
          <div className="error-message">
            <p>❌ {error}</p>
            <button 
              className="btn-sm btn-primary"
              onClick={handleManualRefresh}
            >
              Қайта жүктеу
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overview-container">
      <div className="overview-card">
        <div className="overview-header">
          <h3>Қаржылық шолу</h3>
          <div className="header-controls">
            <button 
              className="btn-sm btn-secondary"
              onClick={handleManualRefresh}
              title="Жаңарту"
            >
              Жаңарту
            </button>
            <button 
              className="btn-sm btn-info"
              onClick={() => {
                console.log('=== FINANCE OVERVIEW DEBUG ===');
                console.log('User:', user?.email);
                console.log('Overview data:', overview);
                console.log('Last updated:', lastUpdated);
                console.log('Refresh trigger:', refreshTrigger);
                console.log('Error:', error);
              }}
              title="Debug ақпараты"
            >
              Debug ақпараты
            </button>
          </div>
        </div>
        
        <div className="overview-stats">
          <div className="overview-stat">
            <span className="stat-label">Жалпы кіріс:</span>
            <span className="stat-value income">
              {formatCurrency(overview.totalIncome)}
              <small className="stat-sub"></small>
            </span>
          </div>
          
          <div className="overview-stat">
            <span className="stat-label">Жалпы шығын:</span>
            <span className="stat-value expense">
              {formatCurrency(overview.totalExpense)}
              <small className="stat-sub"></small>
            </span>
          </div>
          
          <div className="overview-stat">
            <span className="stat-label">Баланс:</span>
            <span className={`stat-value ${overview.balance >= 0 ? 'positive' : 'negative'}`}>
              {formatCurrency(overview.balance)}
              <small className="stat-sub"> 
                {overview.balance >= 0 ? ' Оң баланс' : ' Теріс баланс'}
              </small>
            </span>
          </div>
        </div>

        <div className="overview-details">
          <div className="detail-item">
            <span className="detail-label">Барлық транзакциялар:</span>
            <span className="detail-value">{overview.transactionCount}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-label">Кіріс транзакциялары:</span>
            <span className="detail-value">{overview.incomeCount}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-label">Шығын транзакциялары:</span>
            <span className="detail-value">{overview.expenseCount}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-label">Соңғы жаңартылған:</span>
            <span className="detail-value">
              {lastUpdated.toLocaleTimeString('kk-KZ')}
            </span>
          </div>
        </div>
        
        {overview.transactionCount === 0 && (
          <div className="overview-empty">
            <p className="empty-text">Транзакциялар табылмады</p>
            <small className="empty-subtext">Алдымен бірнеше транзакция қосыңыз</small>
          </div>
        )}
      </div>
    </div>
  );
};

export default FinanceOverview;