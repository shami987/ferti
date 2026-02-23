import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import LoginScreen from './src/screens/auth/LoginScreen';
import SignupScreen from './src/screens/auth/SignupScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login');

  const navigation = {
    navigate: (screen: string) => setCurrentScreen(screen)
  };

  return (
    <SafeAreaProvider>
      {currentScreen === 'login' ? (
        <LoginScreen navigation={navigation} />
      ) : (
        <SignupScreen navigation={navigation} />
      )}
    </SafeAreaProvider>
  );
}
