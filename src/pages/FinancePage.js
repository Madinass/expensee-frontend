// import React, { useState, useEffect } from 'react';
// import TransactionList from '../components/TransactionList';
// import TransactionForm from '../components/TransactionForm';
// import TransactionFilter from '../components/TransactionFilter';
// import FinanceOverview from '../components/FinanceOverview';
// import { transactionsAPI } from '../api/transactions';
// import { categoriesAPI } from '../api/categories';
// import toast from 'react-hot-toast';
// import '../styles/finance.css';

// const FinancePage = () => {
//   const [transactions, setTransactions] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [filters, setFilters] = useState({});
//   const [pagination, setPagination] = useState({
//     page: 0,
//     size: 10,
//     total: 0
//   });

//   useEffect(() => {
//     fetchData();
//   }, [filters, pagination.page]);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
      
//       // Транзакцияларды алу
//       const params = {
//         page: pagination.page,
//         size: pagination.size,
//         ...filters
//       };
      
//       const transactionsResponse = await transactionsAPI.getAll(params);
//       if (transactionsResponse.data?.transactions) {
//         setTransactions(transactionsResponse.data.transactions);
//         setPagination(prev => ({
//           ...prev,
//           total: transactionsResponse.data.totalItems || 0
//         }));
//       }

//       // Категорияларды алу
//       const categoriesResponse = await categoriesAPI.getAll();
//       if (categoriesResponse.data) {
//         setCategories(categoriesResponse.data);
//       }
//     } catch (error) {
//       toast.error('Деректерді жүктеу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleFilterChange = (newFilters) => {
//     setFilters(newFilters);
//     setPagination(prev => ({ ...prev, page: 0 }));
//   };

//   const handlePageChange = (newPage) => {
//     setPagination(prev => ({ ...prev, page: newPage }));
//   };

//   const handleTransactionCreated = () => {
//     setShowForm(false);
//     fetchData();
//   };

//   const handleTransactionDeleted = () => {
//     fetchData();
//   };

//   return (
//     <div className="finance-container">
//       <div className="finance-header">
//         <h1>Қаржы басқару</h1>
//         <button 
//           className="btn-primary"
//           onClick={() => setShowForm(true)}
//         >
//           + Жаңа транзакция
//         </button>
//       </div>

//       <FinanceOverview />

//       <TransactionFilter 
//         onFilterChange={handleFilterChange}
//         categories={categories}
//       />

//       {showForm && (
//         <TransactionForm
//           categories={categories}
//           onClose={() => setShowForm(false)}
//           onSuccess={handleTransactionCreated}
//         />
//       )}

//       <TransactionList
//         transactions={transactions}
//         loading={loading}
//         onDelete={handleTransactionDeleted}
//         pagination={pagination}
//         onPageChange={handlePageChange}
//       />
//     </div>
//   );
// };

// export default FinancePage;










// import React, { useState, useEffect } from 'react';
// import TransactionList from '../components/TransactionList';
// import TransactionForm from '../components/TransactionForm';
// import TransactionFilter from '../components/TransactionFilter';
// import FinanceOverview from '../components/FinanceOverview';
// import { transactionsAPI } from '../api/transactions';
// import { categoriesAPI } from '../api/categories';
// import toast from 'react-hot-toast';
// import '../styles/finance.css';

// const FinancePage = () => {
//   const [transactions, setTransactions] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [filters, setFilters] = useState({});
//   const [refreshCounter, setRefreshCounter] = useState(0);
//   const [pagination, setPagination] = useState({
//     page: 0,
//     size: 10,
//     total: 0
//   });

//   useEffect(() => {
//     fetchData();
//   }, [filters, pagination.page]);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
      
//       const params = {
//         page: pagination.page,
//         size: pagination.size,
//         ...filters
//       };
      
//       const transactionsResponse = await transactionsAPI.getAll(params);
//       if (transactionsResponse.data?.transactions) {
//         setTransactions(transactionsResponse.data.transactions);
//         setPagination(prev => ({
//           ...prev,
//           total: transactionsResponse.data.totalItems || 0
//         }));
//       }

