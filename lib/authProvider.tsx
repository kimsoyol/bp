'use client'
import React, { createContext, useContext, useState, useEffect } from "react";

// 1. Create a context
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load authentication state from localStorage on mount
  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem('isLoggedIn');
      if (savedAuth === 'true') {
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.error('Error loading auth state:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signIn = () => {
    setIsLoggedIn(true);
    try {
      localStorage.setItem('isLoggedIn', 'true');
    } catch (error) {
      console.error('Error saving auth state:', error);
    }
  };

  const signUp = () => {
    setIsLoggedIn(true);
    try {
      localStorage.setItem('isLoggedIn', 'true');
    } catch (error) {
      console.error('Error saving auth state:', error);
    }
  };

  const signOut = () => {
    setIsLoggedIn(false);
    try {
      localStorage.removeItem('isLoggedIn');
    } catch (error) {
      console.error('Error clearing auth state:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, signIn, signUp, signOut, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

// 2. Custom hook for easy access
export function useAuth() {
  return useContext(AuthContext);
}