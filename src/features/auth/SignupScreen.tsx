import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function SignupScreen({ navigation }: any) {
  const [step, setStep] = useState(1);

  return (
    <ScrollView style={styles.container}>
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

      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, step >= 1 && styles.progressBarActive]} />
        <View style={[styles.progressBar, step >= 2 && styles.progressBarActive]} />
        <View style={[styles.progressBar, step >= 3 && styles.progressBarActive]} />
      </View>
      <Text style={styles.stepText}>Step {step} of 3</Text>

      <View style={styles.formContainer}>
        <Text style={styles.title}>Account Information</Text>

        <Text style={styles.label}>Full Name *</Text>
        <TextInput style={styles.input} placeholder="Enter your full name" placeholderTextColor="#6C757D" />

        <Text style={styles.label}>Email Address *</Text>
        <TextInput style={styles.input} placeholder="name@example.com" placeholderTextColor="#6C757D" keyboardType="email-address" />

        <Text style={styles.label}>Password *</Text>
        <TextInput style={styles.input} placeholder="At least 6 characters" placeholderTextColor="#6C757D" secureTextEntry={true} />

        <Text style={styles.label}>Confirm Password *</Text>
        <TextInput style={styles.input} placeholder="Confirm your password" placeholderTextColor="#6C757D" secureTextEntry={true} />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Already have an account? <Text style={styles.link} onPress={() => navigation.navigate('login')}>Log in</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  logoContainer: { alignItems: 'center', marginTop: 60, marginBottom: 20 },
  logo: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#E63946', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  logoText: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' },
  brandText: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  brandRed: { color: '#E63946' },
  brandGreen: { color: '#2A9D8F' },
  tagline: { fontSize: 12, color: '#6C757D', textAlign: 'center' },
  progressContainer: { flexDirection: 'row', paddingHorizontal: 24, gap: 8, marginTop: 20 },
  progressBar: { flex: 1, height: 4, backgroundColor: '#E0E0E0', borderRadius: 2 },
  progressBarActive: { backgroundColor: '#E63946' },
  stepText: { textAlign: 'center', color: '#6C757D', fontSize: 14, marginTop: 8, marginBottom: 20 },
  formContainer: { paddingHorizontal: 24, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: '#1A1A1A' },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 16, fontSize: 16, marginBottom: 20 },
  button: { backgroundColor: '#E63946', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  footer: { textAlign: 'center', marginTop: 24, color: '#6C757D' },
  link: { color: '#E63946', fontWeight: '600' },
});