//       const categoriesResponse = await categoriesAPI.getAll();
//       if (categoriesResponse.data) {
//         setCategories(categoriesResponse.data);
//       }
//     } catch (error) {
//       toast.error('Деректерді жүктеу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleFilterChange = (newFilters) => {
//     setFilters(newFilters);
//     setPagination(prev => ({ ...prev, page: 0 }));
//   };

//   const handlePageChange = (newPage) => {
//     setPagination(prev => ({ ...prev, page: newPage }));
//   };

//   const handleTransactionCreated = () => {
//     setShowForm(false);
//     fetchData();
//     setRefreshCounter(prev => prev + 1); // FinanceOverview жаңартылады
//   };

//   const handleTransactionDeleted = () => {
//     fetchData();
//     setRefreshCounter(prev => prev + 1); // FinanceOverview жаңартылады
//   };

//   return (
//     <div className="finance-container">
//       <div className="finance-header">
//         <h1>Қаржы басқару</h1>
//         <button 
//           className="btn-primary"
//           onClick={() => setShowForm(true)}
//         >
//           + Жаңа транзакция
//         </button>
//       </div>

//       <FinanceOverview refreshTrigger={refreshCounter} />

//       <TransactionFilter 
//         onFilterChange={handleFilterChange}
//         categories={categories}
//       />

//       {showForm && (
//         <TransactionForm
//           categories={categories}
//           onClose={() => setShowForm(false)}
//           onSuccess={handleTransactionCreated}
//         />
//       )}

//       <TransactionList
//         transactions={transactions}
//         loading={loading}
//         onDelete={handleTransactionDeleted}
//         pagination={pagination}
//         onPageChange={handlePageChange}
//       />
//     </div>
//   );
// };

// export default FinancePage;




// import React, { useState, useEffect, useMemo } from 'react'; // Добавьте useMemo
// import TransactionList from '../components/TransactionList';
// import TransactionForm from '../components/TransactionForm';
// import TransactionFilter from '../components/TransactionFilter';
// import FinanceOverview from '../components/FinanceOverview';
// import { transactionsAPI } from '../api/transactions';
// import { categoriesAPI } from '../api/categories';
// import toast from 'react-hot-toast';
// import '../styles/finance.css';

// const FinancePage = () => {
//   const [transactions, setTransactions] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [filters, setFilters] = useState({});
//   const [refreshCounter, setRefreshCounter] = useState(0);
//   const [pagination, setPagination] = useState({
//     page: 0,
//     size: 10,
//     total: 0
//   });

//   // ФИЛЬТРАЦИЯ НА ФРОНТЕНДЕ
//   const filteredTransactions = useMemo(() => {
//     if (!transactions || transactions.length === 0) {
//       return [];
//     }
    
//     let result = [...transactions];
    
//     // Фильтр по типу
//     if (filters.type) {
//       console.log(`Фильтрация по типу: ${filters.type}`);
//       result = result.filter(t => t.type === filters.type);
//       console.log(`После фильтрации по типу: ${result.length} транзакций`);
//     }
    
//     // Фильтр по категории (по имени)
//     if (filters.category) {
//       console.log(`Фильтрация по категории: ${filters.category}`);
//       result = result.filter(t => {
//         const categoryMatch = 
//           t.category === filters.category ||
//           t.category?.name === filters.category ||
//           t.category?.title === filters.category;
//         return categoryMatch;
//       });
//       console.log(`После фильтрации по категории: ${result.length} транзакций`);
//     }
    
//     // Фильтр по дате
//     if (filters.startDate) {
//       result = result.filter(t => 
//         new Date(t.date) >= new Date(filters.startDate)
//       );
//     }
    
//     if (filters.endDate) {
//       result = result.filter(t => 
//         new Date(t.date) <= new Date(filters.endDate)
//       );
//     }
    
//     // Фильтр по сумме
//     if (filters.minAmount) {
//       const min = parseFloat(filters.minAmount);
//       result = result.filter(t => t.amount >= min);
//     }
    
//     if (filters.maxAmount) {
//       const max = parseFloat(filters.maxAmount);
//       result = result.filter(t => t.amount <= max);
//     }
    
//     return result;
//   }, [transactions, filters]);

//   useEffect(() => {
//     fetchData();
//   }, [filters, pagination.page]);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
      
//       // Параметры для API
//       const params = {
//         page: pagination.page,
//         size: pagination.size,
//         // Пока не отправляем фильтры, фильтруем на фронтенде
//       };
      
