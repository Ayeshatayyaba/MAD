// src/screens/EnrolledCoursesScreen.js
import React, { useContext } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { StudentContext } from '../context/StudentContext';
import { ThemeContext } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';

// CourseCard component — demonstrates component structure
const CourseCard = ({ course, theme, onPress }) => (
  // TouchableOpacity with onPress callback
  <TouchableOpacity
    style={[styles.card, { backgroundColor: theme.card }]}
    onPress={() => onPress(course)}    // callback
    activeOpacity={0.82}
  >
    {/* Left color bar */}
    <View style={[styles.colorBar, { backgroundColor: course.color }]} />

    <View style={[styles.iconWrapper, { backgroundColor: course.color + '20' }]}>
      <Ionicons name={course.icon} size={26} color={course.color} />
    </View>

    <View style={styles.info}>
      <Text style={[styles.courseName, { color: theme.text }]} numberOfLines={1}>
        {course.name}
      </Text>
      <View style={styles.timingRow}>
        <Ionicons name="time-outline" size={13} color={theme.subText} />
        <Text style={[styles.timing, { color: theme.subText }]}>{course.timings}</Text>
      </View>
    </View>

    <Ionicons name="chevron-forward" size={16} color={theme.subText} />
  </TouchableOpacity>
);

const EnrolledCoursesScreen = ({ navigation }) => {
  const { student } = useContext(StudentContext);
  const { theme } = useContext(ThemeContext);
  const gStyles = globalStyles(theme);

  // Callback passed down to CourseCard
  const handleCoursePress = (course) => {
    // Future: navigate to course detail screen
    // For now show a simple alert as placeholder
    const { Alert } = require('react-native');
    Alert.alert(
      course.name,
      `📅 Timings: ${course.timings}\n\n🎓 Enrolled and active this semester.`,
      [{ text: 'Close' }]
    );
  };

  return (
    <View style={[gStyles.container, { flex: 1 }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.background }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={theme.text} />
        </TouchableOpacity>
        <View>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Enrolled Courses</Text>
          <Text style={[styles.headerSub, { color: theme.subText }]}>
            {student.courses.length} courses this semester
          </Text>
        </View>
        <View style={{ width: 36 }} />
      </View>

      {/* Summary bar */}
      <View style={[styles.summaryBar, { backgroundColor: theme.primary }]}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryVal}>{student.courses.length}</Text>
          <Text style={styles.summaryLabel}>Courses</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryVal}>{student.semester}</Text>
          <Text style={styles.summaryLabel}>Semester</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryVal}>{student.gpa}</Text>
          <Text style={styles.summaryLabel}>GPA</Text>
        </View>
      </View>

      <FlatList
        data={student.courses}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <CourseCard course={item} theme={theme} onPress={handleCoursePress} />
        )}
        ListHeaderComponent={
          <Text style={[styles.listHeader, { color: theme.subText }]}>TAP A COURSE FOR DETAILS</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: 52, paddingBottom: 16, paddingHorizontal: 20,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '800' },
  headerSub: { fontSize: 12, marginTop: 2 },
  summaryBar: {
    flexDirection: 'row', marginHorizontal: 16, borderRadius: 16,
    paddingVertical: 16, marginBottom: 4,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryVal: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  summaryLabel: { color: '#C7D2FE', fontSize: 11, marginTop: 2 },
  divider: { width: 1, backgroundColor: '#FFFFFF30' },
  listHeader: {
    fontSize: 11, fontWeight: '700', letterSpacing: 1.1,
    marginBottom: 8, marginLeft: 2,
  },
  card: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 16, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09, shadowRadius: 10, elevation: 4,
    paddingRight: 16, paddingVertical: 14,
  },
  colorBar: { width: 5, height: '100%', marginRight: 0 },
  iconWrapper: {
    width: 50, height: 50, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
    marginHorizontal: 14,
  },
  info: { flex: 1, marginRight: 8 },
  courseName: { fontSize: 15, fontWeight: '700', marginBottom: 5 },
  timingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  timing: { fontSize: 12 },
});

export default EnrolledCoursesScreen;
