import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/features/intro/SplashScreen';
import OnboardingScreen from './src/features/intro/OnboardingScreen';
import LoginScreen from './src/features/auth/LoginScreen';
import SignupScreen from './src/features/auth/SignupScreen';
import ForgotPasswordScreen from './src/features/auth/ForgotPasswordScreen';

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
      ) : currentScreen === 'forgotPassword' ? (
        <ForgotPasswordScreen navigation={navigation} />
      ) : (
        <SignupScreen navigation={navigation} />
      )}
    </SafeAreaProvider>
  );
}
//