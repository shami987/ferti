import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

interface CourseDetailScreenProps {
  route: any;
  navigation: any;
}

export default function CourseDetailScreen({ route, navigation }: CourseDetailScreenProps) {
  const { colors } = useTheme();
  const { course } = route.params;

  const courseContent: { [key: number]: { sections: Array<{ title: string; content: string }> } } = {
    1: {
      sections: [
        {
          title: 'What is the Menstrual Cycle?',
          content: 'The menstrual cycle is a monthly process that prepares your body for pregnancy. It typically lasts 28 days but can range from 21 to 35 days.'
        },
        {
          title: 'The Four Phases',
          content: '1. Menstruation (Days 1-5): Shedding of uterine lining\n2. Follicular Phase (Days 1-13): Estrogen rises, follicles develop\n3. Ovulation (Day 14): Release of egg\n4. Luteal Phase (Days 15-28): Progesterone rises, body prepares for pregnancy'
        },
        {
          title: 'Tracking Your Cycle',
          content: 'Keep track of your cycle by noting the first day of your period. This helps predict ovulation and understand your body better.'
        }
      ]
    },
    2: {
      sections: [
        {
          title: 'What are Fertility Awareness Methods?',
          content: 'Fertility awareness methods (FAM) are natural ways to track your fertile window based on body signs and cycle patterns.'
        },
        {
          title: 'Key Indicators',
          content: '• Basal Body Temperature: Rises slightly after ovulation\n• Cervical Mucus: Changes consistency during fertile window\n• Calendar Method: Tracking cycle length patterns'
        },
        {
          title: 'Accuracy',
          content: 'When used correctly, FAM can be 95-99% effective for family planning. Consistency and proper tracking are essential.'
        }
      ]
    },
    3: {
      sections: [
        {
          title: 'Reproductive System Overview',
          content: 'The female reproductive system includes the ovaries, fallopian tubes, uterus, cervix, and vagina. Each part plays a crucial role in reproduction and health.'
        },
        {
          title: 'Common Health Concerns',
          content: '• PCOS: Polycystic Ovary Syndrome affects hormone levels\n• Endometriosis: Tissue grows outside the uterus\n• Fibroids: Non-cancerous growths in the uterus'
        },
        {
          title: 'When to See a Doctor',
          content: 'Seek medical advice for irregular periods, severe pain, or fertility concerns. Regular check-ups are important for reproductive health.'
        }
      ]
    },
    4: {
      sections: [
        {
          title: 'Nutrients for Fertility',
          content: 'Key nutrients include folate, iron, zinc, and omega-3 fatty acids. These support hormone balance and reproductive health.'
        },
        {
          title: 'Foods to Include',
          content: '• Leafy greens: Rich in folate\n• Fatty fish: High in omega-3s\n• Nuts and seeds: Contain zinc and selenium\n• Whole grains: Provide B vitamins'
        },
        {
          title: 'Lifestyle Tips',
          content: 'Maintain a healthy weight, exercise regularly, manage stress, and limit caffeine and alcohol for optimal fertility.'
        }
      ]
    }
  };

  const content = courseContent[course.id];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>{course.title}</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.courseHeader, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.courseIconLarge}>
            <Ionicons name={course.icon} size={40} color="#2A9D8F" />
          </View>
          <Text style={[styles.courseDescription, { color: colors.textSecondary }]}>
            {course.description}
          </Text>
          <View style={styles.courseMeta}>
            <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
            <Text style={[styles.courseDuration, { color: colors.textSecondary }]}>
              {course.duration}
            </Text>
          </View>
        </View>

        <View style={styles.sectionsContainer}>
          {content.sections.map((section, index) => (
            <View key={index} style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
              <Text style={[styles.sectionContent, { color: colors.textSecondary }]}>
                {section.content}
              </Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={[styles.completeButton, { backgroundColor: '#2A9D8F' }]}>
          <Text style={styles.completeButtonText}>Mark as Complete</Text>
        </TouchableOpacity>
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
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  courseHeader: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  courseIconLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  courseDescription: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 24,
  },
  courseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseDuration: {
    fontSize: 14,
    marginLeft: 6,
  },
  sectionsContainer: {
    marginTop: 24,
    marginBottom: 20,
  },
  section: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 14,
    lineHeight: 22,
  },
  completeButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
