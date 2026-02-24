import { useMemo, useRef, useState } from 'react';
import { Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { ListRenderItem } from 'react-native';

const { width } = Dimensions.get('window');

type Slide = {
  id: string;
  title: string;
  description: string;
  accent: string;
  emoji?: string;
};

type OnboardingProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

const slides: Slide[] = [
  {
    id: '1',
    title: 'Track Your Cycle',
    description: 'Monitor your cycle and symptoms in one simple daily flow.',
    accent: '#E63946',
  },
  {
    id: '2',
    title: 'AI-Powered Predictions',
    description: 'Get clear predictions for fertile windows and upcoming periods.',
    accent: '#2A9D8F',
    emoji: '\u{1F916}',
  },
  {
    id: '3',
    title: 'Expert Consultations',
    description: 'Connect with fertility specialists when you need support.',
    accent: '#E63946',
    emoji: '\u{1F469}\u200D\u2695\uFE0F',
  },
  {
    id: '4',
    title: 'Community Support',
    description: 'Learn from women sharing real fertility journeys and advice.',
    accent: '#2A9D8F',
    emoji: '\u{1F4AC}',
  },
];

export default function OnboardingScreen({ navigation }: OnboardingProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const handleNext = () => {
    if (isLastSlide) {
      navigation.navigate('login');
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
    navigation.navigate('login');
  };

  const renderSlide: ListRenderItem<Slide> = ({ item }) => (
    <View style={styles.slide}>
      {item.emoji ? (
        <View style={[styles.visualCard, { borderColor: item.accent }]}>
          <Text style={styles.visualEmoji}>{item.emoji}</Text>
        </View>
      ) : (
        <View style={styles.visualSpacer} />
      )}
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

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
        <View style={styles.pagination}>
          {slides.map((slide, index) => (
            <View
              key={slide.id}
              style={[styles.dot, currentIndex === index ? styles.activeDot : styles.inactiveDot]}
            />
          ))}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.secondaryButton, currentIndex === 0 && styles.secondaryButtonDisabled]}
            onPress={handleBack}
            disabled={currentIndex === 0}
          >
            <Text style={[styles.secondaryButtonText, currentIndex === 0 && styles.secondaryButtonTextDisabled]}>
              Back
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
            <Text style={styles.primaryButtonText}>{isLastSlide ? 'Get Started' : 'Next'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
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
  activeDot: { backgroundColor: '#E63946', width: 24 },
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
  secondaryButtonDisabled: {
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
  },
  secondaryButtonText: {
    color: '#334155',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonTextDisabled: {
    color: '#94A3B8',
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#E63946',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
