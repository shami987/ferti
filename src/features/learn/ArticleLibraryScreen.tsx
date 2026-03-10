import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

interface ArticleLibraryScreenProps {
  navigation: any;
}

export default function ArticleLibraryScreen({ navigation }: ArticleLibraryScreenProps) {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const articles = [
    {
      id: 1,
      title: 'Understanding PCOS',
      category: 'Health Conditions',
      readTime: '8 min',
      excerpt: 'Learn about Polycystic Ovary Syndrome and how it affects fertility.'
    },
    {
      id: 2,
      title: 'Healthy Diet for Fertility',
      category: 'Nutrition',
      readTime: '6 min',
      excerpt: 'Discover foods that support reproductive health and fertility.'
    },
    {
      id: 3,
      title: 'Stress Management Tips',
      category: 'Wellness',
      readTime: '5 min',
      excerpt: 'How stress affects your cycle and ways to manage it effectively.'
    },
    {
      id: 4,
      title: 'Exercise and Fertility',
      category: 'Fitness',
      readTime: '7 min',
      excerpt: 'The right amount of exercise for optimal reproductive health.'
    },
    {
      id: 5,
      title: 'Sleep and Hormones',
      category: 'Wellness',
      readTime: '6 min',
      excerpt: 'Why quality sleep is crucial for hormonal balance.'
    },
  ];

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Article Library</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, { color: colors.text, borderColor: colors.border }]}
          placeholder="Search articles..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <TouchableOpacity
              key={article.id}
              style={[styles.articleCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={styles.articleHeader}>
                <Text style={[styles.articleTitle, { color: colors.text }]}>{article.title}</Text>
                <Text style={[styles.articleCategory, { color: '#2A9D8F' }]}>{article.category}</Text>
              </View>
              <Text style={[styles.articleExcerpt, { color: colors.textSecondary }]}>
                {article.excerpt}
              </Text>
              <View style={styles.articleFooter}>
                <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                <Text style={[styles.readTime, { color: colors.textSecondary }]}>
                  {article.readTime}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="search" size={48} color={colors.textSecondary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No articles found</Text>
          </View>
        )}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 0,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  articleCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  articleHeader: {
    marginBottom: 8,
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  articleCategory: {
    fontSize: 12,
    fontWeight: '500',
  },
  articleExcerpt: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  articleFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  readTime: {
    fontSize: 12,
    marginLeft: 4,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 12,
  },
});
