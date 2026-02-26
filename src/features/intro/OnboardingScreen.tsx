import { useMemo, useRef, useState } from 'react';
import { Dimensions, FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

type Slide = {
  id: string;
  title: string;
  description: string;
  accent: string;
  emoji?: string;
  image?: any;
};

type OnboardingProps = {
  navigation: {
    navigate: (screen: string) => void;
    setAuth: (value: boolean) => void;
  };
};

const slides: Slide[] = [
  {
    id: '1',
    title: '',
    description: '',
    accent: '#E63946',
  },
  {
    id: '2',
    title: '',
    description: '',
    accent: '#E63946',
  },
  {
    id: '3',
    title: '',
    description: '',
    accent: '#E63946',
  },
  {
    id: '4',
    title: '',
    description: '',
    accent: '#2A9D8F',
  },
  {
    id: '5',
    title: '',
    description: '',
    accent: '#2A9D8F',
  },
];

export default function OnboardingScreen({ navigation }: OnboardingProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedYear, setSelectedYear] = useState(2006);
  const [selectedMonth, setSelectedMonth] = useState('Feb');
  const [selectedDay, setSelectedDay] = useState(26);
  const [selectedDueYear, setSelectedDueYear] = useState(2026);
  const [cycleRegular, setCycleRegular] = useState<string | null>(null);
  const flatListRef = useRef<FlatList<Slide>>(null);

  const isLastSlide = currentIndex === slides.length - 1;

  const viewabilityConfig = useMemo(
    () => ({
      viewAreaCoveragePercentThreshold: 60,
    }),
    []
  );

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: Array<{ index: number | null }> }) => {
    const visibleIndex = viewableItems[0]?.index;
    if (typeof visibleIndex === 'number') {
      setCurrentIndex(visibleIndex);
    }
  }).current;

  const handleNext = async () => {
    if (isLastSlide) {
      await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
      navigation.setAuth(true);
      navigation.navigate('today');
      return;
    }

    flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
  };

  const handleBack = () => {
    if (currentIndex === 0) {
      return;
    }
    flatListRef.current?.scrollToIndex({ index: currentIndex - 1, animated: true });
  };

  const handleSkip = () => {
    navigation.setAuth(true);
    navigation.navigate('today');
  };

  const handleSignIn = () => {
    navigation.navigate('login');
  };

  const renderSlide: ListRenderItem<Slide> = ({ item }) => (
    <View style={styles.slide}>
      {item.id === '1' ? (
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Welcome</Text>
          <Text style={styles.welcomeDescription}>
            Period prediction, birth control, ovulation and pregnancy tracking within one app.{"\n"}
            Tailored to meet all your needs.
          </Text>
          
          <View style={styles.welcomeButtons}>
            <TouchableOpacity style={styles.startButton} onPress={handleNext}>
              <Text style={styles.startButtonText}>Let's start</Text>
              <Text style={styles.startButtonSubtext}>I'm a new member</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
              <Text style={styles.signInButtonText}>Sign in</Text>
              <Text style={styles.signInButtonSubtext}>Account already exists</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : item.id === '2' ? (
        <View style={styles.goalContainer}>
          <Text style={styles.goalTitle}>What's your goal?</Text>
          
          <TouchableOpacity style={styles.goalCard1}>
            <Text style={styles.goalCardText}>Track my{"\n"}Period</Text>
            <Image source={require('../../../assets/callender.png')} style={styles.goalCardImage} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.goalCard2}>
            <Text style={[styles.goalCardText, { color: '#1A1A1A' }]}>Try to{"\n"}Conceive</Text>
            <Image source={require('../../../assets/pregnant-test.png')} style={styles.goalCardImage} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.goalCard2}>
            <Text style={[styles.goalCardText, { color: '#1A1A1A' }]}>Talk with{"\n"}Doctors</Text>
            <Image source={require('../../../assets/doctor.jpg')} style={styles.goalCardImage} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.goalCard2}>
            <Text style={[styles.goalCardText, { color: '#1A1A1A' }]}>Ask{"\n"}AI</Text>
            <Image source={require('../../../assets/ai.png')} style={styles.goalCardImage} />
          </TouchableOpacity>
        </View>
      ) : item.id === '3' ? (
        <View style={styles.birthYearContainer}>
          <Text style={styles.birthYearTitle}>What's your birth year?</Text>
          <Text style={styles.birthYearDescription}>
            Understanding your age helps improve predictions, as cycles change with it.
          </Text>
          
          <ScrollView style={styles.yearList} showsVerticalScrollIndicator={false}>
            {Array.from({ length: 50 }, (_, i) => 2024 - i).map((year) => (
              <TouchableOpacity
                key={year}
                style={[styles.yearItem, selectedYear === year && styles.yearItemSelected]}
                onPress={() => setSelectedYear(year)}
              >
                <Text style={[styles.yearText, selectedYear === year && styles.yearTextSelected]}>{year}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      ) : item.id === '4' ? (
        <View style={styles.dueDateContainer}>
          <Text style={styles.dueDateTitle}>When is your due date?</Text>
          <Text style={styles.dueDateDescription}>
            Select the expected due date. You can edit this later in settings.
          </Text>
          
          <View style={styles.datePickerContainer}>
            <ScrollView style={styles.dateColumn} showsVerticalScrollIndicator={false}>
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, index) => (
                <TouchableOpacity
                  key={month}
                  style={[styles.dateItem, selectedMonth === month && styles.dateItemSelected]}
                  onPress={() => setSelectedMonth(month)}
                >
                  <Text style={[styles.dateText, selectedMonth === month && styles.dateTextSelected]}>{month}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            
            <ScrollView style={styles.dateColumn} showsVerticalScrollIndicator={false}>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                <TouchableOpacity
                  key={day}
                  style={[styles.dateItem, selectedDay === day && styles.dateItemSelected]}
                  onPress={() => setSelectedDay(day)}
                >
                  <Text style={[styles.dateText, selectedDay === day && styles.dateTextSelected]}>{day}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            
            <ScrollView style={styles.dateColumn} showsVerticalScrollIndicator={false}>
              {Array.from({ length: 10 }, (_, i) => 2024 + i).map((year) => (
                <TouchableOpacity
                  key={year}
                  style={[styles.dateItem, selectedDueYear === year && styles.dateItemSelected]}
                  onPress={() => setSelectedDueYear(year)}
                >
                  <Text style={[styles.dateText, selectedDueYear === year && styles.dateTextSelected]}>{year}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          
          <TouchableOpacity style={styles.notSureButton}>
            <Text style={styles.notSureText}>I'm not sure</Text>
          </TouchableOpacity>
        </View>
      ) : item.id === '5' ? (
        <View style={styles.cycleContainer}>
          <Text style={styles.cycleTitle}>Is your menstrual cycle regular?</Text>
          <Text style={styles.cycleDescription}>
            The variation of cycle length is less than 7 days
          </Text>
          
          <View style={styles.cycleImageContainer}>
            <Image source={require('../../../assets/cycle-regular.jpg')} style={styles.cycleImage} resizeMode="contain" />
          </View>
          
          <View style={styles.cycleButtons}>
            <TouchableOpacity 
              style={[styles.cycleButton, cycleRegular === 'yes' && styles.cycleButtonSelected]}
              onPress={() => setCycleRegular('yes')}
            >
              <Text style={styles.cycleButtonText}>Yes</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.cycleButton, cycleRegular === 'no' && styles.cycleButtonSelected]}
              onPress={() => setCycleRegular('no')}
            >
              <Text style={styles.cycleButtonText}>No</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity style={styles.notSureButton}>
            <Text style={styles.notSureText}>I'm not sure</Text>
          </TouchableOpacity>
        </View>
      ) : item.emoji ? (
        <>
          <View style={[styles.visualCard, { borderColor: item.accent }]}>
            <Text style={styles.visualEmoji}>{item.emoji}</Text>
          </View>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </>
      ) : (
        <>
          <View style={styles.visualSpacer} />
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {currentIndex > 0 && (
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      )}
      
      {currentIndex !== 0 && currentIndex < 4 && (
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}

      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />

      <View style={styles.footer}>
        {currentIndex > 1 && (
          <TouchableOpacity style={styles.primaryButtonFull} onPress={handleNext}>
            <Text style={styles.primaryButtonText}>{isLastSlide ? 'Get Started' : 'Next'}</Text>
          </TouchableOpacity>
        )}
        {currentIndex === 1 && (
          <TouchableOpacity style={styles.primaryButtonFull} onPress={handleNext}>
            <Text style={styles.primaryButtonText}>Next</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  backButton: { position: 'absolute', top: 50, left: 20, zIndex: 10, width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  skipButton: { position: 'absolute', top: 50, right: 20, zIndex: 10, padding: 10 },
  skipText: { color: '#6C757D', fontSize: 16, fontWeight: '600' },
  slide: {
    width,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  visualCard: {
    width: 132,
    height: 132,
    borderRadius: 24,
    borderWidth: 2,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 34,
  },
  visualSpacer: {
    height: 166,
    marginBottom: 34,
  },
  visualEmoji: {
    fontSize: 52,
  },
  goalContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 80,
  },
  goalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 30,
  },
  goalCard1: {
    backgroundColor: '#FF4D6D',
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalCard2: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  goalCardText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 28,
  },
  goalCardImage: {
    width: 50,
    height: 50,
  },
  birthYearContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 32,
    paddingTop: 80,
  },
  birthYearTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  birthYearDescription: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 40,
  },
  yearList: {
    flex: 1,
    marginBottom: 20,
  },
  yearItem: {
    backgroundColor: '#F8FAFC',
    paddingVertical: 20,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  yearItemSelected: {
    backgroundColor: '#5B5F7D',
    borderColor: '#5B5F7D',
  },
  yearText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#94A3B8',
  },
  yearTextSelected: {
    color: '#FF4D6D',
  },
  dueDateContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 32,
    paddingTop: 60,
  },
  dueDateTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  dueDateDescription: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 40,
  },
  datePickerContainer: {
    flexDirection: 'row',
    gap: 12,
    flex: 1,
    marginBottom: 20,
  },
  dateColumn: {
    flex: 1,
  },
  dateItem: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    minWidth: 60,
  },
  dateItemSelected: {
    backgroundColor: '#5B5F7D',
    borderRadius: 12,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
  },
  dateTextSelected: {
    color: '#FF4D6D',
    fontWeight: '700',
  },
  notSureButton: {
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  notSureText: {
    fontSize: 16,
    color: '#64748B',
    textDecoration: 'underline',
  },
  cycleContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 32,
    paddingTop: 60,
    alignItems: 'center',
  },
  cycleTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
    textAlign: 'center',
  },
  cycleDescription: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 30,
    textAlign: 'center',
  },
  cycleImageContainer: {
    width: '100%',
    height: 250,
    marginBottom: 40,
  },
  cycleImage: {
    width: '100%',
    height: '100%',
  },
  cycleButtons: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
  },
  cycleButton: {
    backgroundColor: '#3D405B',
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cycleButtonSelected: {
    backgroundColor: '#FF4D6D',
  },
  cycleButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  welcomeContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  welcomeTitle: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  welcomeDescription: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 60,
  },
  welcomeButtons: {
    width: '100%',
    gap: 16,
  },
  startButton: {
    backgroundColor: '#FF4D6D',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  startButtonSubtext: {
    color: '#FFFFFF',
    fontSize: 13,
    marginTop: 2,
  },
  signInButton: {
    backgroundColor: '#5B5F7D',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
  },
  signInButtonText: {
    color: '#B8BFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  signInButtonSubtext: {
    color: '#B8BFFF',
    fontSize: 13,
    marginTop: 2,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 14,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 8,
  },
  footer: { paddingHorizontal: 24, paddingBottom: 40 },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    marginHorizontal: 4,
  },
  activeDot: { backgroundColor: '#FF4D6D', width: 24 },
  inactiveDot: { backgroundColor: '#E2E8F0' },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#334155',
    fontSize: 16,
    fontWeight: '600',
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#FF4D6D',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  primaryButtonFull: {
    backgroundColor: '#FF4D6D',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    width: '100%',
  },
});
