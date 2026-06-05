import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute() {
  const { token, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg text-text">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
        <span className="font-headings font-bold text-sm tracking-wider text-text-muted animate-pulse">
          ✦ Loading Session...
        </span>
      </div>
    );
  }

  return token ? <Outlet /> : <Navigate to="/login" replace />;
}
