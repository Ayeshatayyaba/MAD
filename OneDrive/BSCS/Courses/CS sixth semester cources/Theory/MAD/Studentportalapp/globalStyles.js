// src/styles/globalStyles.js
import { StyleSheet } from 'react-native';

export const globalStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    card: {
      backgroundColor: theme.card,
      borderRadius: 16,
      padding: 16,
      marginVertical: 8,
      shadowColor: theme.cardShadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 5,
    },
    heading: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.text,
      fontFamily: 'Poppins-Bold',
    },
    subHeading: {
      fontSize: 16,
      color: theme.subText,
      fontFamily: 'Poppins-Regular',
    },
    input: {
      backgroundColor: theme.inputBg,
      borderRadius: 12,
      padding: 14,
      color: theme.text,
      borderWidth: 1,
      borderColor: theme.border,
      fontSize: 15,
      fontFamily: 'Poppins-Regular',
    },
    button: {
      backgroundColor: theme.primary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 8,
    },
    buttonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
      fontFamily: 'Poppins-SemiBold',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });
