// import React from 'react';
// import { Navigate, Outlet } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';

// const AdminRoute = () => {
//   const { user, loading } = useAuth();

//   if (loading) {
//     return (
//       <div className="loading-container">
//         <div className="spinner"></div>
//       </div>
//     );
//   }

//   return user?.role === 'ADMIN' ? <Outlet /> : <Navigate to="/" />;
// };

// export default AdminRoute;

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AdminRoute = () => {
  const { user, loading } = useAuth();

  console.log('AdminRoute - User data:', user);
  console.log('AdminRoute - User roles:', user?.roles);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  // Проверяем массив roles, содержит ли он 'ADMIN'
  const isAdmin = user?.roles?.includes('ADMIN');

  console.log('AdminRoute - Is admin?:', isAdmin);

  return isAdmin ? <Outlet /> : <Navigate to="/" />;
};

export default AdminRoute;