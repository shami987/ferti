import { View, Text, StyleSheet } from 'react-native';
import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function SplashScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      navigation.navigate('Onboarding' as never);
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoCircle}>
        <Text style={styles.logoF}>F</Text>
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
  logoCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#E63946', justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  logoF: { color: '#FFFFFF', fontSize: 48, fontWeight: 'bold' },
  brandText: { fontSize: 40, fontWeight: 'bold', marginBottom: 12 },
  brandRed: { color: '#E63946' },
  brandGreen: { color: '#2A9D8F' },
  tagline: { fontSize: 14, color: '#2A9D8F', textAlign: 'center' },
});
