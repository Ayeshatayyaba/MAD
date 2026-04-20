// ============================================================
//  globalStyles.js  –  Shared design tokens & component styles
// ============================================================
import { Dimensions, Platform, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

// ── Design Tokens ────────────────────────────────────────────
export const COLORS = {
  primary:      '#6C63FF',
  primaryDark:  '#4B44CC',
  secondary:    '#FF6584',
  accent:       '#43E97B',
  accentWarm:   '#F7971E',

  // Light theme
  bgLight:      '#F4F6FF',
  cardLight:    '#FFFFFF',
  textLight:    '#1A1A2E',
  subTextLight: '#6B7280',
  borderLight:  '#E5E7EB',

  // Dark theme
  bgDark:       '#0F0E17',
  cardDark:     '#1E1E2E',
  textDark:     '#E8E8F0',
  subTextDark:  '#9CA3AF',
  borderDark:   '#374151',

  white:  '#FFFFFF',
  black:  '#000000',
  error:  '#EF4444',
  success:'#10B981',
};

export const FONTS = {
  // Use Google Fonts via @expo-google-fonts or system fallback
  heading:  'SpaceMono-Regular',  // loaded via expo-font
  body:     Platform.OS === 'ios' ? 'Avenir-Book' : 'sans-serif',
  bold:     Platform.OS === 'ios' ? 'Avenir-Heavy' : 'sans-serif-medium',
  mono:     Platform.OS === 'ios' ? 'Courier' : 'monospace',
};

export const SIZES = {
  xs:   4,
  sm:   8,
  md:   16,
  lg:   24,
  xl:   32,
  xxl:  48,
  radius:    14,
  radiusLg:  24,
  screenW:   width,
  screenH:   height,
};

export const SHADOWS = {
  card: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 8,
  },
  button: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
};

