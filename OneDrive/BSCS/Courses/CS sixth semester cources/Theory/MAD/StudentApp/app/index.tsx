import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import ContactScreen from '../Screens/ContactScreen';
import HomeScreen from '../Screens/HomeScreen';
import ProfileScreen from '../Screens/ProfileScreen';
import SettingsScreen from '../Screens/SettingsScreen';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [isDark, setIsDark] = useState(false);
  const navigate = useCallback((s: string) => setScreen(s), []);

  const renderScreen = () => {
    switch (screen) {
      case 'profile':  return <ProfileScreen navigate={navigate} isDark={isDark} />;
     case 'settings': return <SettingsScreen navigate={navigate} isDark={isDark} setIsDark={(val: boolean) => setIsDark(val)} />;
      case 'contact':  return <ContactScreen navigate={navigate} isDark={isDark} />;
      default:         return <HomeScreen navigate={navigate} isDark={isDark} />;
    }
  };

  return <View style={{ flex: 1 }}>{renderScreen()}</View>;
}