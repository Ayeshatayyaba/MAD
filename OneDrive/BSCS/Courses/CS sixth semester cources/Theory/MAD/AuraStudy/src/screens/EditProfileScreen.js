import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, StatusBar, ScrollView,
  Image, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../context/AppContext';

const EditProfileScreen = ({ navigation }) => {
  const { student, theme, isDark, updateStudent } = useApp();

  const [name, setName] = useState(student.name);
  const [sapId, setSapId] = useState(student.sapId);
  const [semester, setSemester] = useState(student.semester);
  const [gpa, setGpa] = useState(student.gpa);
  const [cgpa, setCgpa] = useState(student.cgpa);
  const [profilePic, setProfilePic] = useState(student.profilePic);
  const [saving, setSaving] = useState(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      return Alert.alert('Permission needed', 'Allow access to your photos');
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled) {
      setProfilePic(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!name || !sapId || !semester || !gpa || !cgpa) {
      return Alert.alert('Error', 'Please fill all fields');
    }
    setSaving(true);
    try {
      await updateStudent({ name, sapId, semester, gpa, cgpa, profilePic });
      Alert.alert('Success', 'Profile updated!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      Alert.alert('Error', 'Could not save changes');
    } finally {
      setSaving(false);
    }
  };

  const Field = ({ label, value, onChange, icon, keyboardType = 'default' }) => (
    <View style={styles.fieldWrap}>
      <Text style={[styles.fieldLabel, { color: theme.subtext }]}>{label}</Text>
      <View style={[styles.inputWrap, {
        backgroundColor: theme.card,
        borderColor: theme.border,
      }]}>
        <Ionicons name={icon} size={18} color={theme.primary} style={styles.icon} />
        <TextInput
          style={[styles.input, { color: theme.text }]}
          value={value}
          onChangeText={onChange}
          keyboardType={keyboardType}
          placeholderTextColor={theme.subtext}
        />
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} />

      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#1A1830', '#2D2B55'] : ['#6C63FF', '#A78BFA']}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{ width: 38 }} />
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar Picker */}
        <View style={styles.avatarSection}>
          <TouchableOpacity onPress={pickImage} activeOpacity={0.8}>
            {profilePic ? (
              <Image source={{ uri: profilePic }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatarPlaceholder, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <Text style={[styles.avatarText, { color: theme.primary }]}>
                  {name?.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
            <View style={[styles.editBadge, { backgroundColor: theme.primary }]}>
              <Ionicons name="camera" size={14} color="#fff" />
            </View>
          </TouchableOpacity>
          <Text style={[styles.avatarHint, { color: theme.subtext }]}>
            Tap to change photo
          </Text>
        </View>

        {/* Fields */}
        <Field label="Full Name" value={name} onChange={setName} icon="person-outline" />
        <Field label="SAP ID" value={sapId} onChange={setSapId} icon="card-outline" />
        <Field label="Semester" value={semester} onChange={setSemester} icon="school-outline" />
        <Field label="GPA" value={gpa} onChange={setGpa} icon="star-outline" keyboardType="decimal-pad" />
        <Field label="CGPA" value={cgpa} onChange={setCgpa} icon="trending-up-outline" keyboardType="decimal-pad" />

        {/* Save Button */}
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <LinearGradient colors={['#6C63FF', '#A78BFA']} style={styles.saveBtnGradient}>
            <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
            <Text style={styles.saveBtnText}>
              {saving ? 'Saving...' : 'Save Changes'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 54, paddingBottom: 20, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '800' },
  scroll: { padding: 20 },
  avatarSection: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  avatarPlaceholder: { width: 100, height: 100, borderRadius: 50, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  avatarText: { fontSize: 38, fontWeight: '800' },
  editBadge: { position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  avatarHint: { marginTop: 8, fontSize: 13 },
  fieldWrap: { marginBottom: 14 },
  fieldLabel: { fontSize: 13, fontWeight: '600', marginBottom: 6, marginLeft: 4 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, borderWidth: 1, paddingHorizontal: 14 },
  icon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 14, fontSize: 15 },
  saveBtn: { borderRadius: 16, overflow: 'hidden', marginTop: 10 },
  saveBtnGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, gap: 8 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default EditProfileScreen;