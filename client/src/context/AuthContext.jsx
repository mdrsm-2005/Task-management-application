import { createContext, useContext, useEffect, useState } from 'react';
import authService from '../services/authService.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('task_app_user');
    const storedToken = localStorage.getItem('task_app_token');

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      authService.setToken(storedToken);
    }
    setLoading(false);
  }, []);

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem('task_app_user', JSON.stringify(userData));
    localStorage.setItem('task_app_token', token);
    authService.setToken(token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('task_app_user');
    localStorage.removeItem('task_app_token');
    authService.setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;
