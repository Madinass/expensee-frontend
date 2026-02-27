// import React, { useState, useEffect } from 'react';
// import { transactionsAPI } from '../api/transactions';
// import toast from 'react-hot-toast';

// const TransactionForm = ({ categories, onClose, onSuccess }) => {
//   const [formData, setFormData] = useState({
//     title: '',
//     amount: '',
//     type: 'EXPENSE',
//     category: '',
//     date: new Date().toISOString().split('T')[0],
//     description: ''
//   });
//   const [loading, setLoading] = useState(false);

//   const incomeCategories = categories.filter(c => c.type === 'INCOME');
//   const expenseCategories = categories.filter(c => c.type === 'EXPENSE');

//   useEffect(() => {
//     if (formData.type === 'INCOME' && incomeCategories.length > 0) {
//       setFormData(prev => ({ ...prev, category: incomeCategories[0].name }));
//     } else if (formData.type === 'EXPENSE' && expenseCategories.length > 0) {
//       setFormData(prev => ({ ...prev, category: expenseCategories[0].name }));
//     }
//   }, [formData.type, incomeCategories, expenseCategories]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!formData.title || !formData.amount || !formData.category) {
//       toast.error('Міндетті өрістерді толтырыңыз');
//       return;
//     }

//     if (parseFloat(formData.amount) <= 0) {
//       toast.error('Сома оң сан болуы керек');
//       return;
//     }

//     try {
//       setLoading(true);
//       await transactionsAPI.create(formData);
//       toast.success('Транзакция сәтті қосылды');
//       onSuccess();
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Қосу қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">
//         <div className="modal-header">
//           <h3>Жаңа транзакция</h3>
//           <button className="close-btn" onClick={onClose}>×</button>
//         </div>

//         <form onSubmit={handleSubmit}>
//           <div className="form-row">
//             <div className="form-group">
//               <label>Тақырып *</label>
//               <input
//                 type="text"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleChange}
//                 placeholder="Транзакция тақырыбы"
//                 required
//               />
//             </div>

//             <div className="form-group">
//               <label>Сома *</label>
//               <input
//                 type="number"
//                 name="amount"
//                 value={formData.amount}
//                 onChange={handleChange}
//                 placeholder="0.00"
//                 min="0"
//                 step="0.01"
//                 required
//               />
//             </div>
//           </div>

//           <div className="form-row">
//             <div className="form-group">
//               <label>Түрі *</label>
//               <select
//                 name="type"
//                 value={formData.type}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="EXPENSE">Шығын</option>
//                 <option value="INCOME">Кіріс</option>
//               </select>
//             </div>

//             <div className="form-group">
//               <label>Категория *</label>
//               <select
//                 name="category"
//                 value={formData.category}
//                 onChange={handleChange}
//                 required
//               >
//                 {formData.type === 'INCOME'
//                   ? incomeCategories.map(cat => (
//                       <option key={cat.id} value={cat.name}>
//                         {cat.icon} {cat.name}
//                       </option>
//                     ))
//                   : expenseCategories.map(cat => (
//                       <option key={cat.id} value={cat.name}>
//                         {cat.icon} {cat.name}
//                       </option>
//                     ))
//                 }
//               </select>
//             </div>
//           </div>

//           <div className="form-group">
//             <label>Күні</label>
//             <input
//               type="date"
//               name="date"
//               value={formData.date}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group">
//             <label>Сипаттама</label>
//             <textarea
//               name="description"
//               value={formData.description}
//               onChange={handleChange}
//               placeholder="Қосымша сипаттама"
//               rows="3"
//             />
//           </div>

//           <div className="modal-actions">
//             <button type="button" className="btn-secondary" onClick={onClose}>
//               Бас тарту
//             </button>
//             <button type="submit" className="btn-primary" disabled={loading}>
//               {loading ? 'Сақталуда...' : 'Сақтау'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default TransactionForm;

import React, { useState, useEffect, useRef } from 'react';
import { transactionsAPI } from '../api/transactions';
import toast from 'react-hot-toast';

