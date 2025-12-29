// src/components/ProtectedRoute.jsx (or PrivateRoutes.jsx)
import { Navigate, Outlet } from 'react-router-dom';
import { UserAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
  const { user, loading } = UserAuth();
  console.log('ProtectedRoute user:', user, 'loading:', loading);

  // While auth is initializing, don't render or redirect
  if (loading) return null;

  // If the user is NOT authenticated, redirect them to the login page
  if (user === null) {
    return <Navigate replace to="/login" />;
  }

  // If the user is authenticated, render the child routes via Outlet
  return <Outlet />;
};

export default ProtectedRoute;