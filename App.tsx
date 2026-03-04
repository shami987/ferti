import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import SplashScreen from './src/features/onboarding/SplashScreen';
import OnboardingScreen from './src/features/onboarding/OnboardingScreen';
import LoginScreen from './src/features/auth/LoginScreen';
import SignupScreen from './src/features/auth/SignupScreen';
import OTPVerificationScreen from './src/features/auth/OTPVerificationScreen';
import TodayScreen from './src/features/home/TodayScreen';
import TrackingScreen from './src/features/tracking/TrackingScreen';
import CalendarViewScreen from './src/features/tracking/CalendarViewScreen';
import TelemedicineScreen from './src/features/telemedicine/TelemedicineScreen';
import AIAssistantScreen from './src/features/ai-assistant/AIAssistantScreen';
import SettingsScreen from './src/features/profile/SettingsScreen';
import DailyLogScreen from './src/features/tracking/DailyLogScreen';
import LogHistoryScreen from './src/features/tracking/LogHistoryScreen';
import CycleHistoryScreen from './src/features/tracking/CycleHistoryScreen';
import CycleSettingsScreen from './src/features/tracking/CycleSettingsScreen';
import ManageProfilesScreen from './src/features/tracking/ManageProfilesScreen';
import ForgotPasswordScreen from './src/features/auth/ForgotPasswordScreen';

export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

function AppContent() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [activeTab, setActiveTab] = useState('today');
  const [history, setHistory] = useState<string[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [routeParams, setRouteParams] = useState<any>({});

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    const hasCompleted = await AsyncStorage.getItem('hasCompletedOnboarding');
    if (hasCompleted === 'true') {
      setIsAuthenticated(true);
      setTimeout(() => {
        setCurrentScreen('today');
      }, 3000);
    }
  };

  const navigation = {
    navigate: (screen: string, params?: any) => {
      setHistory((prev) => [...prev, currentScreen]);
      setCurrentScreen(screen);
      if (params) setRouteParams(params);
    },
    goBack: () => {
      setHistory((prev) => {
        if (prev.length === 0) {
          setCurrentScreen('today');
          return prev;
        }
        const next = [...prev];
        const previousScreen = next.pop() as string;
        setCurrentScreen(previousScreen);
        return next;
      });
    },
    setAuth: (value: boolean) => setIsAuthenticated(value),
  };

  const mainScreens = ['today', 'tracking', 'ai', 'telemedicine', 'settings'];
  const showBottomNav = isAuthenticated && mainScreens.includes(currentScreen);

  const renderScreen = () => {
    const route = { params: routeParams };
    switch (currentScreen) {
      case 'splash': return <SplashScreen navigation={navigation} />;
      case 'onboarding': return <OnboardingScreen navigation={navigation} />;
      case 'login': return <LoginScreen navigation={navigation} />;
      case 'signup': return <SignupScreen navigation={navigation} />;
      case 'otpVerification': return <OTPVerificationScreen route={route} navigation={navigation} />;
      case 'forgotPassword': return <ForgotPasswordScreen navigation={navigation} />;
      case 'today': return <TodayScreen navigation={navigation} />;
      case 'tracking': return <TrackingScreen navigation={navigation} />;
      case 'calendar': return <CalendarViewScreen navigation={navigation} />;
      case 'ai': return <AIAssistantScreen navigation={navigation} />;
      case 'telemedicine': return <TelemedicineScreen navigation={navigation} />;
      case 'settings': return <SettingsScreen navigation={navigation} />;
      case 'DailyLog': return <DailyLogScreen navigation={navigation} />;
      case 'LogHistory': return <LogHistoryScreen navigation={navigation} />;
      case 'CycleHistory': return <CycleHistoryScreen navigation={navigation} />;
      case 'CycleSettings': return <CycleSettingsScreen navigation={navigation} />;
      case 'ManageProfiles': return <ManageProfilesScreen navigation={navigation} />;
      default: return <OnboardingScreen navigation={navigation} />;
    }
  };

  return (
    <View style={styles.container}>
      {renderScreen()}
      {showBottomNav && (
        <View style={[styles.bottomNav, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: insets.bottom + 8 }]}>
          <View style={[styles.navPadding, { backgroundColor: colors.background }]} />
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('today')}>
            <Ionicons name="home" size={24} color={currentScreen === 'today' ? '#E63946' : colors.textSecondary} />
            <Text style={[styles.navLabel, { color: colors.textSecondary }, currentScreen === 'today' && styles.navLabelActive]}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('tracking')}>
            <Ionicons name="stats-chart" size={24} color={currentScreen === 'tracking' ? '#E63946' : colors.textSecondary} />
            <Text style={[styles.navLabel, { color: colors.textSecondary }, currentScreen === 'tracking' && styles.navLabelActive]}>Tracking</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('ai')}>
            <Ionicons name="sparkles" size={24} color={currentScreen === 'ai' ? '#2A9D8F' : colors.textSecondary} />
            <Text style={[styles.navLabel, { color: colors.textSecondary }, currentScreen === 'ai' && styles.navLabelActive]}>AI</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('telemedicine')}>
            <Ionicons name="videocam" size={24} color={currentScreen === 'telemedicine' ? '#2A9D8F' : colors.textSecondary} />
            <Text style={[styles.navLabel, { color: colors.textSecondary }, currentScreen === 'telemedicine' && styles.navLabelActive]}>Doctor</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('settings')}>
            <Ionicons name="settings" size={24} color={colors.textSecondary} />
            <Text style={[styles.navLabel, { color: colors.textSecondary }]}>Settings</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    paddingTop: 6,
  },
  navPadding: {
    position: 'absolute',
    bottom: -24,
    left: 0,
    right: 0,
    height: 24,
    backgroundColor: '#F8F9FA',
  },
  navItem: { flex: 1, alignItems: 'center', paddingVertical: 8 },
  navLabel: { fontSize: 11, color: '#6C757D', marginTop: 4 },
  navLabelActive: { color: '#E63946', fontWeight: '600' },
});
