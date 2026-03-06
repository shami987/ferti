import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { apiCall, API_CONFIG } from '../../config/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlimToast from '../../components/common/SlimToast';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('info');

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: 'PASTE_YOUR_WEB_CLIENT_ID_HERE.apps.googleusercontent.com',
    androidClientId: 'PASTE_YOUR_WEB_CLIENT_ID_HERE.apps.googleusercontent.com',
  });

  const isGoogleConfigured = request?.clientId !== 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';

  // Handle Google Sign-In response
  useEffect(() => {
    if (response?.type === 'success') {
      const { authentication } = response;
      handleGoogleLogin(authentication?.accessToken);
    }
  }, [response]);

  const handleGoogleLogin = async (accessToken: string | undefined) => {
    if (!accessToken) {
      Alert.alert('Error', 'Failed to get Google access token');
      return;
    }

    setIsLoading(true);

    try {
      const data = await apiCall(API_CONFIG.ENDPOINTS.GMAIL.LOGIN, {
        method: 'POST',
        body: JSON.stringify({ accessToken }),
      });

      if (data.success) {
        console.log('Google login successful:', data);
        const token = data.accessToken || data.token || data.jwt || data?.data?.accessToken;
        if (token) {
          await navigation.login(token);
        }
      } else {
        Alert.alert('Login Failed', data.message || 'Google login failed');
      }
    } catch (error) {
      console.error('Google login error:', error);
      Alert.alert('Error', 'Failed to login with Google');
    } finally {
      setIsLoading(false);
    }
  };

  const validateEmail = (text: string) => {
    setEmail(text);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (text && !emailRegex.test(text)) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };

  const validatePassword = (text: string) => {
    setPassword(text);
    if (text && text.length < 8) {
      setPasswordError('Password must be at least 8 characters');
    } else {
      setPasswordError('');
    }
  };

  const handleSignIn = async () => {
    console.log('Login: submit clicked');
    if (!email) {
      setEmailError('Email is required');
      console.log('Login: missing email');
      return;
    }
    if (!password) {
      setPasswordError('Password is required');
      console.log('Login: missing password');
      return;
    }
    if (emailError || passwordError) return;

    setIsLoading(true);
    console.log('Login: sending request', { email: email.trim() });

    try {
      const data = await apiCall(API_CONFIG.ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      });

      console.log('Login: response', data);
      if (data.success) {
        setToastType('success');
        setToastMsg(data.message || 'Login successful');
        setToastVisible(true);
        const token = data.accessToken || data.token || data.jwt || data?.data?.accessToken;
        if (token) {
          await navigation.login(token);
        }
        console.log('Login successful:', data);
        setTimeout(() => {
          setToastVisible(false);
        }, 800);
      } else {
        setToastType('error');
        setToastMsg(data.message || 'Invalid credentials');
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 1500);
      }
    } catch (error) {
      const anyErr: any = error;
      const serverMsg = anyErr?.data?.message || anyErr?.message;
      console.error('Login: error', error);
      setToastType('error');
      setToastMsg(serverMsg || 'Please check your internet connection and try again.');
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 1500);
    } finally {
      console.log('Login: done');
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    if (!isGoogleConfigured) {
      Alert.alert('Not Configured', 'Google Sign-In is not configured yet. Please use email/password login.');
      return;
    }
    promptAsync();
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <SlimToast visible={toastVisible} message={toastMsg} type={toastType} />
      <ScrollView 
        style={styles.scrollView} 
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
        <Text style={styles.tagline}>You've Got Questions. We've Got Fertility</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to your FertiTerra account</Text>

        <Text style={styles.label}>Email</Text>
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

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput 
            style={[styles.passwordInput, passwordError ? styles.inputError : null]} 
            placeholder="Enter your password" 
            placeholderTextColor="#6C757D" 
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={validatePassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
            <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={24} color="#6C757D" />
          </TouchableOpacity>
        </View>
        {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

        <TouchableOpacity style={styles.forgotPassword} onPress={() => navigation.navigate('forgotPassword')}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, isLoading && styles.buttonDisabled]} 
          onPress={handleSignIn}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>{isLoading ? 'Signing in...' : 'Sign in'}</Text>
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity style={styles.googleButton} onPress={handleGoogleSignIn}>
          <Text style={styles.googleIcon}>G</Text>
          <Text style={styles.googleButtonText}>Continue with Google</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Don't have an account? <Text style={styles.link} onPress={() => navigation.navigate('signup')}>Sign up</Text>
        </Text>
        <Text style={styles.backLink}>Back to Home</Text>
      </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollView: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 40 },
  logoContainer: { alignItems: 'center', marginTop: 60, marginBottom: 40 },
  logo: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#E63946', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  logoText: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' },
  brandText: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  brandRed: { color: '#E63946' },
  brandGreen: { color: '#2A9D8F' },
  tagline: { fontSize: 12, color: '#2A9D8F' },
  formContainer: { paddingHorizontal: 24 },
  title: { fontSize: 36, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#6C757D', marginBottom: 32 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: '#1A1A1A' },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 16, fontSize: 16, marginBottom: 8 },
  passwordContainer: { position: 'relative', marginBottom: 8 },
  passwordInput: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 16, paddingRight: 50, fontSize: 16 },
  eyeIcon: { position: 'absolute', right: 16, top: 16 },
  inputError: { borderColor: '#E63946' },
  errorText: { color: '#E63946', fontSize: 12, marginBottom: 12, marginTop: -4 },
  button: { backgroundColor: '#E63946', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  buttonDisabled: { backgroundColor: '#B0B0B0' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 24 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E0E0E0' },
  dividerText: { marginHorizontal: 16, color: '#6C757D', fontSize: 14 },
  googleButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E0E0', padding: 16, borderRadius: 12 },
  googleIcon: { fontSize: 20, fontWeight: 'bold', color: '#4285F4', marginRight: 12 },
  googleButtonText: { color: '#1A1A1A', fontSize: 16, fontWeight: '600' },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: 8 },
  forgotPasswordText: { color: '#E63946', fontSize: 14, fontWeight: '600' },
  footer: { textAlign: 'center', marginTop: 24, color: '#6C757D' },
  link: { color: '#E63946', fontWeight: '600' },
  backLink: { textAlign: 'center', marginTop: 16, color: '#6C757D' },
});
