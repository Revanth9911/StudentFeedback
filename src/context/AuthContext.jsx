import { createContext, useContext, useState, useEffect } from 'react';
import { USERS } from '../data/initialData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('fbsys_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password) => {
    const user = USERS.find(u => u.email === email && u.password === password);
    if (user) {
      const safeUser = { id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar, enrolledCourses: user.enrolledCourses || [] };
      setCurrentUser(safeUser);
      localStorage.setItem('fbsys_user', JSON.stringify(safeUser));
      return { success: true, role: user.role };
    }
    return { success: false, error: 'Invalid email or password.' };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('fbsys_user');
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
