'use client'
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../lib/api';
import { User } from '../types';

interface AuthContextProps {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, userData: User) => void;
  logout: () => void;
  refreshUserProfile: () => Promise<void>;
  updateCredits: (amount: number) => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initial Check on Mount
  useEffect(() => {
    const checkSession = async () => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('nexus_token') : null;
      if (token) {
        setIsAuthenticated(true);
        await refreshUserProfile();
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
      setIsLoading(false);
    };

    checkSession();
  }, []);

  const login = (token: string, userData: User) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('nexus_token', token);
    }
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('nexus_token');
    }
    setUser(null);
    setIsAuthenticated(false);
  };

  const refreshUserProfile = async () => {
    try {
      // The token is automatically attached by the Axios Interceptor
      const res = await api.get('/auth/me');
      setUser(res.data);
    } catch (err) {
      console.error('Failed to fetch user profile, logging out.', err);
      logout(); // Invalid token handling
    }
  };

  const updateCredits = (amount: number) => {
    if (user) {
      // Optimistic UI update
      setUser({ ...user, trialCredits: Math.max(0, user.trialCredits - amount) });
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout, refreshUserProfile, updateCredits }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
