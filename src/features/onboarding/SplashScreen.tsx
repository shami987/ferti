import { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Platform, Image } from 'react-native';

export default function SplashScreen({ navigation }: any) {
  const logoScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const useDriver = Platform.OS !== 'web';
    Animated.spring(logoScale, { toValue: 1, tension: 30, friction: 5, useNativeDriver: useDriver }).start();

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#D9D9D9', justifyContent: 'center', alignItems: 'center' },
  logo: { width: 300, height: 300, resizeMode: 'contain' },
});
