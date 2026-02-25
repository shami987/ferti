import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function RegisterScreen() {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');

  const validateName = (text: string) => {
    setName(text);
    if (text && text.length < 2) {
      setNameError('Name must be at least 2 characters');
    } else {
      setNameError('');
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

  const validatePhone = (text: string) => {
    setPhone(text);
    const phoneRegex = /^[0-9]{10,}$/;
    if (text && !phoneRegex.test(text)) {
      setPhoneError('Please enter a valid phone number (min 10 digits)');
    } else {
      setPhoneError('');
    }
  };

  const validatePassword = (text: string) => {
    setPassword(text);
    if (text && text.length < 8) {
      setPasswordError('Password must be at least 8 characters');
    } else if (text && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(text)) {
      setPasswordError('Password must contain uppercase, lowercase, and number');
    } else {
      setPasswordError('');
    }
  };

  const validateConfirmPassword = (text: string) => {
    setConfirmPassword(text);
    if (text && text !== password) {
      setConfirmError('Passwords do not match');
    } else {
      setConfirmError('');
    }
  };

  const handleSignUp = () => {
    let hasError = false;

    if (!name) {
      setNameError('Name is required');
      hasError = true;
    }
    if (!email) {
      setEmailError('Email is required');
      hasError = true;
    }
    if (!phone) {
      setPhoneError('Phone number is required');
      hasError = true;
    }
    if (!password) {
      setPasswordError('Password is required');
      hasError = true;
    }
    if (!confirmPassword) {
      setConfirmError('Please confirm your password');
      hasError = true;
    }
    
    if (hasError || nameError || emailError || phoneError || passwordError || confirmError) return;
    
    console.log('Sign up:', { name, email, phone, password });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoF}>F</Text>
        </View>
        <Text style={styles.brandText}>
          <Text style={styles.brandRed}>Ferti</Text>
          <Text style={styles.brandGreen}>Terra</Text>
        </Text>
        <Text style={styles.tagline}>You've Got Questions. We've Got Fertility</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Sign up to get started</Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput 
          style={[styles.input, nameError ? styles.inputError : null]} 
          placeholder="John Doe" 
          placeholderTextColor="#B0B0B0"
          autoCapitalize="words"
          value={name}
          onChangeText={validateName}
        />
        {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

        <Text style={styles.label}>Email</Text>
        <TextInput 
          style={[styles.input, emailError ? styles.inputError : null]} 
          placeholder="name@example.com" 
          placeholderTextColor="#B0B0B0"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={validateEmail}
        />
        {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

        <Text style={styles.label}>Phone Number</Text>
        <TextInput 
          style={[styles.input, phoneError ? styles.inputError : null]} 
          placeholder="1234567890" 
          placeholderTextColor="#B0B0B0"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={validatePhone}
        />
        {phoneError ? <Text style={styles.errorText}>{phoneError}</Text> : null}

        <Text style={styles.label}>Password</Text>
        <TextInput 
          style={[styles.input, passwordError ? styles.inputError : null]} 
          placeholder="Enter your password" 
          placeholderTextColor="#B0B0B0"
          secureTextEntry
          value={password}
          onChangeText={validatePassword}
        />
        {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

        <Text style={styles.label}>Confirm Password</Text>
        <TextInput 
          style={[styles.input, confirmError ? styles.inputError : null]} 
          placeholder="Confirm your password" 
          placeholderTextColor="#B0B0B0"
          secureTextEntry
          value={confirmPassword}
          onChangeText={validateConfirmPassword}
        />
        {confirmError ? <Text style={styles.errorText}>{confirmError}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleSignUp}>
          <Text style={styles.buttonText}>Sign up</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Already have an account? <Text style={styles.link} onPress={() => navigation.navigate('Login' as never)}>Sign in</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  contentContainer: { flexGrow: 1 },
  logoContainer: { alignItems: 'center', paddingTop: 60, paddingBottom: 40 },
  logoCircle: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#E63946', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  logoF: { color: '#FFFFFF', fontSize: 36, fontWeight: 'bold' },
  brandText: { fontSize: 32, fontWeight: 'bold', marginBottom: 8 },
  brandRed: { color: '#E63946' },
  brandGreen: { color: '#2A9D8F' },
  tagline: { fontSize: 13, color: '#2A9D8F', textAlign: 'center' },
  formContainer: { paddingHorizontal: 24 },
  title: { fontSize: 36, fontWeight: 'bold', marginBottom: 8, color: '#1A1A1A' },
  subtitle: { fontSize: 16, color: '#7A7A7A', marginBottom: 32 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: '#1A1A1A' },
  input: { 
    backgroundColor: '#FFFFFF', 
    borderWidth: 1, 
    borderColor: '#E0E0E0', 
    borderRadius: 12, 
    padding: 16, 
    fontSize: 16, 
    marginBottom: 8,
    color: '#1A1A1A'
  },
  inputError: { borderColor: '#E63946' },
  errorText: { color: '#E63946', fontSize: 12, marginBottom: 12, marginTop: -4 },
  button: { 
    backgroundColor: '#E63946', 
    padding: 18, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 12 
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  footer: { textAlign: 'center', marginTop: 24, marginBottom: 24, color: '#7A7A7A', fontSize: 15 },
  link: { color: '#E63946', fontWeight: '600' },
});
