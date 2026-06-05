import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, signupUser, getUserProfileAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Synchronize authentication token on load
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedToken = localStorage.getItem('quiz_token');
        const storedUser = localStorage.getItem('quiz_user');

        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
          
          // Verify with server profile
          try {
            const profileRes = await getUserProfileAPI();
            if (profileRes.success && profileRes.user) {
              const fullUser = {
                ...JSON.parse(storedUser),
                ...profileRes.user
              };
              setUser(fullUser);
              localStorage.setItem('quiz_user', JSON.stringify(fullUser));
            }
          } catch (profileErr) {
            console.warn("Failed to fetch fresh profile from server:", profileErr.message);
          }
        }
      } catch (err) {
        console.error("Auth initialization failed:", err);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Standard Login Action
  const login = async (email, password) => {
    try {
      const res = await loginUser(email, password);
      if (res.success && res.token) {
        localStorage.setItem('quiz_token', res.token);
        localStorage.setItem('quiz_user', JSON.stringify(res.user));
        
        // Populate standard localStorage Profile helper used by components
        const defaultProfile = {
          name: res.user.name,
          joinedDate: 'June 2026',
          avatarInitials: res.user.name.slice(0, 2).toUpperCase(),
          unlockedBadges: [],
          lockedBadges: ['Speedster ⚡', 'Perfect Score 🏆', 'AI Explorer 🤖', 'Marathoner 🏃']
        };
        localStorage.setItem('quiz_user_profile_v1', JSON.stringify(defaultProfile));
        
        setToken(res.token);
        setUser(res.user);
        
        window.dispatchEvent(new Event('profile-updated'));
        toast.success(res.message || "Successfully logged in!");
        return { success: true };
      }
      return { success: false, message: res.message || "Invalid credentials" };
    } catch (error) {
      toast.error(error.message || "Failed to log in.");
      throw error;
    }
  };

  // Standard Signup Action
  const signup = async (name, email, password) => {
    try {
      const res = await signupUser(name, email, password);
      if (res.success) {
        toast.success("Account created successfully!");
        
        // Log in immediately by hitting the login route or using the response
        // Auth controller returns user object on success
        return login(email, password);
      }
      return { success: false, message: res.message || "Registration failed" };
    } catch (error) {
      toast.error(error.message || "Registration failed.");
      throw error;
    }
  };

  // Standard Logout Action
  const logout = () => {
    localStorage.removeItem('quiz_token');
    localStorage.removeItem('quiz_user');
    localStorage.removeItem('quiz_user_profile_v1');
    localStorage.removeItem('quiz_attempts_v1');
    localStorage.removeItem('quiz_user_stats_v1');
    localStorage.removeItem('quiz_custom_quizzes_v1');
    
    setToken(null);
    setUser(null);
    
    window.dispatchEvent(new Event('profile-updated'));
    toast.success("Successfully logged out!");
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
