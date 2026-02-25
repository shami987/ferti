import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function OnboardingScreen() {
  const navigation = useNavigation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Track Your Cycle',
      description: 'Monitor your menstrual cycle and fertility window with ease',
    },
    {
      title: 'AI-Powered Assistance',
      description: 'Get instant answers to your fertility questions with our intelligent AI assistant available 24/7',
    },
    {
      title: 'Connect with Doctors',
      description: 'Book consultations and get expert medical advice from certified fertility specialists',
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigation.navigate('Login' as never);
    }
  };

  const handleSkip = () => {
    navigation.navigate('Login' as never);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.icon} />
        </View>

        <Text style={styles.title}>{slides[currentSlide].title}</Text>
        <Text style={styles.description}>{slides[currentSlide].description}</Text>

        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, currentSlide === index ? styles.activeDot : null]}
            />
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', padding: 24 },
  skipButton: { alignSelf: 'flex-end', padding: 12 },
  skipText: { color: '#E63946', fontSize: 16, fontWeight: '600' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  iconContainer: { marginBottom: 40 },
  icon: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#FFE5E8' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 16, textAlign: 'center' },
  description: { fontSize: 16, color: '#7A7A7A', textAlign: 'center', paddingHorizontal: 32, marginBottom: 40 },
  pagination: { flexDirection: 'row', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E0E0E0' },
  activeDot: { backgroundColor: '#E63946', width: 24 },
  button: { backgroundColor: '#E63946', padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 20 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
