import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function SignupScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');

  const validateName = (text: string) => {
    setName(text);
    if (!text.trim()) {
      setNameError('Full name is required');
      return;
    }
    if (text.trim().length < 2) {
      setNameError('Name must be at least 2 characters');
      return;
    }
    setNameError('');
  };

  const validateEmail = (text: string) => {
    setEmail(text);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!text.trim()) {
      setEmailError('Email is required');
      return;
    }
    if (!emailRegex.test(text.trim())) {
      setEmailError('Please enter a valid email address');
      return;
    }
    setEmailError('');
  };

  const validatePassword = (text: string) => {
    setPassword(text);
    if (!text) {
      setPasswordError('Password is required');
      return;
    }
    if (text.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return;
    }
    setPasswordError('');
    if (confirmPassword && confirmPassword !== text) {
      setConfirmError('Passwords do not match');
    } else if (confirmPassword) {
      setConfirmError('');
    }
  };

  const validateConfirmPassword = (text: string) => {
    setConfirmPassword(text);
    if (!text) {
      setConfirmError('Please confirm your password');
      return;
    }
    if (text !== password) {
      setConfirmError('Passwords do not match');
      return;
    }
    setConfirmError('');
  };

  const handleNext = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const nextNameError =
      !trimmedName ? 'Full name is required' : trimmedName.length < 2 ? 'Name must be at least 2 characters' : '';
    const nextEmailError =
      !trimmedEmail ? 'Email is required' : !emailRegex.test(trimmedEmail) ? 'Please enter a valid email address' : '';
    const nextPasswordError =
      !password ? 'Password is required' : password.length < 8 ? 'Password must be at least 8 characters' : '';
    const nextConfirmError =
      !confirmPassword
        ? 'Please confirm your password'
        : confirmPassword !== password
          ? 'Passwords do not match'
          : '';

    setNameError(nextNameError);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setConfirmError(nextConfirmError);

    if (nextNameError || nextEmailError || nextPasswordError || nextConfirmError) {
      return;
    }

    navigation.setAuth(true);
    navigation.navigate('today');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>F</Text>
          </View>
          <Text style={styles.brandText}>
            <Text style={styles.brandRed}>Ferti</Text>
            <Text style={styles.brandGreen}>Terra</Text>
          </Text>
          <Text style={styles.tagline}>Your personalized fertility journey starts here</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.title}>Account Information</Text>

          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={[styles.input, nameError ? styles.inputError : null]}
            placeholder="Enter your full name"
            placeholderTextColor="#6C757D"
            value={name}
            onChangeText={validateName}
          />
          {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

          <Text style={styles.label}>Email Address *</Text>
          <TextInput
            style={[styles.input, emailError ? styles.inputError : null]}
            placeholder="name@example.com"
            placeholderTextColor="#6C757D"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={validateEmail}
          />
          {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

          <Text style={styles.label}>Password *</Text>
          <TextInput
            style={[styles.input, passwordError ? styles.inputError : null]}
            placeholder="At least 6 characters"
            placeholderTextColor="#6C757D"
            secureTextEntry={true}
            value={password}
            onChangeText={validatePassword}
          />
          {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

          <Text style={styles.label}>Confirm Password *</Text>
          <TextInput
            style={[styles.input, confirmError ? styles.inputError : null]}
            placeholder="Confirm your password"
            placeholderTextColor="#6C757D"
            secureTextEntry={true}
            value={confirmPassword}
            onChangeText={validateConfirmPassword}
          />
          {confirmError ? <Text style={styles.errorText}>{confirmError}</Text> : null}

          <TouchableOpacity style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>

          <Text style={styles.footer}>
            Already have an account?{' '}
            <Text style={styles.link} onPress={() => navigation.navigate('login')}>
              Log in
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContent: { paddingBottom: 28 },
  logoContainer: { alignItems: 'center', marginTop: 60, marginBottom: 20 },
  logo: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#E63946', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  logoText: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' },
  brandText: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  brandRed: { color: '#E63946' },
  brandGreen: { color: '#2A9D8F' },
  tagline: { fontSize: 12, color: '#6C757D', textAlign: 'center' },
  formContainer: { paddingHorizontal: 24, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: '#1A1A1A' },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 16, fontSize: 16, marginBottom: 8 },
  inputError: { borderColor: '#E63946' },
  errorText: { color: '#E63946', fontSize: 12, marginBottom: 12, marginTop: -2 },
  button: { backgroundColor: '#E63946', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  footer: { textAlign: 'center', marginTop: 24, color: '#6C757D' },
  link: { color: '#E63946', fontWeight: '600' },
});
