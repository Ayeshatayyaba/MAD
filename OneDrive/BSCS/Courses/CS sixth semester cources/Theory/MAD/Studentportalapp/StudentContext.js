// src/context/StudentContext.js
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const StudentContext = createContext();

const defaultStudent = {
  name: 'Ali Hassan',
  email: 'ali.hassan@university.edu',
  sapId: 'SAP-2021-0042',
  semester: '6th Semester',
  gpa: '3.75',
  cgpa: '3.68',
  profilePic: 'https://i.pravatar.cc/150?img=12',
  courses: [
    { id: '1', name: 'Mobile App Development', timings: 'Mon/Wed 10:00–11:30 AM', icon: 'phone-portrait-outline', color: '#6366F1' },
    { id: '2', name: 'Database Systems',        timings: 'Tue/Thu 08:00–09:30 AM', icon: 'server-outline',         color: '#0EA5E9' },
    { id: '3', name: 'Software Engineering',    timings: 'Mon/Wed 12:00–01:30 PM', icon: 'code-slash-outline',     color: '#10B981' },
    { id: '4', name: 'Computer Networks',       timings: 'Tue/Thu 02:00–03:30 PM', icon: 'wifi-outline',           color: '#F59E0B' },
    { id: '5', name: 'Artificial Intelligence', timings: 'Fri 09:00–12:00 PM',     icon: 'hardware-chip-outline',  color: '#EF4444' },
    { id: '6', name: 'Operating Systems',       timings: 'Mon/Wed/Fri 11:00 AM',   icon: 'layers-outline',         color: '#8B5CF6' },
    { id: '7', name: 'Technical Writing',       timings: 'Thu 03:00–05:00 PM',     icon: 'document-text-outline',  color: '#EC4899' },
  ],
};

export const StudentProvider = ({ children }) => {
  const [student, setStudent] = useState(defaultStudent);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Load student data from AsyncStorage on mount
  useEffect(() => {
    const loadStudent = async () => {
      try {
        const data = await AsyncStorage.getItem('studentData');
        const session = await AsyncStorage.getItem('isLoggedIn');
        if (data) setStudent(JSON.parse(data));
        if (session === 'true') setIsLoggedIn(true);
      } catch (e) {
        console.log('Load student error:', e);
      }
    };
    loadStudent();
  }, []);

  // Update student data and persist
  const updateStudent = async (updatedData) => {
    return new Promise(async (resolve, reject) => {
      try {
        const newData = { ...student, ...updatedData };
        setStudent(newData);
        await AsyncStorage.setItem('studentData', JSON.stringify(newData));
        resolve(newData);
      } catch (e) {
        reject(e);
      }
    });
  };

  // Login: load student from AsyncStorage
  const login = async (email, password) => {
    try {
      const saved = await AsyncStorage.getItem('registeredUser');
      if (saved) {
        const user = JSON.parse(saved);
        if (user.email === email && user.password === password) {
          const storedStudent = await AsyncStorage.getItem('studentData');
          if (storedStudent) setStudent(JSON.parse(storedStudent));
          await AsyncStorage.setItem('isLoggedIn', 'true');
          setIsLoggedIn(true);
          return { success: true };
        }
        return { success: false, message: 'Invalid email or password' };
      }
      return { success: false, message: 'No account found. Please signup first.' };
    } catch (e) {
      return { success: false, message: 'Login error: ' + e.message };
    }
  };

  // Signup: store new user and default student data
  const signup = async (name, email, password) => {
    try {
      const newUser = { email, password };
      const newStudent = { ...defaultStudent, name, email };
      await AsyncStorage.setItem('registeredUser', JSON.stringify(newUser));
      await AsyncStorage.setItem('studentData', JSON.stringify(newStudent));
      await AsyncStorage.setItem('isLoggedIn', 'true');
      setStudent(newStudent);
      setIsLoggedIn(true);
      return { success: true };
    } catch (e) {
      return { success: false, message: 'Signup error: ' + e.message };
    }
  };

  // Logout
  const logout = async () => {
    await AsyncStorage.setItem('isLoggedIn', 'false');
    setIsLoggedIn(false);
  };

  // Reset all data
  const resetData = async () => {
    await AsyncStorage.multiRemove(['studentData', 'registeredUser', 'isLoggedIn', 'appTheme']);
    setStudent(defaultStudent);
    setIsLoggedIn(false);
  };

  return (
    <StudentContext.Provider value={{ student, updateStudent, login, signup, logout, resetData, isLoggedIn }}>
      {children}
    </StudentContext.Provider>
  );
};
