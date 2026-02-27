// import React, { useState, useEffect, useMemo } from 'react';

// const TransactionFilter = ({ onFilterChange, categories }) => {
//   const [filters, setFilters] = useState({
//     type: '',
//     category: '',
//     startDate: '',
//     endDate: '',
//     minAmount: '',
//     maxAmount: ''
//   });

//   // Категорияларды тип бойынша сүзгілеу
//   const filteredCategories = useMemo(() => {
//     if (!categories || categories.length === 0) {
//       return [];
//     }
    
//     if (!filters.type) {
//       return categories;
//     }
    
//     // Типті стандарттау (бүкіл үлкен әріппен)
//     const selectedType = filters.type.toUpperCase();
    
//     return categories.filter(cat => {
//       // Бірнеше ықтимал тип өрістерін тексеру
//       const catType = (cat.type || cat.categoryType || '').toString().toUpperCase();
//       return catType === selectedType;
//     });
//   }, [categories, filters.type]);

//   // Категорияны таңдау өзгергенде
//   useEffect(() => {
//     // Егер таңдалған категория қол жетімді емес болса, оны тазалау
//     if (filters.category && filteredCategories.length > 0) {
//       const categoryExists = filteredCategories.some(cat => 
//         getCategoryValue(cat) === filters.category
//       );
      
//       if (!categoryExists) {
//         setFilters(prev => ({ ...prev, category: '' }));
//       }
//     }
//   }, [filteredCategories, filters.category]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
    
//     const newFilters = { ...filters, [name]: value };
    
//     // Егер тип өзгерсе, категорияны тазалау
//     if (name === 'type') {
//       newFilters.category = '';
//     }
    
//     setFilters(newFilters);
//   };

//   const handleApply = () => {
//     // Бос өрістерді алып тастау
//     const cleanFilters = {};
    
//     Object.keys(filters).forEach(key => {
//       if (filters[key] !== '' && filters[key] !== null && filters[key] !== undefined) {
//         cleanFilters[key] = filters[key];
//       }
//     });
    
//     onFilterChange(cleanFilters);
//   };

//   const handleReset = () => {
//     const resetFilters = {
//       type: '',
//       category: '',
//       startDate: '',
//       endDate: '',
//       minAmount: '',
//       maxAmount: ''
//     };
//     setFilters(resetFilters);
//     onFilterChange(resetFilters);
//   };

//   // Категория атын алу (көрсету үшін)
//   const getCategoryName = (cat) => {
//     return cat.name || cat.categoryName || cat.title || 'Белгісіз';
//   };

//   // Категория мәнін алу (value үшін)
//   const getCategoryValue = (cat) => {
//     return cat.name || cat.categoryName || cat.title || '';
//   };

//   // Категория иконкасын алу
//   const getCategoryIcon = (cat) => {
//     return cat.icon || cat.categoryIcon || '📋';
//   };

//   // Debug функциясы
//   const showDebugInfo = () => {
//     console.log('=== ДЕБАГ АҚПАРАТЫ ===');
//     console.log('Барлық категориялар:', categories);
//     console.log('Таңдалған тип:', filters.type);
//     console.log('Сүзгіленген категориялар:', filteredCategories);
//     console.log('Қолжетімді категориялар саны:', filteredCategories.length);
    
//     if (filteredCategories.length > 0) {
//       console.log('Бірінші сүзгіленген категория:', filteredCategories[0]);
//       console.log('Оның типі:', filteredCategories[0].type);
//     }
//   };

//   return (
//     <div className="filter-container">
//       <div className="filter-header">
//         <h3>Сүзу</h3>
//         <button 
//           className="btn-secondary btn-sm"
//           onClick={showDebugInfo}
//           type="button"
//         >
//           🔍 Debug
//         </button>
//       </div>
      
//       <div className="filter-grid">
//         <div className="filter-group">
//           <label>Түрі</label>
//           <select 
//             name="type" 
//             value={filters.type} 
//             onChange={handleChange}
//             className="filter-select"
//           >
//             <option value="">Барлығы</option>
//             <option value="INCOME">Кіріс</option>
//             <option value="EXPENSE">Шығын</option>
//           </select>
//         </div>

//         <div className="filter-group">
//           <label>Категория</label>
//           <select 
//             name="category" 
//             value={filters.category} 
//             onChange={handleChange}
//             className="filter-select"
//             disabled={!filteredCategories || filteredCategories.length === 0}
//           >
//             <option value="">Барлығы</option>
//             {filteredCategories.map((cat, index) => (
//               <option key={cat.id || index} value={getCategoryValue(cat)}>
//                 {getCategoryIcon(cat)} {getCategoryName(cat)}
//               </option>
//             ))}
//           </select>
          
