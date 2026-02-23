import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function PhoneLoginScreen() {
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
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to your FertiTerra account</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput 
          style={styles.input} 
          placeholder="name@example.com" 
          placeholderTextColor="#B0B0B0"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Enter your password" 
          placeholderTextColor="#B0B0B0"
          secureTextEntry
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Sign in</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Don't have an account? <Text style={styles.link}>Sign up</Text>
        </Text>
        <Text style={styles.backLink}>← Back to Home</Text>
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
    marginBottom: 20,
    color: '#1A1A1A'
  },
  button: { 
    backgroundColor: '#E63946', 
    padding: 18, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 12 
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  footer: { textAlign: 'center', marginTop: 24, color: '#7A7A7A', fontSize: 15 },
  link: { color: '#E63946', fontWeight: '600' },
  backLink: { textAlign: 'center', marginTop: 16, color: '#B0B0B0', fontSize: 15 },
});
