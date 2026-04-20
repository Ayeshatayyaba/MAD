// ============================================================
//  SettingsScreen.js
//  - Dark / Light mode toggle (Switch)
//  - Background color picker
//  - Font size adjustment
//  - Notification toggles
//  - useState, conditional styling ONLY (no useEffect/useRef)
// ============================================================
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import globalStyles, { COLORS, SIZES } from '../styles/globalStyles';

// ── Background Color Options ──────────────────────────────────
const BG_COLORS = [
  { label: 'Midnight', value: '#0F0E17' },
  { label: 'Ocean',    value: '#0A2342' },
  { label: 'Forest',   value: '#1A2F1A' },
  { label: 'Violet',   value: '#1E0A3C' },
  { label: 'Rose',     value: '#2D0A0A' },
  { label: 'Default',  value: null },
];

// ── SettingRow Component ──────────────────────────────────────
const SettingRow = ({ icon, iconBg, label, subtitle, right, isDark }) => {
  const gs = globalStyles(isDark);
  return (
    <View
      style={[
        styles.row,
        { borderBottomColor: isDark ? COLORS.borderDark : COLORS.borderLight },
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={18} color={COLORS.white} />
      </View>
      <View style={styles.rowText}>
        <Text style={[gs.bodyText, { color: isDark ? COLORS.textDark : COLORS.textLight }]}>
          {label}
        </Text>
        {subtitle ? <Text style={gs.caption}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
};

// ── Main Screen ───────────────────────────────────────────────
export default function SettingsScreen({ navigate, isDark, setIsDark }) {
  const gs = globalStyles(isDark);

  // State — no useEffect, no useRef
  const [notifications, setNotifications] = useState(true);
  const [biometric,     setBiometric]     = useState(true);
  const [fontSize,      setFontSize]      = useState(15);
  const [bgColorObj,    setBgColorObj]    = useState(null);

  // Resolved background color (custom > dark/light default)
  const bgColor =
    bgColorObj !== null
      ? bgColorObj
      : isDark
      ? COLORS.bgDark
      : COLORS.bgLight;



  return (
    <View style={[gs.container, { backgroundColor: bgColor }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        contentContainerStyle={gs.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={gs.screenHeader}>
          <TouchableOpacity
            style={gs.backButton}
            onPress={() => navigate('home')}
          >
            <Ionicons name="chevron-back" size={20} color={COLORS.primary} />
            <Text style={gs.backButtonText}>Home</Text>
          </TouchableOpacity>
          <Text style={gs.title}>Settings</Text>
          <Text style={gs.bodyText}>Customize your experience</Text>
        </View>

        {/* ── Appearance ── */}
        <Text style={[gs.labelText, { marginTop: SIZES.md }]}>Appearance</Text>
        <View style={[gs.cardElevated, { paddingVertical: 4 }]}>

          {/* Dark / Light Toggle */}
          <SettingRow
            icon="moon-outline"
            iconBg={COLORS.primary}
            label="Dark Mode"
            subtitle={isDark ? 'Currently dark' : 'Currently light'}
            isDark={isDark}
            right={
              <Switch
                value={isDark}
                onValueChange={setIsDark}
                trackColor={{ false: '#D1D5DB', true: COLORS.primary }}
                thumbColor={isDark ? COLORS.white : '#F9FAFB'}
                ios_backgroundColor="#D1D5DB"
              />
            }
          />

          {/* Font Size Stepper */}
          <View
            style={[
              styles.row,
              {
                borderBottomColor: isDark ? COLORS.borderDark : COLORS.borderLight,
              },
            ]}
          >
            <View style={[styles.iconBox, { backgroundColor: COLORS.secondary }]}>
              <Ionicons name="text-outline" size={18} color={COLORS.white} />
            </View>
            <View style={styles.rowText}>
              <Text style={[gs.bodyText, { color: isDark ? COLORS.textDark : COLORS.textLight }]}>
                Font Size
              </Text>
              <Text style={gs.caption}>Current: {fontSize}px</Text>
            </View>
            <View style={styles.stepper}>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() => setFontSize((prev) => Math.max(12, prev - 1))}
              >
                <Ionicons name="remove" size={16} color={COLORS.primary} />
              </TouchableOpacity>
              <Text style={[gs.bodyText, { color: isDark ? COLORS.textDark : COLORS.textLight, minWidth: 24, textAlign: 'center' }]}>
                {fontSize}
              </Text>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() => setFontSize((prev) => Math.min(24, prev + 1))}
              >
                <Ionicons name="add" size={16} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ── Background Color Picker ── */}
        <Text style={[gs.labelText, { marginTop: SIZES.md }]}>
          Background Color
        </Text>
        <View style={gs.cardElevated}>
          <View style={styles.chipRow}>
            {BG_COLORS.map((bg) => (
              <TouchableOpacity
                key={bg.label}
                onPress={() => setBgColorObj(bg.value)}
                style={[
                  styles.bgChip,
                  {
                    backgroundColor:
                      bg.value || (isDark ? COLORS.cardDark : '#E8E8F0'),
                  },
                  bgColorObj === bg.value && styles.bgChipSelected,
                ]}
              >
                <Text style={[styles.bgChipText, bg.value && { color: COLORS.white }]}>
                  {bg.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── Notifications ── */}
        <Text style={[gs.labelText, { marginTop: SIZES.md }]}>
          Notifications
        </Text>
        <View style={[gs.cardElevated, { paddingVertical: 4 }]}>
          <SettingRow
            icon="notifications-outline"
            iconBg="#059669"
            label="Push Notifications"
            subtitle="Receive app alerts"
            isDark={isDark}
            right={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#D1D5DB', true: '#059669' }}
                thumbColor={notifications ? COLORS.white : '#F9FAFB'}
                ios_backgroundColor="#D1D5DB"
              />
            }
          />

        </View>

        {/* ── Privacy & Security ── */}
        <Text style={[gs.labelText, { marginTop: SIZES.md }]}>
          Privacy & Security
        </Text>
        <View style={[gs.cardElevated, { paddingVertical: 4 }]}>
          <SettingRow
            icon="finger-print-outline"
            iconBg="#EC4899"
            label="Biometric Lock"
            subtitle="Face ID / Fingerprint"
            isDark={isDark}
            right={
              <Switch
                value={biometric}
                onValueChange={setBiometric}
                trackColor={{ false: '#D1D5DB', true: '#EC4899' }}
                thumbColor={biometric ? COLORS.white : '#F9FAFB'}
                ios_backgroundColor="#D1D5DB"
              />
            }
          />

        </View>


      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowText: {
    flex: 1,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  bgChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  bgChipSelected: {
    borderColor: COLORS.primary,
  },
  bgChipText: {
    fontSize: 13,
    color: '#6B7280',
  },
});