import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Platform } from 'react-native';

export default function SplashScreen({ navigation }: any) {
  const logoScale = useRef(new Animated.Value(0)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;
  const brandOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const useDriver = Platform.OS !== 'web';
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, { toValue: 1, tension: 50, friction: 7, useNativeDriver: useDriver }),
        Animated.timing(logoRotate, { toValue: 1, duration: 800, useNativeDriver: useDriver }),
      ]),
      Animated.timing(brandOpacity, { toValue: 1, duration: 500, useNativeDriver: useDriver }),
      Animated.timing(taglineOpacity, { toValue: 1, duration: 500, useNativeDriver: useDriver }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.navigate('onboarding');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const rotateY = logoRotate.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logo, { transform: [{ scale: logoScale }, { perspective: 1000 }, { rotateY }] }]}>
        <Text style={styles.logoText}>F</Text>
      </Animated.View>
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
  logo: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#E63946', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  logoText: { color: '#FFFFFF', fontSize: 40, fontWeight: 'bold' },
  brandText: { fontSize: 36, fontWeight: 'bold', marginBottom: 8 },
  brandRed: { color: '#E63946' },
  brandGreen: { color: '#2A9D8F' },
  tagline: { fontSize: 14, color: '#2A9D8F', textAlign: 'center', paddingHorizontal: 40 },
});
