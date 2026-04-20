// ============================================================
//  App.js – NativeVerse
//  State-based navigation (no extra libraries needed)
//  Dark mode state shared across all screens
// ============================================================

import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import ContactScreen from './screens/ContactScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';

export default function App() {
  // Screen navigation state
  const [screen, setScreen] = useState('home');   // 'home' | 'profile' | 'settings' | 'contact'

  // Dark mode state
  const [isDark, setIsDark] = useState(false);

  // Simple navigation function (no useCallback)
  const navigate = (s) => {
    setScreen(s);
  };

  // Decide which screen to show
  const renderScreen = () => {
    switch (screen) {
      case 'profile':
        return <ProfileScreen navigate={navigate} isDark={isDark} />;

      case 'settings':
        return (
          <SettingsScreen
            navigate={navigate}
            isDark={isDark}
            setIsDark={setIsDark}
          />
        );

      case 'contact':
        return <ContactScreen navigate={navigate} isDark={isDark} />;

      default:
        return <HomeScreen navigate={navigate} isDark={isDark} />;
    }
  };

  return (
    <View style={styles.root}>
      {renderScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});