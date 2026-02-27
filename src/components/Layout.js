// import React, { useState } from 'react';
// import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import '../styles/layout.css';

// const Layout = () => {
//   const { user, logout } = useAuth();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [sidebarOpen, setSidebarOpen] = useState(true);

//   console.log('Layout - User roles:', user?.roles);

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   const isActive = (path) => {
//     return location.pathname === path;
//   };

//   // Проверяем, является ли пользователь админом
//   const isAdmin = user?.roles?.includes('ADMIN');

//   return (
//     <div className="layout-container">
//       {/* Sidebar */}
//       <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
//         <div className="sidebar-header">
//           <h2>Expense Tracker</h2>
//           <button 
//             className="sidebar-toggle"
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//           >
//             {sidebarOpen ? '◀' : '▶'}
//           </button>
//         </div>

//         <div className="sidebar-menu">
//           <Link 
//             to="/" 
//             className={`menu-item ${isActive('/') ? 'active' : ''}`}
//           >
//             <span className="menu-icon">🏠</span>
//             {sidebarOpen && <span className="menu-text">Басты бет</span>}
//           </Link>

//           <Link 
//             to="/finance" 
//             className={`menu-item ${isActive('/finance') ? 'active' : ''}`}
//           >
//             <span className="menu-icon">💰</span>
//             {sidebarOpen && <span className="menu-text">Қаржы</span>}
//           </Link>

//           <Link 
//             to="/profile" 
//             className={`menu-item ${isActive('/profile') ? 'active' : ''}`}
//           >
//             <span className="menu-icon">👤</span>
//             {sidebarOpen && <span className="menu-text">Профиль</span>}
//           </Link>

//           {/* Показываем админскую ссылку только если пользователь админ */}
//           {isAdmin && (
//             <Link 
//               to="/admin" 
//               className={`menu-item ${isActive('/admin') ? 'active' : ''}`}
//             >
//               <span className="menu-icon">⚙️</span>
//               {sidebarOpen && <span className="menu-text">Админ</span>}
//             </Link>
//           )}
//         </div>

//         <div className="sidebar-footer">
//           <div className="user-info">
//             <div className="user-avatar">
//               {user?.fullName?.charAt(0) || 'U'}
//             </div>
//             {sidebarOpen && (
//               <div className="user-details">
//                 <p className="user-name">{user?.fullName}</p>
//                 <p className="user-email">{user?.email}</p>
//                 <p className="user-role">
//                   {isAdmin ? 'Администратор' : 'Пользователь'}
//                 </p>
//               </div>
//             )}
//           </div>
//           <button className="logout-btn" onClick={handleLogout}>
//             {sidebarOpen ? 'Шығу' : '🚪'}
//           </button>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="main-content">
//         <Outlet />
//       </div>
//     </div>
//   );
// };

// export default Layout;

import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/layout.css';

const Layout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  console.log('Layout - User roles:', user?.roles);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  // Проверяем, является ли пользователь админом
  const isAdmin = user?.roles?.includes('ADMIN');

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo-container">
            <span className="logo-icon">💰</span>
            {sidebarOpen && <h2>Expense Tracker</h2>}
          </div>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        <div className="sidebar-menu">
          <Link 
            to="/" 
            className={`menu-item ${isActive('/') ? 'active' : ''}`}
          >
            <span className="menu-icon">🏠</span>
            {sidebarOpen && <span className="menu-text">Басты бет</span>}
          </Link>

          <Link 
            to="/finance" 
            className={`menu-item ${isActive('/finance') ? 'active' : ''}`}
          >
            <span className="menu-icon">💰</span>
            {sidebarOpen && <span className="menu-text">Қаржы</span>}
          </Link>

          <Link 
            to="/profile" 
            className={`menu-item ${isActive('/profile') ? 'active' : ''}`}
          >
            <span className="menu-icon">👤</span>
            {sidebarOpen && <span className="menu-text">Профиль</span>}
          </Link>

          {/* Показываем админскую ссылку только если пользователь админ */}
          {isAdmin && (
            <Link 
              to="/admin" 
              className={`menu-item ${isActive('/admin') ? 'active' : ''}`}
            >
              <span className="menu-icon">⚙️</span>
              {sidebarOpen && <span className="menu-text">Админ</span>}
            </Link>
          )}
        </div>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {user?.fullName?.charAt(0) || 'U'}
            </div>
            {sidebarOpen && (
              <div className="user-details">
                <p className="user-namee">{user?.fullName}</p>
                <p className="user-email">{user?.email}</p>
                <p className="user-role">
                  {isAdmin ? 'Администратор' : 'Пользователь'}
                </p>
              </div>
            )}
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            {sidebarOpen ? 'Шығу' : '🚪'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="content-wrapper">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;