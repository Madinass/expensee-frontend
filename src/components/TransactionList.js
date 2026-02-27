// import React from 'react';
// import { transactionsAPI } from '../api/transactions';
// import toast from 'react-hot-toast';

// const TransactionList = ({ transactions, loading, onDelete, pagination, onPageChange }) => {
//   const handleDelete = async (id) => {
//     if (window.confirm('Транзакцияны жоюға сенімдісіз бе?')) {
//       try {
//         await transactionsAPI.delete(id);
//         toast.success('Транзакция жойылды');
//         onDelete();
//       } catch (error) {
//         toast.error('Жою қатесі');
//       }
//     }
//   };

//   if (loading) {
//     return (
//       <div className="loading-container">
//         <div className="spinner"></div>
//       </div>
//     );
//   }

//   if (transactions.length === 0) {
//     return (
//       <div className="empty-state">
//         <p>Транзакциялар табылмады</p>
//       </div>
//     );
//   }

//   const totalPages = Math.ceil(pagination.total / pagination.size);

//   return (
//     <div className="transaction-list">
//       <table>
//         <thead>
//           <tr>
//             <th>Тақырып</th>
//             <th>Сома</th>
//             <th>Түрі</th>
//             <th>Категория</th>
//             <th>Күні</th>
//             <th>Әрекеттер</th>
//           </tr>
//         </thead>
//         <tbody>
//           {transactions.map((transaction) => (
//             <tr key={transaction.id}>
//               <td>
//                 <div className="transaction-title">
//                   <span>{transaction.title}</span>
//                   {transaction.description && (
//                     <small className="description">{transaction.description}</small>
//                   )}
//                 </div>
//               </td>
//               <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                 {transaction.type === 'INCOME' ? '+' : '-'} 
//                 {transaction.amount?.toLocaleString()} ₸
//               </td>
//               <td>
//                 <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                   {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
//                 </span>
//               </td>
//               <td>{transaction.category}</td>
//               <td>{transaction.date ? new Date(transaction.date).toLocaleDateString('kk-KZ') : '-'}</td>
//               <td>
//                 <button 
//                   className="btn-sm btn-danger"
//                   onClick={() => handleDelete(transaction.id)}
//                 >
//                   Жою
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {totalPages > 1 && (
//         <div className="pagination">
//           <button 
//             onClick={() => onPageChange(pagination.page - 1)}
//             disabled={pagination.page === 0}
//           >
//             ← Алдыңғы
//           </button>
          
//           <span>
//             Бет {pagination.page + 1} / {totalPages}
//           </span>
          
//           <button 
//             onClick={() => onPageChange(pagination.page + 1)}
//             disabled={pagination.page >= totalPages - 1}
//           >
//             Келесі →
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TransactionList; 




// import React from 'react';
// import { transactionsAPI } from '../api/transactions';
// import toast from 'react-hot-toast';

// const TransactionList = ({ transactions, loading, onDelete, pagination, onPageChange }) => {
//   console.log('TransactionList - Data received:', {
//     transactionCount: transactions.length,
//     transactions: transactions,
//     loading: loading,
//     pagination: pagination
//   });

//   const handleDelete = async (id) => {
//     if (window.confirm('Транзакцияны жоюға сенімдісіз бе?')) {
//       try {
//         await transactionsAPI.delete(id);
//         toast.success('Транзакция жойылды');
//         onDelete();
//       } catch (error) {
//         toast.error('Жою қатесі');
//       }
//     }
//   };

//   if (loading) {
//     return (
//       <div className="transaction-loading">
//         <div className="spinner"></div>
//         <p>Транзакциялар жүктелуде...</p>
//       </div>
//     );
//   }

//   if (!transactions || transactions.length === 0) {
//     return (
//       <div className="empty-state">
//         <h3>Транзакциялар табылмады</h3>
//         <p>Мүмкін сізде транзакциялар жоқ немесе сүзгілер нәтиже бермеді</p>
//       </div>
//     );
//   }

//   const totalPages = Math.ceil(pagination.total / pagination.size);

//   return (
//     <div className="transaction-list" style={{ marginTop: '48px' }}>
//       <div className="transaction-header">
//         <h3>Транзакциялар тізімі ({transactions.length})</h3>
//       </div>
      
//       <div className="transaction-content">
//         <table>
//           <thead>
//             <tr>
//               <th>Тақырып</th>
//               <th>Сома</th>
//               <th>Түрі</th>
//               <th>Категория</th>
//               <th>Күні</th>
//               <th>Әрекеттер</th>
//             </tr>
//           </thead>
//           <tbody>
//             {transactions.map((transaction) => {
//               const categoryName = transaction.category || '-';
//               const amount = transaction.amount || 0;
//               const type = transaction.type || 'EXPENSE';
              
//               return (
//                 <tr key={transaction.id}>
//                   <td>
//                     <div className="transaction-title">
//                       <strong>{transaction.title || 'Тақырыпсыз'}</strong>
//                       {transaction.description && (
//                         <small className="description">{transaction.description}</small>
//                       )}
//                     </div>
//                   </td>
//                   <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                     {transaction.type === 'INCOME' ? '+' : '-'} 
//                     {(transaction.amount || 0).toLocaleString()} ₸
//                   </td>
//                   <td>
//                     <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
//                       {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
//                     </span>
//                   </td>
//                   <td>{categoryName}</td>
//                   <td>
//                     {transaction.date 
//                       ? new Date(transaction.date).toLocaleDateString('kk-KZ') 
//                       : '-'
//                     }
//                   </td>
//                   <td>
//                     <button 
//                       className="btn-sm btn-danger"
//                       onClick={() => handleDelete(transaction.id)}
//                     >
//                       Жою
//                     </button>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>

//         {totalPages > 1 && (
//           <div className="pagination">
//             <button 
//               onClick={() => onPageChange(pagination.page - 1)}
//               disabled={pagination.page === 0}
//               className="pagination-btn"
//             >
//               ← Артқа
//             </button>
            
//             <div className="pagination-info">
//               <span>Бет {pagination.page + 1} / {totalPages}</span>
//             </div>
            
//             <button 
//               onClick={() => onPageChange(pagination.page + 1)}
//               disabled={pagination.page >= totalPages - 1}
//               className="pagination-btn"
//             >
//               Алға →
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TransactionList;

import React from 'react';
import { useCurrency } from '../contexts/CurrencyContext'; // Добавить
import { transactionsAPI } from '../api/transactions';
import toast from 'react-hot-toast';

const TransactionList = ({ transactions, loading, onDelete, pagination, onPageChange }) => {
  const { formatCurrency } = useCurrency(); // Использовать контекст валюты
  
  console.log('TransactionList - Data received:', {
    transactionCount: transactions.length,
    transactions: transactions,
    loading: loading,
    pagination: pagination
  });

  const handleDelete = async (id) => {
    if (window.confirm('Транзакцияны жоюға сенімдісіз бе?')) {
      try {
        await transactionsAPI.delete(id);
        toast.success('Транзакция жойылды');
        onDelete();
      } catch (error) {
        toast.error('Жою қатесі');
      }
    }
  };

  if (loading) {
    return (
      <div className="transaction-loading">
        <div className="spinner"></div>
        <p>Транзакциялар жүктелуде...</p>
      </div>
    );
  }

  if (!transactions || transactions.length === 0) {
    return (
      <div className="empty-state">
        <h3>Транзакциялар табылмады</h3>
        <p>Мүмкін сізде транзакциялар жоқ немесе сүзгілер нәтиже бермеді</p>
      </div>
    );
  }

  const totalPages = Math.ceil(pagination.total / pagination.size);

  return (
    <div className="transaction-list" style={{ marginTop: '48px' }}>
      <div className="transaction-header">
        <h3>Транзакциялар тізімі ({transactions.length})</h3>
      </div>
      
      <div className="transaction-content">
        <table>
          <thead>
            <tr>
              <th>Тақырып</th>
              <th>Сома</th>
              <th>Түрі</th>
              <th>Категория</th>
              <th>Күні</th>
              <th>Әрекеттер</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => {
              const categoryName = transaction.category || '-';
              const amount = transaction.amount || 0;
              const type = transaction.type || 'EXPENSE';
              
              return (
                <tr key={transaction.id}>
                  <td>
                    <div className="transaction-title">
                      <strong>{transaction.title || 'Тақырыпсыз'}</strong>
                      {transaction.description && (
                        <small className="description">{transaction.description}</small>
                      )}
                    </div>
                  </td>
                  <td className={`amount ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
                    {transaction.type === 'INCOME' ? '+' : '-'} 
                    {formatCurrency(transaction.amount || 0)}
                  </td>
                  <td>
                    <span className={`type-badge ${transaction.type === 'INCOME' ? 'income' : 'expense'}`}>
                      {transaction.type === 'INCOME' ? 'Кіріс' : 'Шығын'}
                    </span>
                  </td>
                  <td>{categoryName}</td>
                  <td>
                    {transaction.date 
                      ? new Date(transaction.date).toLocaleDateString('kk-KZ') 
                      : '-'
                    }
                  </td>
                  <td>
                    <button 
                      className="btn-sm btn-danger"
                      onClick={() => handleDelete(transaction.id)}
                    >
                      Жою
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className="pagination">
            <button 
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={pagination.page === 0}
              className="pagination-btn"
            >
              ← Артқа
            </button>
            
            <div className="pagination-info">
              <span>Бет {pagination.page + 1} / {totalPages}</span>
            </div>
            
            <button 
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={pagination.page >= totalPages - 1}
              className="pagination-btn"
            >
              Алға →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionList;