import React from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, StatusBar, Switch,
  ScrollView, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/GlassCard';

const SettingsScreen = ({ navigation }) => {
  const { theme, isDark, toggleTheme, logout, resetData, student } = useApp();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },
    ]);
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Data',
      'This will clear all saved data and reset the app. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: resetData },
      ]
    );
  };

  const SettingRow = ({ icon, label, right, onPress, color }) => (
    <TouchableOpacity
      style={[styles.row, { borderBottomColor: theme.border }]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={[styles.rowIcon, { backgroundColor: (color || theme.primary) + '22' }]}>
        <Ionicons name={icon} size={20} color={color || theme.primary} />
      </View>
      <Text style={[styles.rowLabel, { color: theme.text }]}>{label}</Text>
      <View style={styles.rowRight}>{right}</View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} />

      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#1A1830', '#2D2B55'] : ['#6C63FF', '#A78BFA']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSub}>Manage your preferences</Text>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Summary */}
        <GlassCard style={styles.profileCard}>
          <View style={styles.profileRow}>
            <View style={[styles.profileAvatar, { backgroundColor: theme.primary }]}>
              <Text style={styles.profileAvatarText}>
                {student.name?.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: theme.text }]}>{student.name}</Text>
              <Text style={[styles.profileEmail, { color: theme.subtext }]}>{student.email}</Text>
              <Text style={[styles.profileSap, { color: theme.subtext }]}>{student.sapId}</Text>
            </View>
          </View>
        </GlassCard>

        {/* Appearance */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>APPEARANCE</Text>
        <GlassCard style={styles.section}>
          <SettingRow
            icon={isDark ? 'moon' : 'sunny'}
            label="Dark Mode"
            color={isDark ? '#A78BFA' : '#F59E0B'}
            right={
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#D1D5DB', true: '#6C63FF' }}
                thumbColor={isDark ? '#A78BFA' : '#fff'}
              />
            }
          />
        </GlassCard>

        {/* Account */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>ACCOUNT</Text>
        <GlassCard style={styles.section}>
          <SettingRow
            icon="person-outline"
            label="Edit Profile"
            color="#10B981"
            onPress={() => navigation.navigate('Home', { screen: 'EditProfile' })}
            right={<Ionicons name="chevron-forward" size={18} color={theme.subtext} />}
          />
          <SettingRow
            icon="book-outline"
            label="My Courses"
            color="#38BDF8"
            onPress={() => navigation.navigate('Home', { screen: 'Courses' })}
            right={<Ionicons name="chevron-forward" size={18} color={theme.subtext} />}
          />
        </GlassCard>

        {/* Danger Zone */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>DANGER ZONE</Text>
        <GlassCard style={styles.section}>
          <SettingRow
            icon="refresh-outline"
            label="Reset All Data"
            color="#F59E0B"
            onPress={handleReset}
            right={<Ionicons name="chevron-forward" size={18} color={theme.subtext} />}
          />
          <SettingRow
            icon="log-out-outline"
            label="Logout"
            color="#EF4444"
            onPress={handleLogout}
            right={<Ionicons name="chevron-forward" size={18} color={theme.subtext} />}
          />
        </GlassCard>

        {/* App Info */}
        <Text style={[styles.appInfo, { color: theme.subtext }]}>
          AuraStudy v1.0.0 — Built with React Native & Expo
        </Text>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 54, paddingBottom: 28, paddingHorizontal: 24, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  headerTitle: { color: '#fff', fontSize: 26, fontWeight: '800' },
  headerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 14, marginTop: 4 },
  scroll: { padding: 16 },
  profileCard: { marginBottom: 8 },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  profileAvatar: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center' },
  profileAvatarText: { color: '#fff', fontSize: 22, fontWeight: '800' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 17, fontWeight: '700' },
  profileEmail: { fontSize: 13, marginTop: 2 },
  profileSap: { fontSize: 12, marginTop: 1 },
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1.2, marginTop: 16, marginBottom: 6, marginLeft: 4 },
  section: { padding: 0, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1 },
  rowIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  rowLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
  rowRight: { marginLeft: 8 },
  appInfo: { textAlign: 'center', fontSize: 12, marginTop: 24 },
});

export default SettingsScreen;