// ── Reusable StyleSheet ───────────────────────────────────────
const globalStyles = (isDark = false) =>
  StyleSheet.create({

    // ── Layout ────────────────────────────────────────────────
    container: {
      flex: 1,
      backgroundColor: isDark ? COLORS.bgDark : COLORS.bgLight,
    },
    safeArea: {
      flex: 1,
      backgroundColor: isDark ? COLORS.bgDark : COLORS.bgLight,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: SIZES.md,
      paddingBottom: SIZES.xxl,
    },
    centerContent: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    spaceBetween: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    // ── Cards ──────────────────────────────────────────────────
    card: {
      backgroundColor: isDark ? COLORS.cardDark : COLORS.cardLight,
      borderRadius: SIZES.radius,
      padding: SIZES.md,
      marginVertical: SIZES.sm,
      ...SHADOWS.card,
    },
    cardElevated: {
      backgroundColor: isDark ? COLORS.cardDark : COLORS.cardLight,
      borderRadius: SIZES.radiusLg,
      padding: SIZES.lg,
      marginVertical: SIZES.sm,
      ...SHADOWS.card,
    },

    // ── Typography ────────────────────────────────────────────
    title: {
      fontSize: 32,
      fontWeight: '800',
      color: isDark ? COLORS.textDark : COLORS.textLight,
      letterSpacing: -0.5,
      lineHeight: 40,
    },
    titleLg: {
      fontSize: 42,
      fontWeight: '900',
      color: COLORS.white,
      letterSpacing: -1,
      textShadowColor: 'rgba(0,0,0,0.4)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 8,
    },
    subtitle: {
      fontSize: 18,
      fontWeight: '600',
      color: isDark ? COLORS.textDark : COLORS.textLight,
      marginBottom: SIZES.sm,
    },
    bodyText: {
      fontSize: 15,
      color: isDark ? COLORS.subTextDark : COLORS.subTextLight,
      lineHeight: 22,
    },
    caption: {
      fontSize: 12,
      color: isDark ? COLORS.subTextDark : COLORS.subTextLight,
      letterSpacing: 0.5,
    },
    labelText: {
      fontSize: 13,
      fontWeight: '600',
      color: isDark ? COLORS.subTextDark : COLORS.subTextLight,
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginBottom: SIZES.xs,
    },
    accentText: {
      color: COLORS.primary,
      fontWeight: '700',
    },

    // ── Buttons ───────────────────────────────────────────────
    buttonPrimary: {
      backgroundColor: COLORS.primary,
      borderRadius: SIZES.radius,
      paddingVertical: 14,
      paddingHorizontal: SIZES.lg,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      marginVertical: SIZES.xs,
      ...SHADOWS.button,
    },
    buttonSecondary: {
      backgroundColor: 'transparent',
      borderRadius: SIZES.radius,
      borderWidth: 2,
      borderColor: COLORS.primary,
      paddingVertical: 13,
      paddingHorizontal: SIZES.lg,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      marginVertical: SIZES.xs,
    },
    buttonDanger: {
      backgroundColor: COLORS.error,
      borderRadius: SIZES.radius,
      paddingVertical: 14,
      paddingHorizontal: SIZES.lg,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      marginVertical: SIZES.xs,
      ...SHADOWS.button,
    },
    buttonSuccess: {
      backgroundColor: COLORS.accent,
      borderRadius: SIZES.radius,
      paddingVertical: 14,
      paddingHorizontal: SIZES.lg,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      marginVertical: SIZES.xs,
      ...SHADOWS.button,
    },
    buttonText: {
      color: COLORS.white,
      fontSize: 16,
      fontWeight: '700',
      letterSpacing: 0.3,
    },
    buttonTextOutline: {
      color: COLORS.primary,
      fontSize: 16,
      fontWeight: '700',
      letterSpacing: 0.3,
    },
    buttonIcon: {
      marginRight: SIZES.sm,
    },

    // ── Inputs ────────────────────────────────────────────────
    inputWrapper: {
      marginVertical: SIZES.sm,
    },
    input: {
      backgroundColor: isDark ? COLORS.cardDark : COLORS.cardLight,
      borderRadius: SIZES.radius,
      borderWidth: 1.5,
      borderColor: isDark ? COLORS.borderDark : COLORS.borderLight,
      paddingHorizontal: SIZES.md,
      paddingVertical: 13,
      fontSize: 15,
      color: isDark ? COLORS.textDark : COLORS.textLight,
      ...SHADOWS.card,
    },
    inputFocused: {
      borderColor: COLORS.primary,
      borderWidth: 2,
    },
    inputWithIcon: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? COLORS.cardDark : COLORS.cardLight,
      borderRadius: SIZES.radius,
      borderWidth: 1.5,
      borderColor: isDark ? COLORS.borderDark : COLORS.borderLight,
      paddingHorizontal: SIZES.md,
      ...SHADOWS.card,
    },
    inputIconField: {
      flex: 1,
      paddingVertical: 13,
      fontSize: 15,
      color: isDark ? COLORS.textDark : COLORS.textLight,
    },

    // ── Divider ───────────────────────────────────────────────
    divider: {
      height: 1,
      backgroundColor: isDark ? COLORS.borderDark : COLORS.borderLight,
      marginVertical: SIZES.md,
    },

    // ── Badge ─────────────────────────────────────────────────
    badge: {
      backgroundColor: COLORS.primary,
      borderRadius: 20,
      paddingHorizontal: SIZES.sm,
      paddingVertical: 3,
    },
    badgeText: {
      color: COLORS.white,
      fontSize: 11,
      fontWeight: '700',
    },

    // ── Header ────────────────────────────────────────────────
    screenHeader: {
      paddingHorizontal: SIZES.md,
      paddingTop: SIZES.md,
      paddingBottom: SIZES.sm,
      backgroundColor: isDark ? COLORS.bgDark : COLORS.bgLight,
    },
    backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: SIZES.sm,
    },
    backButtonText: {
      color: COLORS.primary,
      fontSize: 15,
      fontWeight: '600',
      marginLeft: 4,
    },
  });

export default globalStyles;