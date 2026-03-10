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
import LearnScreen from './src/features/learn/LearnScreen';
import CommunityScreen from './src/features/community/CommunityScreen';
import SettingsScreen from './src/features/profile/SettingsScreen';
import DailyLogScreen from './src/features/tracking/DailyLogScreen';
import LogHistoryScreen from './src/features/tracking/LogHistoryScreen';
import CycleHistoryScreen from './src/features/tracking/CycleHistoryScreen';
import CycleSettingsScreen from './src/features/tracking/CycleSettingsScreen';
import ManageProfilesScreen from './src/features/tracking/ManageProfilesScreen';
import ForgotPasswordScreen from './src/features/auth/ForgotPasswordScreen';
import ProfileEditScreen from './src/features/profile/ProfileEditScreen';
import CourseDetailScreen from './src/features/learn/CourseDetailScreen';
import ArticleLibraryScreen from './src/features/learn/ArticleLibraryScreen';
import VideoTutorialsScreen from './src/features/learn/VideoTutorialsScreen';
import FAQScreen from './src/features/learn/FAQScreen';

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
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const hasCompletedOnboarding = await AsyncStorage.getItem('hasCompletedOnboarding');
      const token = await AsyncStorage.getItem('authToken');
      
      if (token && token.length > 10) {
        setIsAuthenticated(true);
        setCurrentScreen('today');
      } else if (hasCompletedOnboarding === 'true') {
        setTimeout(() => {
          setCurrentScreen('login');
        }, 3000);
      } else {
        await AsyncStorage.removeItem('authToken');
        setTimeout(() => {
          setCurrentScreen('onboarding');
        }, 3000);
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setTimeout(() => {
        setCurrentScreen('onboarding');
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
    setAuth: async (value: boolean) => {
      setIsAuthenticated(value);
      if (!value) {
        await AsyncStorage.removeItem('authToken');
        setCurrentScreen('onboarding');
      }
    },
    login: async (token: string) => {
      await AsyncStorage.setItem('authToken', token);
      setIsAuthenticated(true);
      setCurrentScreen('today');
    },
  };

  const mainScreens = ['today', 'tracking', 'community', 'learn', 'settings'];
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
      case 'community': return <CommunityScreen navigation={navigation} />;
      case 'learn': return <LearnScreen navigation={navigation} />;
      case 'CourseDetail': return <CourseDetailScreen route={route} navigation={navigation} />;
      case 'ArticleLibrary': return <ArticleLibraryScreen navigation={navigation} />;
      case 'VideoTutorials': return <VideoTutorialsScreen navigation={navigation} />;
      case 'FAQ': return <FAQScreen navigation={navigation} />;
      case 'settings': return <SettingsScreen navigation={navigation} />;
      case 'profileEdit': return <ProfileEditScreen navigation={navigation} />;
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
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('community')}>
            <Ionicons name="people" size={24} color={currentScreen === 'community' ? '#2A9D8F' : colors.textSecondary} />
            <Text style={[styles.navLabel, { color: colors.textSecondary }, currentScreen === 'community' && styles.navLabelActive]}>Community</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('learn')}>
            <Ionicons name="book" size={24} color={currentScreen === 'learn' ? '#2A9D8F' : colors.textSecondary} />
            <Text style={[styles.navLabel, { color: colors.textSecondary }, currentScreen === 'learn' && styles.navLabelActive]}>Learn</Text>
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
