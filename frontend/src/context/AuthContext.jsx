import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext();

const AUTH_STORAGE_KEY = 'videojuegos-auth';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      setToken(parsed.token);
      setUsuario(parsed.usuario);
    }
  }, []);

  useEffect(() => {
    if (token && usuario) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ token, usuario }));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [token, usuario]);

  const login = (tokenValue, userData) => {
    setToken(tokenValue);
    setUsuario(userData);
  };

  const logout = () => {
    setToken(null);
    setUsuario(null);
  };

  const value = useMemo(
    () => ({ token, usuario, login, logout, estaAutenticado: Boolean(token) }),
    [token, usuario]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
