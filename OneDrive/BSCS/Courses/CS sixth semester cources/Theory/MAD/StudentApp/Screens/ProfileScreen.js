// ============================================================
//  ProfileScreen.js  —  Simple & Clean Version
//  Uses: TextInput, keyboardType, inputMode, useState
//  Dark Mode: isDark prop se enable hota hai
// ============================================================
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const getColors = (isDark) => ({
  primary:  '#6C63FF',
  bg:       isDark ? '#1A1A2E' : '#F4F3FF',
  card:     isDark ? '#2A2A40' : '#FFFFFF',
  text:     isDark ? '#EAEAF5' : '#1A1A2E',
  sub:      isDark ? '#9A9AB5' : '#7A7A9D',
  border:   isDark ? '#3A3A55' : '#E0DFFF',
  inputBg:  isDark ? '#1F1F35' : '#F4F3FF',
  focusBg:  isDark ? '#2D2B50' : '#F0EFFF',
  success:  '#4CAF50',
  white:    '#FFFFFF',
});

// ── Form Input ────────────────────────────────────────────────
const FormInput = ({ label, icon, value, onChangeText, keyboardType, inputMode, placeholder, multiline, isDark }) => {
  const [focused, setFocused] = useState(false);
  const C = getColors(isDark);

  return (
    <View style={styles.inputWrapper}>
      <Text style={[styles.label, { color: C.text }]}>{label}</Text>
      <View style={[
        styles.inputBox,
        { borderColor: focused ? C.primary : C.border, backgroundColor: C.inputBg },
        focused && { borderWidth: 2, backgroundColor: C.focusBg },
        multiline && { height: 90, alignItems: 'flex-start' },
      ]}>
        <Ionicons
          name={icon}
          size={18}
          color={focused ? C.primary : C.sub}
          style={{ marginRight: 10, marginTop: multiline ? 2 : 0 }}
        />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          keyboardType={keyboardType || 'default'}
          inputMode={inputMode || 'text'}
          placeholder={placeholder}
          placeholderTextColor={C.sub}
          style={[styles.inputField, { color: C.text }, multiline && { height: 70, textAlignVertical: 'top', paddingTop: 4 }]}
          autoCapitalize={inputMode === 'numeric' ? 'none' : 'words'}
          multiline={multiline || false}
          maxLength={multiline ? 150 : undefined}
        />
        {value.length > 0 && !multiline && (
          <Ionicons name="checkmark-circle" size={18} color={C.success} />
        )}
      </View>
      {multiline && (
        <Text style={[styles.charCount, { color: C.sub }]}>{value.length}/150</Text>
      )}
    </View>
  );
};

// ── Screen ────────────────────────────────────────────────────
export default function ProfileScreen({ navigate, isDark = false }) {
  const [name, setName] = useState('');
  const [age,  setAge]  = useState('');
  const [bio,  setBio]  = useState('');
  const C = getColors(isDark);

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: C.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={C.bg} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigate?.('home')}>
            <Ionicons name="chevron-back" size={20} color={C.primary} />
            <Text style={[styles.backText, { color: C.primary }]}>Home</Text>
          </TouchableOpacity>
          <Text style={[styles.title, { color: C.text }]}>My Profile</Text>
          <Text style={[styles.subtitle, { color: C.sub }]}>Fill in your details below</Text>
        </View>

        {/* Form */}
        <View style={[styles.card, { backgroundColor: C.card }]}>
          <FormInput
            label="Full Name"
            icon="person-outline"
            value={name}
            onChangeText={setName}
            placeholder="e.g. Ahmed Khan"
            keyboardType="default"
            inputMode="text"
            isDark={isDark}
          />
          <FormInput
            label="Age"
            icon="calendar-outline"
            value={age}
            onChangeText={(t) => setAge(t.replace(/[^0-9]/g, ''))}
            placeholder="e.g. 25"
            keyboardType="number-pad"
            inputMode="numeric"
            isDark={isDark}
          />
          <FormInput
            label="Short Bio"
            icon="create-outline"
            value={bio}
            onChangeText={setBio}
            placeholder="Tell us about yourself..."
            keyboardType="default"
            inputMode="text"
            multiline
            isDark={isDark}
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: C.primary }]}
          onPress={() => alert(`Profile saved!\nName: ${name}\nAge: ${age}`)}
          activeOpacity={0.85}
        >
          <Ionicons name="save-outline" size={18} color={C.white} style={{ marginRight: 8 }} />
          <Text style={styles.saveBtnText}>Save Profile</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ── Styles ────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll:    { padding: 20, paddingBottom: 40 },

  header:   { marginBottom: 20 },
  backBtn:  { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  backText: { fontSize: 15, fontWeight: '600', marginLeft: 2 },
  title:    { fontSize: 28, fontWeight: '800', marginBottom: 4 },
  subtitle: { fontSize: 14 },

  card:         { borderRadius: 20, padding: 18, marginBottom: 16 },
  inputWrapper: { marginBottom: 16 },
  label:        { fontSize: 13, fontWeight: '600', marginBottom: 8 },
  inputBox: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12,
  },
  inputField: { flex: 1, fontSize: 15 },
  charCount:  { fontSize: 11, textAlign: 'right', marginTop: 4 },

  saveBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderRadius: 14, paddingVertical: 16, marginBottom: 20,
  },
  saveBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});