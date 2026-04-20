import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const CourseCard = ({ course, onPress }) => {
  const { theme } = useApp();

  return (
    <TouchableOpacity
      style={[styles.card, {
        backgroundColor: theme.card,
        borderColor: theme.border,
        borderLeftColor: course.color,
      }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.colorDot, { backgroundColor: course.color }]} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.text }]}>{course.name}</Text>
        <Text style={[styles.code, { color: theme.subtext }]}>{course.code}</Text>
        <View style={styles.row}>
          <Ionicons name="time-outline" size={13} color={theme.subtext} />
          <Text style={[styles.timing, { color: theme.subtext }]}> {course.timing}</Text>
        </View>
      </View>
      <View style={[styles.gradeBadge, { backgroundColor: course.color + '22' }]}>
        <Text style={[styles.grade, { color: course.color }]}>{course.grade}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    borderLeftWidth: 4,
    padding: 14,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
  },
  code: {
    fontSize: 12,
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  timing: {
    fontSize: 12,
  },
  gradeBadge: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  grade: {
    fontSize: 14,
    fontWeight: '700',
  },
});

export default CourseCard;