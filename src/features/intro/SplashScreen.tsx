import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('onboarding');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>F</Text>
      </View>
      <Text style={styles.brandText}>
        <Text style={styles.brandRed}>Ferti</Text>
        <Text style={styles.brandGreen}>Terra</Text>
      </Text>
      <Text style={styles.tagline}>You've Got Questions. We've Got Fertility</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center' },
  logo: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#E63946', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  logoText: { color: '#FFFFFF', fontSize: 40, fontWeight: 'bold' },
  brandText: { fontSize: 36, fontWeight: 'bold', marginBottom: 8 },
  brandRed: { color: '#E63946' },
  brandGreen: { color: '#2A9D8F' },
  tagline: { fontSize: 14, color: '#2A9D8F', textAlign: 'center', paddingHorizontal: 40 },
});
