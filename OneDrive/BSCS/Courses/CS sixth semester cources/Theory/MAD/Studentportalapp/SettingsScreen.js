// src/screens/SettingsScreen.js
import React, { useContext, useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, Switch, TouchableOpacity,
  StatusBar, Alert, ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StudentContext } from '../context/StudentContext';
import { ThemeContext } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';

const SettingRow = ({ icon, label, subtitle, right, color, theme }) => (
  <View style={[styles.row, { backgroundColor: theme.card }]}>
    <View style={[styles.iconBox, { backgroundColor: (color || theme.primary) + '20' }]}>
      <Ionicons name={icon} size={20} color={color || theme.primary} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={[styles.rowLabel, { color: theme.text }]}>{label}</Text>
      {subtitle ? <Text style={[styles.rowSub, { color: theme.subText }]}>{subtitle}</Text> : null}
    </View>
    {right}
  </View>
);

const SettingsScreen = () => {
  const { logout, resetData } = useContext(StudentContext);
  const { theme, isDark, toggleTheme } = useContext(ThemeContext);
  const gStyles = globalStyles(theme);

  const [storageSize, setStorageSize] = useState('Calculating...');

  // useEffect: load theme info from AsyncStorage on mount
  useEffect(() => {
    const loadInfo = async () => {
      try {
        const keys = await AsyncStorage.getAllKeys();
        const values = await AsyncStorage.multiGet(keys);
        const totalChars = values.reduce((acc, [, val]) => acc + (val ? val.length : 0), 0);
        setStorageSize(`${(totalChars / 1024).toFixed(2)} KB used`);
      } catch (e) {
        setStorageSize('Unknown');
      }
    };
    loadInfo();
  }, []);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },  // callback
    ]);
  };

  const handleReset = () => {
    Alert.alert(
      'Reset All Data',
      'This will permanently delete all saved data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetData();
            Alert.alert('Done', 'All data has been cleared.');
          },
        },
      ]
    );
  };

  return (
    <View style={[gStyles.container, { flex: 1 }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      <View style={[styles.header, { backgroundColor: theme.background }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Settings</Text>
        <Text style={[styles.headerSub, { color: theme.subText }]}>Customize your experience</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>

        {/* Appearance Section */}
        <Text style={[styles.sectionLabel, { color: theme.subText }]}>APPEARANCE</Text>

        <SettingRow
          icon={isDark ? 'moon' : 'sunny'}
          label="Dark Mode"
          subtitle={isDark ? 'Currently dark theme' : 'Currently light theme'}
          color={isDark ? '#818CF8' : '#F59E0B'}
          theme={theme}
          right={
            <Switch
              value={isDark}
              onValueChange={toggleTheme}    // callback
              trackColor={{ false: '#E5E7EB', true: '#818CF8' }}
              thumbColor="#FFFFFF"
            />
          }
        />

        {/* Storage Section */}
        <Text style={[styles.sectionLabel, { color: theme.subText }]}>STORAGE</Text>

        <SettingRow
          icon="server-outline"
          label="Local Storage"
          subtitle={storageSize}
          color="#10B981"
          theme={theme}
          right={<Ionicons name="chevron-forward" size={16} color={theme.subText} />}
        />

        {/* Account Section */}
        <Text style={[styles.sectionLabel, { color: theme.subText }]}>ACCOUNT</Text>

        <TouchableOpacity onPress={handleLogout}>
          <SettingRow
            icon="log-out-outline"
            label="Logout"
            subtitle="Sign out of your account"
            color="#F59E0B"
            theme={theme}
            right={<Ionicons name="chevron-forward" size={16} color={theme.subText} />}
          />
        </TouchableOpacity>

        {/* Danger Zone */}
        <Text style={[styles.sectionLabel, { color: theme.subText }]}>DANGER ZONE</Text>

        <TouchableOpacity onPress={handleReset}>
          <SettingRow
            icon="trash-outline"
            label="Reset All Data"
            subtitle="Clears all saved student data from AsyncStorage"
            color="#EF4444"
            theme={theme}
            right={<Ionicons name="chevron-forward" size={16} color={theme.subText} />}
          />
        </TouchableOpacity>

        {/* App Info */}
        <View style={[styles.infoCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name="information-circle-outline" size={20} color={theme.subText} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowLabel, { color: theme.text }]}>Student Portal App</Text>
            <Text style={[styles.rowSub, { color: theme.subText }]}>Version 1.0.0 · Midterm Project</Text>
          </View>
        </View>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 26, fontWeight: '800' },
  headerSub: { fontSize: 13, marginTop: 4 },
  sectionLabel: {
    fontSize: 11, fontWeight: '700', letterSpacing: 1.2,
    marginTop: 8, marginBottom: 4, marginLeft: 4,
  },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    borderRadius: 16, padding: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  iconBox: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { fontSize: 15, fontWeight: '600' },
  rowSub: { fontSize: 12, marginTop: 2 },
  infoCard: {
    flexDirection: 'row', gap: 14, borderRadius: 16, padding: 16,
    borderWidth: 1, marginTop: 8,
  },
});

export default SettingsScreen;
