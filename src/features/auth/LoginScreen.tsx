import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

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

  const handleSignIn = () => {
    if (!email) {
      setEmailError('Email is required');
      return;
    }
    if (!password) {
      setPasswordError('Password is required');
      return;
    }
    if (emailError || passwordError) return;

    navigation.navigate('Tracking');
    
    console.log('Sign in:', { email, password });
  };

  return (
    <View style={styles.container}>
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
        <TextInput
          style={[styles.input, passwordError ? styles.inputError : null]}
          placeholder="Enter your password"
          placeholderTextColor="#6C757D"
        <TextInput 
          style={[styles.input, passwordError ? styles.inputError : null]} 
          placeholder="Enter your password" 
          placeholderTextColor="#6C757D" 
          secureTextEntry
          value={password}
          onChangeText={validatePassword}
        />
        {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

        <TouchableOpacity style={styles.forgotPassword} onPress={() => navigation.navigate('forgotPassword')}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleSignIn}>
          <Text style={styles.buttonText}>Sign in</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Don't have an account? <Text style={styles.link} onPress={() => navigation.navigate('signup')}>Sign up</Text>
        </Text>
        <Text style={styles.backLink}>← Back to Home</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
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
  inputError: { borderColor: '#E63946' },
  errorText: { color: '#E63946', fontSize: 12, marginBottom: 12, marginTop: -4 },
  button: { backgroundColor: '#E63946', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: 8 },
  forgotPasswordText: { color: '#E63946', fontSize: 14, fontWeight: '600' },
  footer: { textAlign: 'center', marginTop: 24, color: '#6C757D' },
  link: { color: '#E63946', fontWeight: '600' },
  backLink: { textAlign: 'center', marginTop: 16, color: '#6C757D' },
});
