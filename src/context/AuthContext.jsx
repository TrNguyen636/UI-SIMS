import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Lưu thông tin { username, role, name }

  const login = (username, password) => {
    // --- AUTH CỨNG (MOCK AUTH) ---
    // Check Admin
    if (username === 'admin' && password === 'admin123') {
      setUser({ username: 'admin', role: 'ADMIN', name: 'System Administrator' });
      return { success: true, redirect: '/admin' };
    }
    // Check Student
    if (username === 'SV001' && password === '123456') {
      setUser({ username: 'SV001', role: 'STUDENT', name: 'Nguyễn Văn Sinh Viên' });
      return { success: true, redirect: '/student' };
    }
    // Check Lecturer
    if (username === 'GV001' && password === '123456') {
      setUser({ username: 'GV001', role: 'LECTURER', name: 'Trần Văn Giảng Viên' });
      return { success: true, redirect: '/lecturer' };
    }
    
    return { success: false, message: 'Invalid username or password!' };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);