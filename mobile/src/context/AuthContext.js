import React, { createContext, useContext, useState, useEffect } from 'react';
import { signIn as apiSignIn, signOut as apiSignOut, getStoredUser, getStoredToken } from '../api/auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session on app start
    const restore = async () => {
      try {
        const [storedUser, storedToken] = await Promise.all([
          getStoredUser(),
          getStoredToken(),
        ]);
        if (storedUser && storedToken) {
          setUser(storedUser);
          setToken(storedToken);
        }
      } catch (e) {
        console.error('Session restore failed:', e);
      } finally {
        setLoading(false);
      }
    };
    restore();
  }, []);

  const signIn = async (email, password) => {
    const data = await apiSignIn(email, password);
    setUser(data.user);
    return data;
  };

  const signOut = async () => {
    await apiSignOut();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};