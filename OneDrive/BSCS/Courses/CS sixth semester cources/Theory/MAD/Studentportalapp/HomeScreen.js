// src/screens/HomeScreen.js
import React, { useContext, useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  StatusBar, Image, Switch,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { StudentContext } from '../context/StudentContext';
import { ThemeContext } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';

const StatCard = ({ label, value, icon, color, theme }) => (
  <View style={[styles.statCard, { backgroundColor: theme.card }]}>
    <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
      <Ionicons name={icon} size={20} color={color} />
    </View>
    <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
    <Text style={[styles.statLabel, { color: theme.subText }]}>{label}</Text>
  </View>
);

const HomeScreen = ({ navigation }) => {
  const { student } = useContext(StudentContext);
  const { theme, isDark, toggleTheme } = useContext(ThemeContext);
  const gStyles = globalStyles(theme);

  const [greeting, setGreeting] = useState('');

  // useEffect: set greeting based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning ☀️');
    else if (hour < 17) setGreeting('Good Afternoon 🌤️');
    else setGreeting('Good Evening 🌙');
  }, []);

  return (
    <View style={[gStyles.container, { flex: 1 }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.primary }]}>
          <View style={styles.headerTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.greeting}>{greeting}</Text>
              <Text style={styles.studentName}>{student.name}</Text>
              <Text style={styles.sapId}>{student.sapId}</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
              <Image
                source={{ uri: student.profilePic }}
                style={styles.avatar}
              />
              <View style={styles.editBadge}>
                <Ionicons name="pencil" size={10} color="#FFF" />
              </View>
            </TouchableOpacity>
          </View>

          {/* Theme Switch in header */}
          <View style={styles.themeRow}>
            <Ionicons name={isDark ? 'moon-outline' : 'sunny-outline'} size={16} color="#E2E8F0" />
            <Text style={styles.themeLabel}>{isDark ? 'Dark Mode' : 'Light Mode'}</Text>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}   // callback passed to Switch
              trackColor={{ false: '#94A3B8', true: '#818CF8' }}
              thumbColor="#FFFFFF"
              style={{ transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }] }}
            />
          </View>
        </View>

        {/* Stat Cards */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Academic Overview</Text>
        <View style={styles.statsRow}>
          <StatCard label="Semester"  value={student.semester}   icon="calendar-outline"    color="#4F46E5" theme={theme} />
          <StatCard label="GPA"       value={student.gpa}        icon="ribbon-outline"       color="#10B981" theme={theme} />
          <StatCard label="CGPA"      value={student.cgpa}       icon="trending-up-outline"  color="#F59E0B" theme={theme} />
        </View>

        {/* Quick Actions */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {/* TouchableOpacity with callback onPress */}
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.card }]}
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Ionicons name="person-outline" size={26} color={theme.primary} />
            <Text style={[styles.actionLabel, { color: theme.text }]}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.card }]}
            onPress={() => navigation.navigate('EnrolledCourses')}
          >
            <Ionicons name="book-outline" size={26} color="#10B981" />
            <Text style={[styles.actionLabel, { color: theme.text }]}>My Courses</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.card }]}
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons name="settings-outline" size={26} color="#F59E0B" />
            <Text style={[styles.actionLabel, { color: theme.text }]}>Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.card }]}
            onPress={() => navigation.navigate('EnrolledCourses')}
          >
            <Ionicons name="stats-chart-outline" size={26} color="#EF4444" />
            <Text style={[styles.actionLabel, { color: theme.text }]}>Progress</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Courses Preview */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Courses</Text>
        {student.courses.slice(0, 3).map(course => (
          <TouchableOpacity
            key={course.id}
            style={[styles.courseRow, { backgroundColor: theme.card }]}
            onPress={() => navigation.navigate('EnrolledCourses')}
          >
            <View style={[styles.courseIcon, { backgroundColor: course.color + '20' }]}>
              <Ionicons name={course.icon} size={20} color={course.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.courseName, { color: theme.text }]}>{course.name}</Text>
              <Text style={[styles.courseTiming, { color: theme.subText }]}>{course.timings}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={theme.subText} />
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.viewAllBtn, { borderColor: theme.primary }]}
          onPress={() => navigation.navigate('EnrolledCourses')}
        >
          <Text style={[styles.viewAllText, { color: theme.primary }]}>View All Courses</Text>
          <Ionicons name="arrow-forward" size={14} color={theme.primary} />
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  header: {
    paddingTop: 56,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 6,
  },
  headerTop: { flexDirection: 'row', alignItems: 'flex-start' },
  greeting: { fontSize: 13, color: '#C7D2FE', marginBottom: 4 },
  studentName: { fontSize: 22, fontWeight: '800', color: '#FFFFFF', marginBottom: 2 },
  sapId: { fontSize: 12, color: '#A5B4FC' },
  avatar: { width: 62, height: 62, borderRadius: 31, borderWidth: 3, borderColor: '#FFFFFF' },
  editBadge: {
    position: 'absolute', bottom: 0, right: 0,
    backgroundColor: '#10B981', borderRadius: 10,
    width: 20, height: 20, alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#FFF',
  },
  themeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16 },
  themeLabel: { flex: 1, color: '#E2E8F0', fontSize: 13, marginLeft: 6 },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginHorizontal: 20, marginTop: 22, marginBottom: 12 },
  statsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 10 },
  statCard: {
    flex: 1, borderRadius: 16, padding: 14, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  statIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  statValue: { fontSize: 15, fontWeight: '700' },
  statLabel: { fontSize: 11, marginTop: 2 },
  actionsGrid: {
    flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 12,
  },
  actionCard: {
    width: '45%', borderRadius: 16, padding: 20,
    alignItems: 'center', gap: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  actionLabel: { fontSize: 13, fontWeight: '600', textAlign: 'center' },
  courseRow: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 20,
    marginBottom: 10, borderRadius: 14, padding: 14,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  courseIcon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  courseName: { fontSize: 14, fontWeight: '600' },
  courseTiming: { fontSize: 12, marginTop: 2 },
  viewAllBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    marginHorizontal: 20, marginTop: 4, paddingVertical: 14,
    borderRadius: 14, borderWidth: 1.5, gap: 6,
  },
  viewAllText: { fontSize: 14, fontWeight: '600' },
});

export default HomeScreen;
