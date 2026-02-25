import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/features/intro/SplashScreen';
import OnboardingScreen from './src/features/intro/OnboardingScreen';
import LoginScreen from './src/features/auth/LoginScreen';
import SignupScreen from './src/features/auth/SignupScreen';
import TrackingScreen from './src/features/tracking/TrackingScreen';
import DailyLogScreen from './src/features/tracking/DailyLogScreen';
import CalendarViewScreen from './src/features/tracking/CalendarViewScreen';
import LogHistoryScreen from './src/features/tracking/LogHistoryScreen';
import CycleHistoryScreen from './src/features/tracking/CycleHistoryScreen';
import ForgotPasswordScreen from './src/features/auth/ForgotPasswordScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [history, setHistory] = useState<string[]>([]);

  const navigation = {
    navigate: (screen: string) => {
      setHistory((prev) => [...prev, currentScreen]);
      setCurrentScreen(screen);
    },
    goBack: () => {
      setHistory((prev) => {
        if (prev.length === 0) {
          setCurrentScreen('tracking');
          return prev;
        }
        const next = [...prev];
        const previousScreen = next.pop() as string;
        setCurrentScreen(previousScreen);
        return next;
      });
    },
  };

  return (
    <SafeAreaProvider>
      {currentScreen === 'splash' ? (
        <SplashScreen navigation={navigation} />
      ) : currentScreen === 'onboarding' ? (
        <OnboardingScreen navigation={navigation} />
      ) : currentScreen === 'login' ? (
        <LoginScreen navigation={navigation} />
      ) : currentScreen === 'Tracking' || currentScreen === 'tracking' ? (
        <TrackingScreen navigation={navigation} />
      ) : currentScreen === 'DailyLog' ? (
        <DailyLogScreen navigation={navigation} />
      ) : currentScreen === 'CalendarView' ? (
        <CalendarViewScreen navigation={navigation} />
      ) : currentScreen === 'LogHistory' ? (
        <LogHistoryScreen navigation={navigation} />
      ) : currentScreen === 'CycleHistory' ? (
        <CycleHistoryScreen navigation={navigation} />
      ) : currentScreen === 'signup' ? (
      ) : currentScreen === 'forgotPassword' ? (
        <ForgotPasswordScreen navigation={navigation} />
      ) : (
        <SignupScreen navigation={navigation} />
      ) : (
        <SplashScreen navigation={navigation} />
      )}
    </SafeAreaProvider>
  );
}
//
