// src/screens/EditProfileScreen.js
import React, { useState, useContext } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, StatusBar, Alert, ActivityIndicator,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { StudentContext } from '../context/StudentContext';
import { ThemeContext } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';

const Field = ({ label, icon, value, onChangeText, keyboardType, theme }) => (
  <View style={{ marginBottom: 16 }}>
    <Text style={[styles.fieldLabel, { color: theme.subText }]}>{label}</Text>
    <View style={[styles.inputRow, { backgroundColor: theme.inputBg, borderColor: theme.border }]}>
      <Ionicons name={icon} size={18} color={theme.subText} style={{ marginRight: 8 }} />
      <TextInput
        style={[styles.input, { color: theme.text }]}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType || 'default'}
        placeholderTextColor={theme.subText}
      />
    </View>
  </View>
);

const EditProfileScreen = ({ navigation }) => {
  const { student, updateStudent } = useContext(StudentContext);
  const { theme } = useContext(ThemeContext);
  const gStyles = globalStyles(theme);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name:       student.name,
    semester:   student.semester,
    gpa:        student.gpa,
    cgpa:       student.cgpa,
    profilePic: student.profilePic,
  });

  const handleChange = (field) => (value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  // async/await with Promise returned by updateStudent
  const handleSave = async () => {
    setLoading(true);
    try {
      await updateStudent(form);   // returns a Promise
      Alert.alert('Success', 'Profile updated successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      Alert.alert('Error', 'Could not save changes: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  // Promise chaining example (alternative save with .then/.catch)
  const handleSaveChaining = () => {
    setLoading(true);
    updateStudent(form)
      .then(() => {
        Alert.alert('Success', 'Profile updated!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
      })
      .catch(e => Alert.alert('Error', e.message))
      .finally(() => setLoading(false));
  };

  return (
    <View style={[gStyles.container, { flex: 1 }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>Edit Profile</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Field label="Full Name"       icon="person-outline"      value={form.name}       onChangeText={handleChange('name')}       theme={theme} />
        <Field label="Semester"        icon="calendar-outline"    value={form.semester}   onChangeText={handleChange('semester')}   theme={theme} />
        <Field label="GPA"             icon="ribbon-outline"      value={form.gpa}        onChangeText={handleChange('gpa')}        keyboardType="numeric" theme={theme} />
        <Field label="CGPA"            icon="trending-up-outline" value={form.cgpa}       onChangeText={handleChange('cgpa')}       keyboardType="numeric" theme={theme} />
        <Field label="Profile Pic URL" icon="image-outline"       value={form.profilePic} onChangeText={handleChange('profilePic')} theme={theme} />

        {/* Courses info */}
        <View style={[styles.infoBox, { backgroundColor: theme.primary + '15', borderColor: theme.primary + '40' }]}>
          <Ionicons name="information-circle-outline" size={18} color={theme.primary} />
          <Text style={[styles.infoText, { color: theme.primary }]}>
            Course details can be updated from the Enrolled Courses screen.
          </Text>
        </View>

        {/* Save Button — using async/await */}
        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: theme.primary }]}
          onPress={handleSave}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#FFF" />
            : <>
                <Ionicons name="save-outline" size={18} color="#FFF" />
                <Text style={styles.saveBtnText}>Save Changes</Text>
              </>}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.cancelBtn, { borderColor: theme.border }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={[styles.cancelBtnText, { color: theme.subText }]}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: 52, paddingBottom: 16, paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '700' },
  fieldLabel: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 12, borderWidth: 1, paddingHorizontal: 14,
  },
  input: { flex: 1, paddingVertical: 13, fontSize: 15 },
  infoBox: {
    flexDirection: 'row', alignItems: 'flex-start',
    borderWidth: 1, borderRadius: 12, padding: 14, gap: 8, marginBottom: 20,
  },
  infoText: { flex: 1, fontSize: 13, lineHeight: 18 },
  saveBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderRadius: 14, paddingVertical: 16, gap: 8, marginBottom: 12,
    shadowColor: '#4F46E5', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 5,
  },
  saveBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  cancelBtn: {
    borderRadius: 14, paddingVertical: 14,
    alignItems: 'center', borderWidth: 1.5, marginBottom: 20,
  },
  cancelBtnText: { fontSize: 15, fontWeight: '600' },
});

export default EditProfileScreen;
