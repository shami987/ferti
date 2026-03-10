import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

interface FAQScreenProps {
  navigation: any;
}

export default function FAQScreen({ navigation }: FAQScreenProps) {
  const { colors } = useTheme();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const faqs = [
    {
      id: 1,
      question: 'How accurate is cycle tracking?',
      answer: 'Cycle tracking can be 95-99% accurate when done consistently. Accuracy depends on regular tracking of your cycle patterns and body signs.'
    },
    {
      id: 2,
      question: 'What is a normal cycle length?',
      answer: 'A normal menstrual cycle typically lasts 21-35 days. Most people have a cycle of about 28 days, but variations are completely normal.'
    },
    {
      id: 3,
      question: 'When is the fertile window?',
      answer: 'The fertile window is typically 5 days before ovulation and the day of ovulation. For a 28-day cycle, this is usually around day 12-16.'
    },
    {
      id: 4,
      question: 'Can I get pregnant during my period?',
      answer: 'While less likely, pregnancy is possible during menstruation, especially if you have a shorter cycle or irregular periods.'
    },
    {
      id: 5,
      question: 'What affects cycle regularity?',
      answer: 'Stress, diet, exercise, sleep, hormonal changes, and certain medications can all affect cycle regularity.'
    },
    {
      id: 6,
      question: 'When should I see a doctor?',
      answer: 'See a doctor if you have irregular periods, severe pain, heavy bleeding, or if you\'re trying to conceive without success.'
    },
  ];

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>FAQ</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {faqs.map((faq) => (
          <TouchableOpacity
            key={faq.id}
            onPress={() => toggleExpand(faq.id)}
            style={[styles.faqCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <View style={styles.questionContainer}>
              <Text style={[styles.question, { color: colors.text }]}>
                {faq.question}
              </Text>
              <Ionicons
                name={expandedId === faq.id ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={colors.textSecondary}
              />
            </View>
            {expandedId === faq.id && (
              <Text style={[styles.answer, { color: colors.textSecondary }]}>
                {faq.answer}
              </Text>
            )}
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
  faqCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  questionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  question: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 12,
  },
  answer: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
});