const TransactionForm = ({ categories, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'EXPENSE',
    category: '',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [hasSetInitialCategory, setHasSetInitialCategory] = useState(false);

  // Категорияларды түрі бойынша фильтрлеу
  const incomeCategories = categories?.filter(c => c.type === 'INCOME') || [];
  const expenseCategories = categories?.filter(c => c.type === 'EXPENSE') || [];

  console.log('Categories from props:', categories);
  console.log('Income categories:', incomeCategories);
  console.log('Expense categories:', expenseCategories);
  console.log('Form data:', formData);

  // Бастапқы категорияны БІР РЕТ орнату
  useEffect(() => {
    if (!hasSetInitialCategory && categories && categories.length > 0) {
      console.log('Setting initial category...');
      
      if (formData.type === 'INCOME' && incomeCategories.length > 0) {
        const firstCategory = incomeCategories[0];
        console.log('Setting first income category:', firstCategory.name);
        setFormData(prev => ({ 
          ...prev, 
          category: firstCategory.name 
        }));
      } else if (formData.type === 'EXPENSE' && expenseCategories.length > 0) {
        const firstCategory = expenseCategories[0];
        console.log('Setting first expense category:', firstCategory.name);
        setFormData(prev => ({ 
          ...prev, 
          category: firstCategory.name 
        }));
      }
      
      setHasSetInitialCategory(true);
    }
  }, [categories, formData.type, incomeCategories, expenseCategories, hasSetInitialCategory]);

  // Түр өзгергенде категорияны жаңарту (бірақ бір рет ғана)
  useEffect(() => {
    if (hasSetInitialCategory) {
      console.log('Type changed, updating category...');
      
      if (formData.type === 'INCOME' && incomeCategories.length > 0) {
        const firstCategory = incomeCategories[0];
        console.log('Updating to income category:', firstCategory.name);
        setFormData(prev => ({ 
          ...prev, 
          category: firstCategory.name 
        }));
      } else if (formData.type === 'EXPENSE' && expenseCategories.length > 0) {
        const firstCategory = expenseCategories[0];
        console.log('Updating to expense category:', firstCategory.name);
        setFormData(prev => ({ 
          ...prev, 
          category: firstCategory.name 
        }));
      }
    }
  }, [formData.type, hasSetInitialCategory]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(`Changing ${name} to ${value}`);
    
    if (name === 'type') {
      // Түр өзгергенде, категорияны да өзгерту
      setFormData(prev => ({ 
        ...prev, 
        [name]: value,
        category: '' // Жаңа түрге сәйкес категорияны таңдау үшін бос қалдыру
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log('Form data to submit:', formData);
    
    if (!formData.title || !formData.amount || !formData.category) {
      toast.error('Міндетті өрістерді толтырыңыз');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Сома оң сан болуы керек');
      return;
    }

    try {
      setLoading(true);
      
      const transactionData = {
        title: formData.title,
        amount: amount,
        type: formData.type,
        category: formData.category,
        date: formData.date,
        description: formData.description || ''
      };
      
      console.log('Sending transaction data:', transactionData);
      
      await transactionsAPI.create(transactionData);
      toast.success('Транзакция сәтті қосылды');
      onSuccess();
    } catch (error) {
      console.error('Transaction create error:', error);
      
      if (error.response?.data?.message) {
        toast.error(`Қосу қатесі: ${error.response.data.message}`);
      } else {
        toast.error('Қосу қатесі');
      }
    } finally {
      setLoading(false);
    }
  };

  // Егер категориялар жоқ болса
  if (!categories || categories.length === 0) {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="modal-header">
            <h3>Жаңа транзакция</h3>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
          <div className="error-message">
            <p>Категориялар жүктелмеді.</p>
            <p>API эндпоинт: /api/categories</p>
            <button 
              className="btn-secondary"
              onClick={() => {
                console.log('Trying to fetch categories...');
                fetch('http://localhost:8080/api/categories', {
                  headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                  }
                })
                .then(res => res.json())
                .then(data => console.log('API response:', data));
              }}
            >
              API-ны тексеру
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Жаңа транзакция</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Тақырып *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Транзакция тақырыбы"
                required
              />
            </div>

            <div className="form-group">
              <label>Сома *</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0.00"
                min="0.01"
                step="0.01"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Түрі *</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="EXPENSE">Шығын</option>
                <option value="INCOME">Кіріс</option>
              </select>
            </div>

            <div className="form-group">
              <label>Категория *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                key={formData.type} // Түр өзгергенде компонентті қайта құру
              >
                <option value="">Категорияны таңдаңыз</option>
                {formData.type === 'INCOME'
                  ? incomeCategories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.icon || '💰'} {cat.name}
                      </option>
                    ))
                  : expenseCategories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.icon || '📋'} {cat.name}
                      </option>
                    ))
                }
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Күні</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Сипаттама</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Қосымша сипаттама"
              rows="3"
            />
          </div>

          <div className="debug-info">
            <p><strong>Ақпарат:</strong></p>
            <p>Категориялар: {categories.length}</p>
            <p>Таңдалған түр: {formData.type}</p>
            <p>Таңдалған категория: <strong>{formData.category}</strong></p>
            <p>Бастапқы категория орнатылды: {hasSetInitialCategory ? 'Иә' : 'Жоқ'}</p>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Артқа
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Сақталуда...' : 'Сақтау'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;