//       console.log('Fetching transactions with params:', params);
      
//       const transactionsResponse = await transactionsAPI.getAll(params);
      
//       console.log('Transactions API response:', transactionsResponse.data);
      
//       if (transactionsResponse.data?.transactions) {
//         console.log('Found transactions:', transactionsResponse.data.transactions.length);
        
//         // Проверяем, что транзакции имеют разные типы
//         const incomeCount = transactionsResponse.data.transactions.filter(t => t.type === 'INCOME').length;
//         const expenseCount = transactionsResponse.data.transactions.filter(t => t.type === 'EXPENSE').length;
//         console.log(`INCOME: ${incomeCount}, EXPENSE: ${expenseCount}`);
        
//         setTransactions(transactionsResponse.data.transactions);
//         setPagination(prev => ({
//           ...prev,
//           total: transactionsResponse.data.totalItems || 0
//         }));
//       } else {
//         console.warn('No transactions found in response');
//         setTransactions([]);
//       }

//       const categoriesResponse = await categoriesAPI.getAll();
//       console.log('Categories response:', categoriesResponse.data);
      
//       if (categoriesResponse.data) {
//         setCategories(categoriesResponse.data);
        
//         // Проверяем категории
//         const incomeCats = categoriesResponse.data.filter(c => c.type === 'INCOME');
//         const expenseCats = categoriesResponse.data.filter(c => c.type === 'EXPENSE');
//         console.log(`Income categories: ${incomeCats.length}, Expense categories: ${expenseCats.length}`);
//       }
//     } catch (error) {
//       console.error('Fetch error details:', error);
//       toast.error('Деректерді жүктеу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleFilterChange = (newFilters) => {
//     console.log('New filters applied:', newFilters);
//     setFilters(newFilters);
//     setPagination(prev => ({ ...prev, page: 0 }));
//   };

//   const handlePageChange = (newPage) => {
//     setPagination(prev => ({ ...prev, page: newPage }));
//   };

//   const handleTransactionCreated = () => {
//     setShowForm(false);
//     fetchData();
//     setRefreshCounter(prev => prev + 1);
//   };

//   const handleTransactionDeleted = () => {
//     fetchData();
//     setRefreshCounter(prev => prev + 1);
//   };

//   // Отладочная информация
//   console.log('FinancePage state:', {
//     allTransactions: transactions.length,
//     filteredTransactions: filteredTransactions.length,
//     filters: filters,
//     categories: categories.length
//   });

//   return (
//     <div className="finance-container">
//       <div className="finance-header">
//         <h1>Қаржы басқару</h1>
//         <button 
//           className="btn-primary"
//           onClick={() => setShowForm(true)}
//         >
//           + Жаңа транзакция
//         </button>
//       </div>

//       <FinanceOverview refreshTrigger={refreshCounter} />

//       <TransactionFilter 
//         onFilterChange={handleFilterChange}
//         categories={categories}
//       />

//      {/* Отладочная панель */}
// {Object.keys(filters).length > 0 && (
//   <div style={{
//     backgroundColor: '#f0f9ff',
//     border: '2px solid #3b82f6',
//     borderRadius: '10px',
//     padding: '15px',
//     margin: '20px 0',
//     fontSize: '14px'
//   }}>
//     <h4 style={{ 
//       margin: '0 0 10px 0', 
//       color: '#1e40af', // Синий цвет заголовка
//       fontWeight: '600'
//     }}>
//       Фильтрлер:
//     </h4>
//     <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
//       <div>
//         <strong style={{ color: '#1e40af' }}>Қолданыстағы сүзгілер:</strong>
//         <ul style={{ 
//           margin: '5px 0', 
//           paddingLeft: '20px',
//           color: '#2563eb' // Синий цвет текста
//         }}>
//           {filters.type && <li>Түр: {filters.type === 'INCOME' ? 'Кіріс' : 'Шығын'}</li>}
//           {filters.category && <li>Категория: {filters.category}</li>}
//           {filters.startDate && <li>Басталу күні: {filters.startDate}</li>}
//           {filters.endDate && <li>Аяқталу күні: {filters.endDate}</li>}
//           {(filters.minAmount || filters.maxAmount) && (
//             <li>
//               Сома: {filters.minAmount || '0'} - {filters.maxAmount || '∞'}
//             </li>
//           )}
//         </ul>
//       </div>
//       <div>
//         <strong style={{ color: '#1e40af' }}>Статистика:</strong>
//         <ul style={{ 
//           margin: '5px 0', 
//           paddingLeft: '20px',
//           color: '#2563eb' // Синий цвет текста
//         }}>
//           <li>Барлық транзакциялар: {transactions.length}</li>
//           <li>Сүзілген транзакциялар: {filteredTransactions.length}</li>
//           {filters.type && (
//             <li>
//               Тип бойынша: {filteredTransactions.filter(t => t.type === filters.type).length}/
//               {transactions.filter(t => t.type === filters.type).length}
//             </li>
//           )}
//         </ul>
//       </div>
//     </div>
//   </div>
// )}

