// import React from 'react';

// const StatsCard = ({ title, value, type, icon }) => {
//   const getTypeClass = () => {
//     switch (type) {
//       case 'income': return 'stats-income';
//       case 'expense': return 'stats-expense';
//       case 'balance': return 'stats-balance';
//       default: return 'stats-default';
//     }
//   };

//   return (
//     <div className={`stats-card ${getTypeClass()}`}>
//       <div className="stats-icon">{icon}</div>
//       <div className="stats-content">
//         <h3 className="stats-title">{title}</h3>
//         <p className="stats-value">{value}</p>
//       </div>
//     </div>
//   );
// };

// export default StatsCard;

import React from 'react';

const StatsCard = ({ title, value, type, icon, subtitle }) => {
  const getTypeClass = () => {
    switch (type) {
      case 'income': return 'stats-income';
      case 'expense': return 'stats-expense';
      case 'balance': return 'stats-balance';
      case 'negative': return 'stats-negative';
      case 'transactions': return 'stats-transactions';
      default: return 'stats-default';
    }
  };

  return (
    <div className={`stats-card ${getTypeClass()}`}>
      <div className="stats-header">
        <div className="stats-icon">{icon}</div>
        <h3 className="stats-title">{title}</h3>
      </div>
      <div className="stats-content">
        <p className="stats-value">{value}</p>
        {subtitle && <p className="stats-subtitle">{subtitle}</p>}
      </div>
    </div>
  );
};

export default StatsCard;