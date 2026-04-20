// ============================================================
//  HomeScreen.js
//  - ImageBackground with gradient overlay
//  - Custom font title
//  - 3 TouchableOpacity nav buttons
//  - Flexbox layout
//  - NO useEffect / useRef / Animated
// ============================================================
import { SpaceMono_700Bold, useFonts } from '@expo-google-fonts/space-mono';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Dimensions,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

// ── Colors & Sizes ────────────────────────────────────────────
const COLORS = {
  primary:    '#6C63FF',
  secondary:  '#A78BFA',
  white:      '#FFFFFF',
  green:      '#059669',
};

const SIZES = {
  md:     20,
  radius: 16,
  xxl:    48,
};

// ── Nav Button ────────────────────────────────────────────────
const NavButton = ({ label, icon, color, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.8}
    style={[styles.navBtn, { backgroundColor: color }]}
  >
    <View style={styles.navBtnIcon}>
      <Ionicons name={icon} size={22} color={COLORS.white} />
    </View>
    <Text style={styles.navBtnText}>{label}</Text>
    <Ionicons name="chevron-forward" size={18} color="rgba(255,255,255,0.7)" />
  </TouchableOpacity>
);

// ── Screen ────────────────────────────────────────────────────
export default function HomeScreen({ navigate }) {
  const [fontsLoaded] = useFonts({ SpaceMono_700Bold });

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800' }}
      style={styles.bg}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />

      {/* Gradient overlay */}
      <LinearGradient
        colors={['rgba(15,14,23,0.3)', 'rgba(15,14,23,0.75)', 'rgba(15,14,23,0.97)']}
        style={StyleSheet.absoluteFillObject}
      />

      <View style={styles.content}>

        {/* Title */}
        <Text style={[
          styles.title,
          fontsLoaded && { fontFamily: 'SpaceMono_700Bold' }
        ]}>
          StudentApp
        </Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Your personal student companion.{'\n'}Manage profile, settings & more!
        </Text>

        {/* Nav Buttons */}
        <View style={styles.btnGroup}>
          <NavButton
            label="Profile"
            icon="person-circle-outline"
            color={COLORS.primary}
            onPress={() => navigate('profile')}
          />
          <NavButton
            label="Settings"
            icon="settings-outline"
            color={COLORS.secondary}
            onPress={() => navigate('settings')}
          />
          <NavButton
            label="Contact"
            icon="mail-outline"
            color={COLORS.green}
            onPress={() => navigate('contact')}
          />
        </View>

        {/* Footer */}
        <Text style={styles.footer}>Tap any card to explore ↑</Text>

      </View>
    </ImageBackground>
  );
}

// ── Styles ────────────────────────────────────────────────────
const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: SIZES.md,
    paddingBottom: SIZES.xxl + 10,
    gap: 12,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 1,
    marginBottom: 6,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
  },
  btnGroup: {
    gap: 10,
    marginTop: 24,
    marginBottom: 16,
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: SIZES.radius,
    paddingVertical: 16,
    paddingHorizontal: SIZES.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  navBtnIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  navBtnText: {
    flex: 1,
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  footer: {
    color: 'rgba(255,255,255,0.35)',
    textAlign: 'center',
    fontSize: 12,
  },
});