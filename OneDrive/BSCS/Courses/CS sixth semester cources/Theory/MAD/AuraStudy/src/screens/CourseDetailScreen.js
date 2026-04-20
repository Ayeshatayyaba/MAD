import React from 'react';
import {
  View, Text, StyleSheet,
  StatusBar, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/GlassCard';

const CourseDetailScreen = ({ route, navigation }) => {
  const { course } = route.params;
  const { theme, isDark } = useApp();

  const InfoRow = ({ icon, label, value }) => (
    <View style={[styles.infoRow, { borderBottomColor: theme.border }]}>
      <View style={[styles.infoIcon, { backgroundColor: course.color + '22' }]}>
        <Ionicons name={icon} size={18} color={course.color} />
      </View>
      <View style={styles.infoContent}>
        <Text style={[styles.infoLabel, { color: theme.subtext }]}>{label}</Text>
        <Text style={[styles.infoValue, { color: theme.text }]}>{value}</Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} />

      {/* Header */}
      <LinearGradient
        colors={[course.color, course.color + 'AA']}
        style={styles.header}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <View style={styles.codeBadge}>
            <Text style={styles.codeText}>{course.code}</Text>
          </View>
          <Text style={styles.courseName}>{course.name}</Text>
          <Text style={styles.instructor}>
            <Ionicons name="person-outline" size={13} /> {course.instructor}
          </Text>
        </View>

        {/* Grade Circle */}
        <View style={styles.gradeCircle}>
          <Text style={styles.gradeValue}>{course.grade}</Text>
          <Text style={styles.gradeLabel}>Grade</Text>
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Course Details */}
        <GlassCard>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Course Information
          </Text>
          <InfoRow icon="barcode-outline" label="Course Code" value={course.code} />
          <InfoRow icon="person-outline" label="Instructor" value={course.instructor} />
          <InfoRow icon="time-outline" label="Schedule" value={course.timing} />
          <InfoRow icon="location-outline" label="Room" value={course.room} />
          <InfoRow icon="ribbon-outline" label="Credit Hours" value={`${course.credits} Credits`} />
        </GlassCard>

        {/* Performance Card */}
        <GlassCard>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Performance
          </Text>
          <View style={styles.performanceRow}>
            <View style={[styles.perfBox, { backgroundColor: course.color + '22' }]}>
              <Text style={[styles.perfValue, { color: course.color }]}>
                {course.grade}
              </Text>
              <Text style={[styles.perfLabel, { color: theme.subtext }]}>
                Current Grade
              </Text>
            </View>
            <View style={[styles.perfBox, { backgroundColor: theme.card }]}>
              <Text style={[styles.perfValue, { color: theme.primary }]}>
                {course.credits}
              </Text>
              <Text style={[styles.perfLabel, { color: theme.subtext }]}>
                Credit Hours
              </Text>
            </View>
            <View style={[styles.perfBox, { backgroundColor: theme.card }]}>
              <Text style={[styles.perfValue, { color: '#10B981' }]}>
                Active
              </Text>
              <Text style={[styles.perfLabel, { color: theme.subtext }]}>
                Status
              </Text>
            </View>
          </View>
        </GlassCard>

        {/* Schedule Card */}
        <GlassCard>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Weekly Schedule
          </Text>
          <View style={[styles.scheduleBox, { backgroundColor: course.color + '11', borderColor: course.color + '33' }]}>
            <Ionicons name="calendar-outline" size={22} color={course.color} />
            <View style={styles.scheduleInfo}>
              <Text style={[styles.scheduleTiming, { color: theme.text }]}>
                {course.timing}
              </Text>
              <Text style={[styles.scheduleRoom, { color: theme.subtext }]}>
                📍 {course.room}
              </Text>
            </View>
          </View>
        </GlassCard>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 54, paddingBottom: 28, paddingHorizontal: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  headerContent: { flex: 1 },
  codeBadge: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 8 },
  codeText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  courseName: { color: '#fff', fontSize: 22, fontWeight: '800', lineHeight: 28 },
  instructor: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 6 },
  gradeCircle: { position: 'absolute', top: 54, right: 20, width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'rgba(255,255,255,0.5)' },
  gradeValue: { color: '#fff', fontSize: 20, fontWeight: '800' },
  gradeLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 10 },
  scroll: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 14 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
  infoIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 12, fontWeight: '500' },
  infoValue: { fontSize: 15, fontWeight: '600', marginTop: 2 },
  performanceRow: { flexDirection: 'row', gap: 10 },
  perfBox: { flex: 1, borderRadius: 14, padding: 14, alignItems: 'center' },
  perfValue: { fontSize: 20, fontWeight: '800' },
  perfLabel: { fontSize: 11, marginTop: 4, textAlign: 'center' },
  scheduleBox: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, borderWidth: 1, padding: 16, gap: 14 },
  scheduleInfo: { flex: 1 },
  scheduleTiming: { fontSize: 15, fontWeight: '700' },
  scheduleRoom: { fontSize: 13, marginTop: 4 },
});

export default CourseDetailScreen;