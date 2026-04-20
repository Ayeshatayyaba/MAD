import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveData, loadData } from '../utils/storage';
import { defaultStudent } from '../constants/dummyData';
import { lightTheme, darkTheme } from '../constants/theme';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [student, setStudent] = useState(defaultStudent);
  const [isDark, setIsDark] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const theme = isDark ? darkTheme : lightTheme;

  // Load saved data on app start
  useEffect(() => {
    const bootstrap = async () => {
      try {
        const savedTheme = await loadData('theme');
        if (savedTheme !== null) setIsDark(savedTheme);

        const savedStudent = await loadData('student');
        if (savedStudent) setStudent(savedStudent);

        const session = await loadData('session');
        if (session) setIsLoggedIn(true);
      } catch (e) {
        console.error('Bootstrap error:', e);
      } finally {
        setIsLoading(false);
      }
    };
    bootstrap();
  }, []);

  // Toggle dark/light theme and save it
  const toggleTheme = async () => {
    const newVal = !isDark;
    setIsDark(newVal);
    await saveData('theme', newVal);
  };

  // Update student profile and save
  const updateStudent = async (updatedData) => {
    const merged = { ...student, ...updatedData };
    setStudent(merged);
    await saveData('student', merged);
  };

  // Login: save session
  const login = async (studentData) => {
    setStudent(studentData);
    setIsLoggedIn(true);
    await saveData('session', true);
    await saveData('student', studentData);
  };

  // Logout: clear session
  const logout = async () => {
    setIsLoggedIn(false);
    await saveData('session', false);
  };

  // Reset all data
  const resetData = async () => {
    setStudent(defaultStudent);
    setIsDark(false);
    setIsLoggedIn(false);
    const { clearAll } = await import('../utils/storage');
    await clearAll();
  };

  return (
    <AppContext.Provider
      value={{
        student,
        theme,
        isDark,
        isLoggedIn,
        isLoading,
        toggleTheme,
        updateStudent,
        login,
        logout,
        resetData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Custom hook for easy access
export const useApp = () => useContext(AppContext);