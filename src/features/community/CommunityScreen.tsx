import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

interface CommunityScreenProps {
  navigation: any;
}

export default function CommunityScreen({ navigation }: CommunityScreenProps) {
  const { colors } = useTheme();

  const discussions = [
    {
      id: 1,
      title: 'First time tracking - any tips?',
      author: 'Sarah M.',
      replies: 12,
      time: '2h ago',
      category: 'Getting Started',
    },
    {
      id: 2,
      title: 'Irregular cycles after stopping birth control',
      author: 'Emma K.',
      replies: 8,
      time: '4h ago',
      category: 'Cycle Health',
    },
    {
      id: 3,
      title: 'Success story: Conceived after 6 months!',
      author: 'Lisa R.',
      replies: 24,
      time: '6h ago',
      category: 'Success Stories',
    },
  ];

  const categories = [
    { name: 'Getting Started', icon: 'help-circle-outline', color: '#E63946' },
    { name: 'Cycle Health', icon: 'heart-outline', color: '#2A9D8F' },
    { name: 'TTC Journey', icon: 'baby-outline', color: '#F77F00' },
    { name: 'Success Stories', icon: 'trophy-outline', color: '#6F2DBD' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Community</Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          Connect with others on their fertility journey
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Categories</Text>
          <View style={styles.categoriesGrid}>
            {categories.map((category, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.categoryCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              >
                <View style={[styles.categoryIcon, { backgroundColor: `${category.color}15` }]}>
                  <Ionicons name={category.icon as any} size={24} color={category.color} />
                </View>
                <Text style={[styles.categoryName, { color: colors.text }]}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Discussions</Text>
            <TouchableOpacity>
              <Text style={[styles.seeAllText, { color: '#2A9D8F' }]}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {discussions.map((discussion) => (
            <TouchableOpacity
              key={discussion.id}
              style={[styles.discussionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={styles.discussionHeader}>
                <Text style={[styles.discussionTitle, { color: colors.text }]}>{discussion.title}</Text>
                <Text style={[styles.discussionCategory, { color: '#2A9D8F' }]}>{discussion.category}</Text>
              </View>
              <View style={styles.discussionMeta}>
                <Text style={[styles.discussionAuthor, { color: colors.textSecondary }]}>
                  by {discussion.author}
                </Text>
                <View style={styles.discussionStats}>
                  <Ionicons name="chatbubble-outline" size={14} color={colors.textSecondary} />
                  <Text style={[styles.discussionReplies, { color: colors.textSecondary }]}>
                    {discussion.replies}
                  </Text>
                  <Text style={[styles.discussionTime, { color: colors.textSecondary }]}>
                    • {discussion.time}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          
          <TouchableOpacity style={[styles.actionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="add-circle-outline" size={20} color="#E63946" />
            <Text style={[styles.actionText, { color: colors.text }]}>Start a Discussion</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="people-outline" size={20} color="#E63946" />
            <Text style={[styles.actionText, { color: colors.text }]}>Find Support Groups</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="notifications-outline" size={20} color="#E63946" />
            <Text style={[styles.actionText, { color: colors.text }]}>Notification Settings</Text>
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '500',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    alignItems: 'center',
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  discussionCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  discussionHeader: {
    marginBottom: 8,
  },
  discussionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  discussionCategory: {
    fontSize: 12,
    fontWeight: '500',
  },
  discussionMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  discussionAuthor: {
    fontSize: 14,
  },
  discussionStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  discussionReplies: {
    fontSize: 12,
    marginLeft: 4,
  },
  discussionTime: {
    fontSize: 12,
    marginLeft: 4,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
  },
});