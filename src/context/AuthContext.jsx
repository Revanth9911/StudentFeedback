import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const STORAGE_USERS_KEY = 'fbsys_registered_users';
const STORAGE_SESSION_KEY = 'fbsys_user';

const getRegisteredUsers = () => {
  try {
    const saved = localStorage.getItem(STORAGE_USERS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveRegisteredUsers = (users) => {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = (email, password) => {
    const users = getRegisteredUsers();
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (user) {
      const safeUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
        enrolledCourses: user.enrolledCourses || [],
        rollNumber: user.rollNumber || '',
      };
      setCurrentUser(safeUser);
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(safeUser));
      return { success: true, role: user.role };
    }
    const noUsers = users.length === 0;
    return { success: false, error: noUsers ? 'No accounts found. Please sign up first.' : 'Invalid email or password.' };
  };

  const register = (name, email, password, role, rollNumber = '') => {
    const users = getRegisteredUsers();
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
      rollNumber: rollNumber.trim(),
      enrolledCourses: [],
      createdAt: new Date().toISOString(),
    };
    const updated = [...users, newUser];
    saveRegisteredUsers(updated);
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
