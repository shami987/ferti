import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Platform, Image } from 'react-native';

export default function SplashScreen({ navigation }: any) {
  const logoScale = useRef(new Animated.Value(0)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;
  const brandOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const useDriver = Platform.OS !== 'web';
    Animated.sequence([
      Animated.spring(logoScale, { toValue: 1, tension: 30, friction: 5, useNativeDriver: useDriver }),
      Animated.timing(brandOpacity, { toValue: 1, duration: 600, useNativeDriver: useDriver }),
      Animated.timing(taglineOpacity, { toValue: 1, duration: 600, useNativeDriver: useDriver }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.navigate('onboarding');
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../../../assets/logos.png')}
        style={[styles.logo, { transform: [{ scale: logoScale }] }]}
      />
      <Animated.Text style={[styles.brandText, { opacity: brandOpacity }]}>
        <Text style={styles.brandRed}>Ferti</Text>
        <Text style={styles.brandGreen}>Terra</Text>
      </Animated.Text>
      <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>You've Got Questions. We've Got Fertility</Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#D9D9D9', justifyContent: 'center', alignItems: 'center' },
  logo: { width: 300, height: 300, marginBottom: 40, resizeMode: 'contain' },
  brandText: { fontSize: 36, fontWeight: 'bold', marginBottom: 8 },
  brandRed: { color: '#E63946' },
  brandGreen: { color: '#2A9D8F' },
  tagline: { fontSize: 14, color: '#2A9D8F', textAlign: 'center', paddingHorizontal: 40 },
});
