// src/context/ThemeContext.js
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ThemeContext = createContext();

export const lightTheme = {
  dark: false,
  background: '#F0F4FF',
  card: '#FFFFFF',
  text: '#1A1A2E',
  subText: '#6B7280',
  primary: '#4F46E5',
  accent: '#818CF8',
  border: '#E5E7EB',
  inputBg: '#F9FAFB',
  statusBar: 'dark-content',
  cardShadow: '#4F46E520',
};

export const darkTheme = {
  dark: true,
  background: '#0F0F1A',
  card: '#1E1E2E',
  text: '#E2E8F0',
  subText: '#94A3B8',
  primary: '#818CF8',
  accent: '#6366F1',
  border: '#2D2D3F',
  inputBg: '#2A2A3E',
  statusBar: 'light-content',
  cardShadow: '#00000050',
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? darkTheme : lightTheme;

  // Load saved theme from AsyncStorage on mount
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const saved = await AsyncStorage.getItem('appTheme');
        if (saved !== null) {
          setIsDark(saved === 'dark');
        }
      } catch (e) {
        console.log('Theme load error:', e);
      }
    };
    loadTheme();
  }, []);

  // Toggle theme and save to AsyncStorage
  const toggleTheme = async () => {
    try {
      const newVal = !isDark;
      setIsDark(newVal);
      await AsyncStorage.setItem('appTheme', newVal ? 'dark' : 'light');
    } catch (e) {
      console.log('Theme save error:', e);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
