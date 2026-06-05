import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';

// Layout wrappers
import MainLayout from './layouts/MainLayout';
import QuizLayout from './layouts/QuizLayout';

// Page modules
import Home from './pages/Home';
import QuizList from './pages/QuizList';
import QuizTake from './pages/QuizTake';
import QuizResult from './pages/QuizResult';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import Analytics from './pages/Analytics';
import Login from './pages/Login';
import Signup from './pages/Signup';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* react-hot-toast notifications container */}
        <Toaster 
          position="top-right" 
          toastOptions={{
            duration: 3500,
            style: {
              background: '#1E293B',
              color: '#F1F5F9',
              border: '1px solid #334155'
            }
          }} 
        />

        <Routes>
          {/* A. PUBLIC AUTHENTICATION ROUTES */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* B. PROTECTED INTERACTIVE PLATFORM ROUTES */}
          <Route element={<ProtectedRoute />}>
            {/* Exploration layouts */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/quizzes" element={<QuizList />} />
              <Route path="/result/:id" element={<QuizResult />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/analytics" element={<Analytics />} />
            </Route>

            {/* Distraction-free quiz layout */}
            <Route element={<QuizLayout />}>
              <Route path="/quiz/:id" element={<QuizTake />} />
            </Route>
          </Route>

          {/* C. WILDCARD FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

