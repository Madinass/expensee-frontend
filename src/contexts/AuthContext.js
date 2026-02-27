// import React, { createContext, useState, useContext, useEffect } from 'react';
// import { authAPI } from '../api/auth';
// import api from '../api/axiosConfig';

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [token, setToken] = useState(localStorage.getItem('token'));

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     const userData = localStorage.getItem('user');
    
//     if (token && userData) {
//       try {
//         const parsedUser = JSON.parse(userData);
//         setUser(parsedUser);
//         setToken(token);
//       } catch (error) {
//         console.error('User data parsing error:', error);
//         logout();
//       }
//     }
//     setLoading(false);
//   }, []);

//   const login = async (email, password) => {
//     try {
//       const response = await authAPI.login(email, password);
//       const { token, ...userData } = response.data;
      
//       localStorage.setItem('token', token);
//       localStorage.setItem('user', JSON.stringify(userData));
//       setUser(userData);
//       setToken(token);
      
//       return response;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const register = async (fullName, email, password) => {
//     try {
//       const response = await authAPI.register(fullName, email, password);
//       const { token, ...userData } = response.data;
      
//       localStorage.setItem('token', token);
//       localStorage.setItem('user', JSON.stringify(userData));
//       setUser(userData);
//       setToken(token);
      
//       return response;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setUser(null);
//     setToken(null);
//   };

//   const updateUser = (userData) => {
//     const updatedUser = { ...user, ...userData };
//     localStorage.setItem('user', JSON.stringify(updatedUser));
//     setUser(updatedUser);
//   };

//   const value = {
//     user,
//     token,
//     loading,
//     login,
//     register,
//     logout,
//     updateUser
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// import React, { createContext, useState, useContext, useEffect } from 'react';
// import { authAPI } from '../api/auth';
// import api from '../api/axiosConfig';

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [token, setToken] = useState(localStorage.getItem('token'));

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     const userData = localStorage.getItem('user');
    
//     if (token && userData) {
//       try {
//         const parsedUser = JSON.parse(userData);
//         setUser(parsedUser);
//         setToken(token);
//       } catch (error) {
//         console.error('User data parsing error:', error);
//         logout();
//       }
//     }
//     setLoading(false);
//   }, []);

//   const login = async (email, password) => {
//     try {
//       const response = await authAPI.login(email, password);
//       const { token, ...userData } = response.data;
      
//       // Добавляем поле role для совместимости с фронтендом
//       const enhancedUserData = {
//         ...userData,
//         role: userData.roles && userData.roles.includes('ADMIN') ? 'ADMIN' : 'USER'
//       };
      
//       localStorage.setItem('token', token);
//       localStorage.setItem('user', JSON.stringify(enhancedUserData));
//       setUser(enhancedUserData);
//       setToken(token);
      
//       return response;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const register = async (fullName, email, password) => {
//     try {
//       const response = await authAPI.register(fullName, email, password);
//       const { token, ...userData } = response.data;
      
//       // Добавляем поле role для совместимости с фронтендом
//       const enhancedUserData = {
//         ...userData,
//         role: userData.roles && userData.roles.includes('ADMIN') ? 'ADMIN' : 'USER'
//       };
      
//       localStorage.setItem('token', token);
//       localStorage.setItem('user', JSON.stringify(enhancedUserData));
//       setUser(enhancedUserData);
//       setToken(token);
      
//       return response;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setUser(null);
//     setToken(null);
//   };

//   const updateUser = (userData) => {
//     const updatedUser = { ...user, ...userData };
//     // Обновляем поле role при обновлении пользователя
//     if (userData.roles) {
//       updatedUser.role = userData.roles.includes('ADMIN') ? 'ADMIN' : 'USER';
//     }
//     localStorage.setItem('user', JSON.stringify(updatedUser));
//     setUser(updatedUser);
//   };

//   const value = {
//     user,
//     token,
//     loading,
//     login,
//     register,
//     logout,
//     updateUser
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../api/auth';
import api from '../api/axiosConfig';
import { jwtDecode } from 'jwt-decode'; // Нужно установить: npm install jwt-decode

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Функция для получения ролей из токена
  const getRolesFromToken = (token) => {
    try {
      if (!token) return ['USER'];
      
      const decoded = jwtDecode(token);
      console.log('Decoded token for roles:', decoded);
      
      if (decoded.authorities) {
        // Преобразуем "ROLE_ADMIN,ROLE_USER" в ["ADMIN", "USER"]
        const roles = decoded.authorities
          .split(',')
          .map(role => role.replace('ROLE_', ''))
          .filter(role => role === 'ADMIN' || role === 'USER');
        return roles;
      }
    } catch (error) {
      console.error('Error decoding token for roles:', error);
    }
    return ['USER']; // По умолчанию
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        console.log('User from localStorage on init:', parsedUser);
        
        // Если нет ролей, извлекаем из токена
        if (!parsedUser.roles && token) {
          parsedUser.roles = getRolesFromToken(token);
          parsedUser.role = parsedUser.roles.includes('ADMIN') ? 'ADMIN' : 'USER';
          localStorage.setItem('user', JSON.stringify(parsedUser));
        }
        
        setUser(parsedUser);
        setToken(token);
      } catch (error) {
        console.error('User data parsing error:', error);
        logout();
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authAPI.login(email, password);
      console.log('Login API response:', response.data);
      
      const { token, ...userData } = response.data;
      
      // Проверяем что пришло от API
      console.log('User data from API:', userData);
      console.log('Has roles field?', 'roles' in userData);
      
      // Извлекаем роли из токена (главный источник)
      const roles = getRolesFromToken(token);
      console.log('Roles from token:', roles);
      
      const enhancedUserData = {
        ...userData,
        roles: roles,
        role: roles.includes('ADMIN') ? 'ADMIN' : 'USER'
      };
      
      console.log('Enhanced user data:', enhancedUserData);
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(enhancedUserData));
      setUser(enhancedUserData);
      setToken(token);
      
      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (fullName, email, password) => {
    try {
      const response = await authAPI.register(fullName, email, password);
      console.log('Register API response:', response.data);
      
      const { token, ...userData } = response.data;
      
      const roles = getRolesFromToken(token);
      const enhancedUserData = {
        ...userData,
        roles: roles,
        role: roles.includes('ADMIN') ? 'ADMIN' : 'USER'
      };
      
      console.log('Enhanced user data after register:', enhancedUserData);
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(enhancedUserData));
      setUser(enhancedUserData);
      setToken(token);
      
      return response;
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
  };

  const updateUser = (userData) => {
    const updatedUser = { ...user, ...userData };
    if (userData.roles) {
      updatedUser.role = userData.roles.includes('ADMIN') ? 'ADMIN' : 'USER';
    }
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};