//           <div className="category-stats">
//             <small>
//               {!categories || categories.length === 0 
//                 ? 'Категориялар жүктелмеді' 
//                 : `${filteredCategories.length} категория қолжетімді`}
//             </small>
//           </div>
//         </div>

//         <div className="filter-group">
//           <label>Басталу күні</label>
//           <input
//             type="date"
//             name="startDate"
//             value={filters.startDate}
//             onChange={handleChange}
//             className="filter-input"
//             max={filters.endDate || undefined}
//           />
//         </div>

//         <div className="filter-group">
//           <label>Аяқталу күні</label>
//           <input
//             type="date"
//             name="endDate"
//             value={filters.endDate}
//             onChange={handleChange}
//             className="filter-input"
//             min={filters.startDate || undefined}
//           />
//         </div>

//         <div className="filter-group">
//           <label>Минималды сома</label>
//           <input
//             type="number"
//             name="minAmount"
//             value={filters.minAmount}
//             onChange={handleChange}
//             placeholder="0"
//             min="0"
//             step="0.01"
//             className="filter-input"
//           />
//         </div>

//         <div className="filter-group">
//           <label>Максималды сома</label>
//           <input
//             type="number"
//             name="maxAmount"
//             value={filters.maxAmount}
//             onChange={handleChange}
//             placeholder="∞"
//             min="0"
//             step="0.01"
//             className="filter-input"
//           />
//         </div>
//       </div>

//       <div className="filter-info">
//         <p style={{
//     color: '#ffffff !important',
//     opacity: '0.95 !important',
//     margin: '0 !important',
//     fontWeight: '500 !important'
//   }}>
//     <strong style={{ color: '#fbbf24 !important' }}>
//       Қолданыстағы сүзгілер:
//     </strong>
//     {filters.type ? ` Түр: ${filters.type === 'INCOME' ? 'Кіріс' : 'Шығын'}` : ''}
//     {filters.category ? ` | Категория: ${filters.category}` : ''}
//     {filters.startDate ? ` | Басталу: ${filters.startDate}` : ''}
//     {filters.endDate ? ` | Аяқталу: ${filters.endDate}` : ''}
//     {(filters.minAmount || filters.maxAmount) ? 
//       ` | Сома: ${filters.minAmount || '0'} - ${filters.maxAmount || '∞'}` : ''}
//     {Object.values(filters).every(v => !v) ? ' Сүзгілер қолданылмаған' : ''}
//   </p>
//       </div>

//       <div className="filter-actions">
//         <button 
//           className="btn-secondary" 
//           onClick={handleReset}
//           type="button"
//           disabled={Object.values(filters).every(v => !v)}
//         >
//           Тазалау
//         </button>
//         <button 
//           className="btn-primary" 
//           onClick={handleApply}
//           type="button"
//         >
//           Сүзу
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TransactionFilter;


import React, { useState, useEffect, useMemo } from 'react';

