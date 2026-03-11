import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

interface LearnScreenProps {
  navigation: any;
}

export default function LearnScreen({ navigation }: LearnScreenProps) {
  const { colors } = useTheme();

  const courses = [
    {
      id: 1,
      title: 'Understanding Your Menstrual Cycle',
      description: 'Learn the basics of menstrual health and cycle tracking',
      duration: '30 min',
      icon: 'calendar-outline',
    },
    {
      id: 2,
      title: 'Fertility Awareness Methods',
      description: 'Natural family planning and fertility tracking techniques',
      duration: '45 min',
      icon: 'heart-outline',
    },
    {
      id: 3,
      title: 'Reproductive Health Basics',
      description: 'Essential knowledge about women\'s reproductive health',
      duration: '25 min',
      icon: 'medical-outline',
    },
    {
      id: 4,
      title: 'Nutrition for Fertility',
      description: 'How diet affects your reproductive health',
      duration: '35 min',
      icon: 'nutrition-outline',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Learn</Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          Educational courses and resources
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Courses</Text>
          
          {courses.map((course) => (
            <TouchableOpacity
              key={course.id}
              onPress={() => navigation.navigate('CourseDetail', { course })}
              style={[styles.courseCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={styles.courseIcon}>
                <Ionicons name={course.icon as any} size={24} color="#2A9D8F" />
              </View>
              <View style={styles.courseContent}>
                <Text style={[styles.courseTitle, { color: colors.text }]}>{course.title}</Text>
                <Text style={[styles.courseDescription, { color: colors.textSecondary }]}>
                  {course.description}
                </Text>
                <View style={styles.courseMeta}>
                  <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                  <Text style={[styles.courseDuration, { color: colors.textSecondary }]}>
                    {course.duration}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Resources</Text>
          
          <TouchableOpacity 
            onPress={() => navigation.navigate('ArticleLibrary')}
            style={[styles.resourceCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Ionicons name="library-outline" size={20} color="#E63946" />
            <Text style={[styles.resourceText, { color: colors.text }]}>Article Library</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => navigation.navigate('VideoTutorials')}
            style={[styles.resourceCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Ionicons name="play-circle-outline" size={20} color="#E63946" />
            <Text style={[styles.resourceText, { color: colors.text }]}>Video Tutorials</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => navigation.navigate('FAQ')}
            style={[styles.resourceCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Ionicons name="help-circle-outline" size={20} color="#E63946" />
            <Text style={[styles.resourceText, { color: colors.text }]}>FAQ</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  courseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  courseIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E8F5F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  courseContent: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  courseDescription: {
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  courseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseDuration: {
    fontSize: 12,
    marginLeft: 4,
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
  },
  resourceText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
  },
});