import React, { useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/GlassCard';
import StatBadge from '../components/StatBadge';

const HomeScreen = ({ navigation }) => {
  const { student, theme, isDark } = useApp();

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} />

      {/* Header Gradient */}
      <LinearGradient
        colors={isDark ? ['#1A1830', '#2D2B55'] : ['#6C63FF', '#A78BFA']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Good Morning 👋</Text>
            <Text style={styles.headerName}>{student.name}</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
            {student.profilePic ? (
              <Image source={{ uri: student.profilePic }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>
                  {student.name?.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* SAP + Semester */}
        <View style={styles.headerInfo}>
          <View style={styles.infoPill}>
            <Ionicons name="card-outline" size={13} color="#fff" />
            <Text style={styles.infoPillText}> {student.sapId}</Text>
          </View>
          <View style={styles.infoPill}>
            <Ionicons name="school-outline" size={13} color="#fff" />
            <Text style={styles.infoPillText}> {student.semester}</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* GPA / CGPA */}
        <GlassCard style={styles.statsCard}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Academic Stats</Text>
          <View style={styles.statsRow}>
            <StatBadge label="GPA" value={student.gpa} />
            <StatBadge label="CGPA" value={student.cgpa} />
            <StatBadge label="Courses" value={student.courses?.length || 0} />
          </View>
        </GlassCard>

        {/* Quick Actions */}
        <Text style={[styles.sectionTitle, { color: theme.text, marginHorizontal: 4 }]}>
          Quick Actions
        </Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#6C63FF' }]}
            onPress={() => navigation.navigate('Courses')}
            activeOpacity={0.85}
          >
            <Ionicons name="book-outline" size={26} color="#fff" />
            <Text style={styles.actionText}>My Courses</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#10B981' }]}
            onPress={() => navigation.navigate('EditProfile')}
            activeOpacity={0.85}
          >
            <Ionicons name="create-outline" size={26} color="#fff" />
            <Text style={styles.actionText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#F59E0B' }]}
            onPress={() => navigation.navigate('Settings')}
            activeOpacity={0.85}
          >
            <Ionicons name="settings-outline" size={26} color="#fff" />
            <Text style={styles.actionText}>Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#EC4899' }]}
            onPress={() => navigation.navigate('Courses')}
            activeOpacity={0.85}
          >
            <Ionicons name="calendar-outline" size={26} color="#fff" />
            <Text style={styles.actionText}>Schedule</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Courses Preview */}
        <Text style={[styles.sectionTitle, { color: theme.text, marginHorizontal: 4, marginTop: 8 }]}>
          Recent Courses
        </Text>
        {student.courses?.slice(0, 3).map((course) => (
          <GlassCard key={course.id} style={{ borderLeftWidth: 4, borderLeftColor: course.color }}>
            <View style={styles.courseRow}>
              <View style={[styles.courseDot, { backgroundColor: course.color }]} />
              <View style={styles.courseInfo}>
                <Text style={[styles.courseName, { color: theme.text }]}>{course.name}</Text>
                <Text style={[styles.courseCode, { color: theme.subtext }]}>{course.timing}</Text>
              </View>
              <View style={[styles.gradeTag, { backgroundColor: course.color + '22' }]}>
                <Text style={[styles.gradeText, { color: course.color }]}>{course.grade}</Text>
              </View>
            </View>
          </GlassCard>
        ))}

        <TouchableOpacity
          style={[styles.viewAllBtn, { borderColor: theme.primary }]}
          onPress={() => navigation.navigate('Courses')}
        >
          <Text style={[styles.viewAllText, { color: theme.primary }]}>View All Courses</Text>
          <Ionicons name="arrow-forward" size={16} color={theme.primary} />
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 54, paddingBottom: 24, paddingHorizontal: 24, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { color: 'rgba(255,255,255,0.75)', fontSize: 14 },
  headerName: { color: '#fff', fontSize: 24, fontWeight: '800', marginTop: 2 },
  avatar: { width: 52, height: 52, borderRadius: 26, borderWidth: 2, borderColor: '#fff' },
  avatarPlaceholder: { width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  avatarText: { color: '#fff', fontSize: 22, fontWeight: '800' },
  headerInfo: { flexDirection: 'row', marginTop: 14, gap: 8 },
  infoPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  infoPillText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  scroll: { padding: 16 },
  statsCard: { marginBottom: 8 },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginBottom: 10, marginTop: 6 },
  statsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 8 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 },
  actionCard: { width: '47%', borderRadius: 18, padding: 18, alignItems: 'center', gap: 8 },
  actionText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  courseRow: { flexDirection: 'row', alignItems: 'center' },
  courseDot: { width: 10, height: 10, borderRadius: 5, marginRight: 12 },
  courseInfo: { flex: 1 },
  courseName: { fontSize: 14, fontWeight: '700' },
  courseCode: { fontSize: 12, marginTop: 2 },
  gradeTag: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  gradeText: { fontSize: 13, fontWeight: '700' },
  viewAllBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderRadius: 14, paddingVertical: 12, gap: 6, marginTop: 8 },
  viewAllText: { fontWeight: '700', fontSize: 15 },
});

export default HomeScreen;