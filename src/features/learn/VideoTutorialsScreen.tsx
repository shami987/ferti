import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

interface VideoTutorialsScreenProps {
  navigation: any;
}

export default function VideoTutorialsScreen({ navigation }: VideoTutorialsScreenProps) {
  const { colors } = useTheme();

  const videos = [
    {
      id: 1,
      title: 'Cycle Tracking 101',
      duration: '12:45',
      category: 'Basics',
      thumbnail: '📹'
    },
    {
      id: 2,
      title: 'Ovulation Signs Explained',
      duration: '8:30',
      category: 'Fertility',
      thumbnail: '📹'
    },
    {
      id: 3,
      title: 'Nutrition for Hormonal Balance',
      duration: '15:20',
      category: 'Nutrition',
      thumbnail: '📹'
    },
    {
      id: 4,
      title: 'Stress Management Techniques',
      duration: '10:15',
      category: 'Wellness',
      thumbnail: '📹'
    },
    {
      id: 5,
      title: 'Understanding Your Hormones',
      duration: '14:00',
      category: 'Health',
      thumbnail: '📹'
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Video Tutorials</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {videos.map((video) => (
          <TouchableOpacity
            key={video.id}
            style={[styles.videoCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <View style={styles.thumbnailContainer}>
              <View style={styles.thumbnail}>
                <Ionicons name="play-circle" size={48} color="#2A9D8F" />
              </View>
              <Text style={[styles.duration, { backgroundColor: 'rgba(0,0,0,0.6)' }]}>
                {video.duration}
              </Text>
            </View>
            <View style={styles.videoInfo}>
              <Text style={[styles.videoTitle, { color: colors.text }]}>{video.title}</Text>
              <Text style={[styles.videoCategory, { color: colors.textSecondary }]}>
                {video.category}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  videoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 12,
  },
  thumbnailContainer: {
    position: 'relative',
    marginRight: 12,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#E8F5F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  duration: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  videoInfo: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  videoCategory: {
    fontSize: 12,
  },
});