//       {showForm && (
//         <TransactionForm
//           categories={categories}
//           onClose={() => setShowForm(false)}
//           onSuccess={handleTransactionCreated}
//         />
//       )}

//       <TransactionList
//         transactions={filteredTransactions} // Используем отфильтрованные данные
//         loading={loading}
//         onDelete={handleTransactionDeleted}
//         pagination={{
//           ...pagination,
//           total: filteredTransactions.length // Используем отфильтрованное количество
//         }}
//         onPageChange={handlePageChange}
//       />
//     </div>
//   );
// };

// export default FinancePage;



import React, { useState, useEffect, useMemo } from 'react';
import { useCurrency } from '../contexts/CurrencyContext'; // Добавить
import TransactionList from '../components/TransactionList';
import TransactionForm from '../components/TransactionForm';
import TransactionFilter from '../components/TransactionFilter';
import FinanceOverview from '../components/FinanceOverview';
import { transactionsAPI } from '../api/transactions';
import { categoriesAPI } from '../api/categories';
import toast from 'react-hot-toast';
import '../styles/finance.css';

const FinancePage = () => {
  const { formatCurrency } = useCurrency(); // Использовать контекст валюты
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({});
  const [refreshCounter, setRefreshCounter] = useState(0);
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    total: 0
  });

  // ФИЛЬТРАЦИЯ НА ФРОНТЕНДЕ
  const filteredTransactions = useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return [];
    }
    
    let result = [...transactions];
    
    // Фильтр по типу
    if (filters.type) {
      console.log(`Фильтрация по типу: ${filters.type}`);
      result = result.filter(t => t.type === filters.type);
      console.log(`После фильтрации по типу: ${result.length} транзакций`);
    }
    
    // Фильтр по категории (по имени)
    if (filters.category) {
      console.log(`Фильтрация по категории: ${filters.category}`);
      result = result.filter(t => {
        const categoryMatch = 
          t.category === filters.category ||
          t.category?.name === filters.category ||
          t.category?.title === filters.category;
        return categoryMatch;
      });
      console.log(`После фильтрации по категории: ${result.length} транзакций`);
    }
    
    // Фильтр по дате
    if (filters.startDate) {
      result = result.filter(t => 
        new Date(t.date) >= new Date(filters.startDate)
      );
    }
    
    if (filters.endDate) {
      result = result.filter(t => 
        new Date(t.date) <= new Date(filters.endDate)
      );
    }
    
    // Фильтр по сумме
    if (filters.minAmount) {
      const min = parseFloat(filters.minAmount);
      result = result.filter(t => t.amount >= min);
    }
    
    if (filters.maxAmount) {
      const max = parseFloat(filters.maxAmount);
      result = result.filter(t => t.amount <= max);
    }
    
    return result;
  }, [transactions, filters]);

  useEffect(() => {
    fetchData();
  }, [filters, pagination.page]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Параметры для API
      const params = {
        page: pagination.page,
        size: pagination.size,
        // Пока не отправляем фильтры, фильтруем на фронтенде
      };
      
      console.log('Fetching transactions with params:', params);
      
      const transactionsResponse = await transactionsAPI.getAll(params);
      
      console.log('Transactions API response:', transactionsResponse.data);
      
      if (transactionsResponse.data?.transactions) {
        console.log('Found transactions:', transactionsResponse.data.transactions.length);
        
        // Проверяем, что транзакции имеют разные типы
        const incomeCount = transactionsResponse.data.transactions.filter(t => t.type === 'INCOME').length;
        const expenseCount = transactionsResponse.data.transactions.filter(t => t.type === 'EXPENSE').length;
        console.log(`INCOME: ${incomeCount}, EXPENSE: ${expenseCount}`);
        
        setTransactions(transactionsResponse.data.transactions);
        setPagination(prev => ({
          ...prev,
          total: transactionsResponse.data.totalItems || 0
        }));
      } else {
        console.warn('No transactions found in response');
        setTransactions([]);
      }

      const categoriesResponse = await categoriesAPI.getAll();
      console.log('Categories response:', categoriesResponse.data);
      
      if (categoriesResponse.data) {
        setCategories(categoriesResponse.data);
        
        // Проверяем категории
        const incomeCats = categoriesResponse.data.filter(c => c.type === 'INCOME');
        const expenseCats = categoriesResponse.data.filter(c => c.type === 'EXPENSE');
        console.log(`Income categories: ${incomeCats.length}, Expense categories: ${expenseCats.length}`);
      }
    } catch (error) {
      console.error('Fetch error details:', error);
      toast.error('Деректерді жүктеу қатесі');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    console.log('New filters applied:', newFilters);
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 0 }));
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  const handleTransactionCreated = () => {
    setShowForm(false);
    fetchData();
    setRefreshCounter(prev => prev + 1);
  };

  const handleTransactionDeleted = () => {
    fetchData();
    setRefreshCounter(prev => prev + 1);
  };

  // Отладочная информация
  console.log('FinancePage state:', {
    allTransactions: transactions.length,
    filteredTransactions: filteredTransactions.length,
    filters: filters,
    categories: categories.length
  });

  return (
    <div className="finance-container">
      <div className="finance-header">
        <h1>Қаржы басқару</h1>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Жаңа транзакция
        </button>
      </div>

      <FinanceOverview refreshTrigger={refreshCounter} />

      <TransactionFilter 
        onFilterChange={handleFilterChange}
        categories={categories}
      />

      {/* Отладочная панель */}
      {Object.keys(filters).length > 0 && (
        <div style={{
          backgroundColor: '#f0f9ff',
          border: '2px solid #3b82f6',
          borderRadius: '10px',
          padding: '15px',
          margin: '20px 0',
          fontSize: '14px'
        }}>
          <h4 style={{ 
            margin: '0 0 10px 0', 
            color: '#1e40af',
            fontWeight: '600'
          }}>
            Фильтрлер:
          </h4>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <strong style={{ color: '#1e40af' }}>Қолданыстағы сүзгілер:</strong>
              <ul style={{ 
                margin: '5px 0', 
                paddingLeft: '20px',
                color: '#2563eb'
              }}>
                {filters.type && <li>Түр: {filters.type === 'INCOME' ? 'Кіріс' : 'Шығын'}</li>}
                {filters.category && <li>Категория: {filters.category}</li>}
                {filters.startDate && <li>Басталу күні: {filters.startDate}</li>}
                {filters.endDate && <li>Аяқталу күні: {filters.endDate}</li>}
                {(filters.minAmount || filters.maxAmount) && (
                  <li>
                    Сома: {filters.minAmount || '0'} - {filters.maxAmount || '∞'}
                  </li>
                )}
              </ul>
            </div>
            <div>
              <strong style={{ color: '#1e40af' }}>Статистика:</strong>
              <ul style={{ 
                margin: '5px 0', 
                paddingLeft: '20px',
                color: '#2563eb'
              }}>
                <li>Барлық транзакциялар: {transactions.length}</li>
                <li>Сүзілген транзакциялар: {filteredTransactions.length}</li>
                {filters.type && (
                  <li>
                    Тип бойынша: {filteredTransactions.filter(t => t.type === filters.type).length}/
                    {transactions.filter(t => t.type === filters.type).length}
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <TransactionForm
          categories={categories}
          onClose={() => setShowForm(false)}
          onSuccess={handleTransactionCreated}
        />
      )}

      <TransactionList
        transactions={filteredTransactions}
        loading={loading}
        onDelete={handleTransactionDeleted}
        pagination={{
          ...pagination,
          total: filteredTransactions.length
        }}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default FinancePage;