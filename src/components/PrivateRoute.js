import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const PrivateRoute = () => {
  const { user, loading } = useAuth();

  console.log('PrivateRoute - User:', user);
  console.log('PrivateRoute - Loading:', loading);
  console.log('PrivateRoute - Token:', localStorage.getItem('token'));

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Аутентификация тексерілуде...</p>
      </div>
    );
  }

  if (!user) {
    console.log('No user, redirecting to login');
    return <Navigate to="/login" />;
  }

  console.log('User authenticated, rendering outlet');
  return <Outlet />;
};

export default PrivateRoute;