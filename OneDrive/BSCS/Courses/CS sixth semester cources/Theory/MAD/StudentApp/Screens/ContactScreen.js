// ============================================================
//  ContactScreen.js (Working Version)
// ============================================================

import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Alert,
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

import globalStyles, { COLORS, SIZES } from '../styles/globalStyles';


// ── Input Component ─────────────────────────────────────────
const ContactInput = ({
  icon,
  label,
  value,
  onChangeText,
  keyboardType,
  placeholder,
  multiline,
  isDark,
  error,
}) => {

  const [focused, setFocused] = useState(false);
  const gs = globalStyles(isDark);

  const borderColor =
    error
      ? COLORS.error
      : focused
      ? COLORS.primary
      : isDark
      ? COLORS.borderDark
      : COLORS.borderLight;

  return (
    <View style={[gs.inputWrapper, { marginBottom: 6 }]}>

      <Text style={gs.labelText}>{label}</Text>

      <View
        style={[
          gs.inputWithIcon,
          {
            borderColor,
            borderWidth: focused ? 2 : 1.5,
            alignItems: multiline ? 'flex-start' : 'center',
          },
        ]}
      >

        <Ionicons
          name={icon}
          size={18}
          color={
            error
              ? COLORS.error
              : focused
              ? COLORS.primary
              : isDark
              ? COLORS.subTextDark
              : COLORS.subTextLight
          }
          style={{ marginRight: 10, marginTop: multiline ? 14 : 0 }}
        />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          keyboardType={keyboardType || 'default'}
          placeholder={placeholder}
          placeholderTextColor={
            isDark ? COLORS.subTextDark : COLORS.subTextLight
          }
          style={[
            gs.inputIconField,
            multiline && {
              height: 100,
              textAlignVertical: 'top',
              paddingTop: 12,
            },
          ]}
          multiline={multiline}
        />

      </View>

      {error && (
        <Text style={[gs.caption, { color: COLORS.error }]}>
          {error}
        </Text>
      )}

    </View>
  );
};


// ── Screen ────────────────────────────────────────────────────
export default function ContactScreen({ navigate, isDark = false }) {

  const gs = globalStyles(isDark);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);


  const validate = () => {

    const e = {};

    if (!name.trim()) e.name = 'Name is required';

    if (!email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email))
      e.email = 'Enter a valid email';

    if (!message.trim()) e.message = 'Message cannot be empty';

    setErrors(e);

    return Object.keys(e).length === 0;
  };


  const handleSubmit = () => {

    if (!validate()) return;

    Alert.alert(
      'Message Sent',
      `Thanks ${name}! We will reply to ${email}`,
      [
        {
          text: 'Send Again',
          onPress: () => {
            setName('');
            setEmail('');
            setMessage('');
            setSent(false);
          },
        },
        {
          text: 'Go Home',
          onPress: () => navigate('home'),
        },
      ]
    );

    setSent(true);
  };


  return (

    <KeyboardAvoidingView
      style={gs.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        contentContainerStyle={gs.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* Header */}

        <View style={gs.screenHeader}>

          <TouchableOpacity
            style={gs.backButton}
            onPress={() => navigate('home')}
          >
            <Ionicons name="chevron-back" size={20} color={COLORS.primary} />
            <Text style={gs.backButtonText}>Home</Text>
          </TouchableOpacity>

          <Text style={gs.title}>Contact Us</Text>

          <Text style={gs.bodyText}>
            We'd love to hear from you
          </Text>

        </View>


        {/* Form */}

        <View style={[gs.card, { marginTop: SIZES.sm }]}>

          <ContactInput
            icon="person-outline"
            label="Your Name"
            value={name}
            onChangeText={setName}
            placeholder="Ahmed Khan"
            isDark={isDark}
            error={errors.name}
          />

          <ContactInput
            icon="mail-outline"
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholder="you@example.com"
            isDark={isDark}
            error={errors.email}
          />

          <ContactInput
            icon="chatbubble-outline"
            label="Message"
            value={message}
            onChangeText={setMessage}
            placeholder="Type your message..."
            multiline
            isDark={isDark}
            error={errors.message}
          />

        </View>


        {/* Submit */}

        <TouchableOpacity
          style={[gs.buttonPrimary, sent && { backgroundColor: COLORS.success }]}
          onPress={handleSubmit}
        >
          <Ionicons
            name="send-outline"
            size={18}
            color={COLORS.white}
            style={gs.buttonIcon}
          />
          <Text style={gs.buttonText}>
            {sent ? 'Message Sent!' : 'Send Message'}
          </Text>
        </TouchableOpacity>

      </ScrollView>

    </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({});