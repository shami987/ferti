import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/auth/SplashScreen';
import OnboardingScreen from './src/screens/auth/OnboardingScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import SignupScreen from './src/screens/auth/SignupScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');

  const navigation = {
    navigate: (screen: string) => setCurrentScreen(screen)
  };

  return (
    <SafeAreaProvider>
      {currentScreen === 'splash' ? (
        <SplashScreen navigation={navigation} />
      ) : currentScreen === 'onboarding' ? (
        <OnboardingScreen navigation={navigation} />
      ) : currentScreen === 'login' ? (
        <LoginScreen navigation={navigation} />
      ) : (
        <SignupScreen navigation={navigation} />
      )}
    </SafeAreaProvider>
  );
}