const TransactionFilter = ({ onFilterChange, categories }) => {
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    startDate: '',
    endDate: '',
    minAmount: '',
    maxAmount: ''
  });

  // Категорияларды тип бойынша сүзгілеу
  const filteredCategories = useMemo(() => {
    if (!categories || categories.length === 0) {
      return [];
    }
    
    if (!filters.type) {
      return categories;
    }
    
    // Типті стандарттау (бүкіл үлкен әріппен)
    const selectedType = filters.type.toUpperCase();
    
    return categories.filter(cat => {
      // Бірнеше ықтимал тип өрістерін тексеру
      const catType = (cat.type || cat.categoryType || '').toString().toUpperCase();
      return catType === selectedType;
    });
  }, [categories, filters.type]);

  // Категорияны таңдау өзгергенде
  useEffect(() => {
    // Егер таңдалған категория қол жетімді емес болса, оны тазалау
    if (filters.category && filteredCategories.length > 0) {
      const categoryExists = filteredCategories.some(cat => 
        getCategoryValue(cat) === filters.category
      );
      
      if (!categoryExists) {
        setFilters(prev => ({ ...prev, category: '' }));
      }
    }
  }, [filteredCategories, filters.category]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    const newFilters = { ...filters, [name]: value };
    
    // Егер тип өзгерсе, категорияны тазалау
    if (name === 'type') {
      newFilters.category = '';
    }
    
    setFilters(newFilters);
  };

  const handleApply = () => {
    // Бос өрістерді алып тастау
    const cleanFilters = {};
    
    Object.keys(filters).forEach(key => {
      if (filters[key] !== '' && filters[key] !== null && filters[key] !== undefined) {
        cleanFilters[key] = filters[key];
      }
    });
    
    onFilterChange(cleanFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      type: '',
      category: '',
      startDate: '',
      endDate: '',
      minAmount: '',
      maxAmount: ''
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  // Категория атын алу (көрсету үшін)
  const getCategoryName = (cat) => {
    return cat.name || cat.categoryName || cat.title || 'Белгісіз';
  };

  // Категория мәнін алу (value үшін)
  const getCategoryValue = (cat) => {
    return cat.name || cat.categoryName || cat.title || '';
  };

  // Категория иконкасын алу
  const getCategoryIcon = (cat) => {
    return cat.icon || cat.categoryIcon || '📋';
  };

  // Debug функциясы
  const showDebugInfo = () => {
    console.log('=== ДЕБАГ АҚПАРАТЫ ===');
    console.log('Барлық категориялар:', categories);
    console.log('Таңдалған тип:', filters.type);
    console.log('Сүзгіленген категориялар:', filteredCategories);
    console.log('Қолжетімді категориялар саны:', filteredCategories.length);
    
    if (filteredCategories.length > 0) {
      console.log('Бірінші сүзгіленген категория:', filteredCategories[0]);
      console.log('Оның типі:', filteredCategories[0].type);
    }
  };

  return (
    <div className="filter-container">
      <div className="filter-header">
        <h3>Сүзу</h3>
        <button 
          className="btn-secondary btn-sm"
          onClick={showDebugInfo}
          type="button"
        >
          🔍 Debug
        </button>
      </div>
      
      <div className="filter-grid">
        <div className="filter-group">
          <label>Түрі</label>
          <select 
            name="type" 
            value={filters.type} 
            onChange={handleChange}
            className="filter-select"
          >
            <option value="">Барлығы</option>
            <option value="INCOME">Кіріс</option>
            <option value="EXPENSE">Шығын</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Категория</label>
          <select 
            name="category" 
            value={filters.category} 
            onChange={handleChange}
            className="filter-select"
            disabled={!filteredCategories || filteredCategories.length === 0}
          >
            <option value="">Барлығы</option>
            {filteredCategories.map((cat, index) => (
              <option key={cat.id || index} value={getCategoryValue(cat)}>
                {getCategoryIcon(cat)} {getCategoryName(cat)}
              </option>
            ))}
          </select>
          
          <div className="category-stats">
            <small>
              {!categories || categories.length === 0 
                ? 'Категориялар жүктелмеді' 
                : `${filteredCategories.length} категория қолжетімді`}
            </small>
          </div>
        </div>

        <div className="filter-group">
          <label>Басталу күні</label>
          <input
            type="date"
            name="startDate"
            value={filters.startDate}
            onChange={handleChange}
            className="filter-input"
            max={filters.endDate || undefined}
          />
        </div>

        <div className="filter-group">
          <label>Аяқталу күні</label>
          <input
            type="date"
            name="endDate"
            value={filters.endDate}
            onChange={handleChange}
            className="filter-input"
            min={filters.startDate || undefined}
          />
        </div>

        <div className="filter-group">
          <label>Минималды сома</label>
          <input
            type="number"
            name="minAmount"
            value={filters.minAmount}
            onChange={handleChange}
            placeholder="0"
            min="0"
            step="0.01"
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label>Максималды сома</label>
          <input
            type="number"
            name="maxAmount"
            value={filters.maxAmount}
            onChange={handleChange}
            placeholder="∞"
            min="0"
            step="0.01"
            className="filter-input"
          />
        </div>
      </div>

      <div className="filter-info">
        <p style={{
          color: '#1e293b',
          opacity: 0.95,
          margin: 0,
          fontWeight: 500,
          fontSize: '14px'
        }}>
          <strong style={{ 
            color: '#3b82f6',
            fontWeight: 700 
          }}>
            Қолданыстағы сүзгілер:
          </strong>
          {filters.type ? ` Түр: ${filters.type === 'INCOME' ? 'Кіріс' : 'Шығын'}` : ''}
          {filters.category ? ` | Категория: ${filters.category}` : ''}
          {filters.startDate ? ` | Басталу: ${filters.startDate}` : ''}
          {filters.endDate ? ` | Аяқталу: ${filters.endDate}` : ''}
          {(filters.minAmount || filters.maxAmount) ? 
            ` | Сома: ${filters.minAmount || '0'} - ${filters.maxAmount || '∞'}` : ''}
          {Object.values(filters).every(v => !v) ? ' Сүзгілер қолданылмаған' : ''}
        </p>
      </div>

      <div className="filter-actions">
        <button 
          className="btn-secondary" 
          onClick={handleReset}
          type="button"
          disabled={Object.values(filters).every(v => !v)}
        >
          Тазалау
        </button>
        <button 
          className="btn-primary" 
          onClick={handleApply}
          type="button"
        >
          Сүзу
        </button>
      </div>
    </div>
  );
};

export default TransactionFilter;