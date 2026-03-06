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
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { apiCall, API_CONFIG } from '../../config/api';
import SlimToast from '../../components/common/SlimToast';

export default function SignupScreen({ navigation }: any) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstNameError, setFirstNameError] = useState('');
  const [lastNameError, setLastNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('info');

  const validateFirstName = (text: string) => {
    setFirstName(text);
    if (!text.trim()) {
      setFirstNameError('First name is required');
      return;
    }
    if (text.trim().length < 2) {
      setFirstNameError('First name must be at least 2 characters');
      return;
    }
    setFirstNameError('');
  };

  const validateLastName = (text: string) => {
    setLastName(text);
    if (!text.trim()) {
      setLastNameError('Last name is required');
      return;
    }
    if (text.trim().length < 2) {
      setLastNameError('Last name must be at least 2 characters');
      return;
    }
    setLastNameError('');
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

  const handleSignup = async () => {
    console.log('Signup: submit clicked');
    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();
    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const nextFirstNameError =
      !trimmedFirstName ? 'First name is required' : trimmedFirstName.length < 2 ? 'First name must be at least 2 characters' : '';
    const nextLastNameError =
      !trimmedLastName ? 'Last name is required' : trimmedLastName.length < 2 ? 'Last name must be at least 2 characters' : '';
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

    setFirstNameError(nextFirstNameError);
    setLastNameError(nextLastNameError);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setConfirmError(nextConfirmError);

    if (nextFirstNameError || nextLastNameError || nextEmailError || nextPasswordError || nextConfirmError) {
      console.log('Signup: validation errors', {
        nextFirstNameError,
        nextLastNameError,
        nextEmailError,
        nextPasswordError,
        nextConfirmError,
      });
      Alert.alert('Missing or invalid fields', 'Please fix the highlighted fields and try again.');
      return;
    }

    setIsLoading(true);
    console.log('Signup: sending request', { email: trimmedEmail });

    try {
      const data = await apiCall(API_CONFIG.ENDPOINTS.AUTH.REGISTER, {
        method: 'POST',
        body: JSON.stringify({
          firstName: trimmedFirstName,
          lastName: trimmedLastName,
          email: trimmedEmail,
          password: password,
        }),
      });

      console.log('Signup: response', data);
      if (data.success) {
        setToastType('success');
        setToastMsg(data.message || 'Your account has been created. You can now login.');
        setToastVisible(true);
        setTimeout(() => {
          setToastVisible(false);
          navigation.navigate('login');
        }, 1200);
      } else {
        setToastType('error');
        setToastMsg(data.message || 'Something went wrong. Please try again.');
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 1500);
      }
    } catch (error) {
      const anyErr: any = error;
      const serverMsg = anyErr?.data?.message || anyErr?.message;
      console.error('Signup: error', error);
      setToastType('error');
      setToastMsg(serverMsg || 'Please check your internet connection and try again.');
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 1500);
    } finally {
      console.log('Signup: done');
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
    >
      <SlimToast visible={toastVisible} message={toastMsg} type={toastType} />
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

          <Text style={styles.label}>First Name *</Text>
          <TextInput
            style={[styles.input, firstNameError ? styles.inputError : null]}
            placeholder="Enter your first name"
            placeholderTextColor="#6C757D"
            value={firstName}
            onChangeText={validateFirstName}
          />
          {firstNameError ? <Text style={styles.errorText}>{firstNameError}</Text> : null}

          <Text style={styles.label}>Last Name *</Text>
          <TextInput
            style={[styles.input, lastNameError ? styles.inputError : null]}
            placeholder="Enter your last name"
            placeholderTextColor="#6C757D"
            value={lastName}
            onChangeText={validateLastName}
          />
          {lastNameError ? <Text style={styles.errorText}>{lastNameError}</Text> : null}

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
          <View style={styles.passwordContainer}>
            <TextInput
              style={[styles.passwordInput, passwordError ? styles.inputError : null]}
              placeholder="At least 6 characters"
              placeholderTextColor="#6C757D"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={validatePassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={24} color="#6C757D" />
            </TouchableOpacity>
          </View>
          <TextInput
            style={[styles.input, passwordError ? styles.inputError : null]}
            placeholder="At least 8 characters"
            placeholderTextColor="#6C757D"
            secureTextEntry={true}
            value={password}
            onChangeText={validatePassword}
          />
          {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

          <Text style={styles.label}>Confirm Password *</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={[styles.passwordInput, confirmError ? styles.inputError : null]}
              placeholder="Confirm your password"
              placeholderTextColor="#6C757D"
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={validateConfirmPassword}
            />
            <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} style={styles.eyeIcon}>
              <Ionicons name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'} size={24} color="#6C757D" />
            </TouchableOpacity>
          </View>
          {confirmError ? <Text style={styles.errorText}>{confirmError}</Text> : null}

          <TouchableOpacity 
            style={[styles.button, isLoading && styles.buttonDisabled]} 
            onPress={handleSignup}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>{isLoading ? 'Creating Account...' : 'Sign Up'}</Text>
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
  passwordContainer: { position: 'relative', marginBottom: 8 },
  passwordInput: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 16, paddingRight: 50, fontSize: 16 },
  eyeIcon: { position: 'absolute', right: 16, top: 16 },
  inputError: { borderColor: '#E63946' },
  errorText: { color: '#E63946', fontSize: 12, marginBottom: 12, marginTop: -2 },
  button: { backgroundColor: '#E63946', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  buttonDisabled: { backgroundColor: '#B0B0B0' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  footer: { textAlign: 'center', marginTop: 24, color: '#6C757D' },
  link: { color: '#E63946', fontWeight: '600' },
});
