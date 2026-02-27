import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TrackingScreen({ navigation }: any) {
  const [currentDay, setCurrentDay] = useState(1);
  const [cycleLength, setCycleLength] = useState(28);
  const [nextPeriod, setNextPeriod] = useState(0);
  const [isFertile, setIsFertile] = useState(false);

  useEffect(() => {
    loadCycleData();
  }, []);

  const loadCycleData = async () => {
    const data = await AsyncStorage.getItem('cycleData');
    if (data) {
      const { lastPeriodDate, cycleLength: length } = JSON.parse(data);
      const [day, month, year] = lastPeriodDate.split('/');
      const lastPeriod = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
      const today = new Date();
      const daysSinceLastPeriod = Math.floor((today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24));
      
      const day_in_cycle = (daysSinceLastPeriod % length) + 1;
      const days_until_next = length - (daysSinceLastPeriod % length);
      
      setCurrentDay(day_in_cycle);
      setCycleLength(length);
      setNextPeriod(days_until_next);
      setIsFertile(day_in_cycle >= 12 && day_in_cycle <= 16);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello!</Text>
        <Text style={styles.title}>Cycle Tracking</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.cycleCard}>
          <View style={styles.cycleInfo}>
            <Text style={styles.cycleDay}>Day {currentDay}</Text>
            <Text style={styles.cycleLabel}>of your cycle</Text>
          </View>
          <View style={styles.cycleProgress}>
            <View style={[styles.progressBar, { width: `${(currentDay / cycleLength) * 100}%` }]} />
          </View>
          <Text style={styles.nextPeriod}>Next period in {nextPeriod} days</Text>
        </View>

        <View style={styles.fertileCard}>
          <View style={styles.fertileInfo}>
            <Text style={styles.fertileTitle}>{isFertile ? 'Fertile Window' : 'Not Fertile'}</Text>
            <Text style={styles.fertileText}>
              {isFertile ? "You're in your fertile window today" : "You're not in your fertile window"}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.settingsCard} onPress={() => navigation.navigate('ManageProfiles')}>
          <View style={styles.settingsIcon}>
            <Ionicons name="people-outline" size={24} color="#9D4EDD" />
          </View>
          <View style={styles.settingsContent}>
            <Text style={styles.settingsTitle}>Track Friend's Cycle</Text>
            <Text style={styles.settingsText}>Add and monitor multiple cycles</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#6C757D" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingsCard} onPress={() => navigation.navigate('CycleSettings')}>
          <View style={styles.settingsIcon}>
            <Ionicons name="settings-outline" size={24} color="#4F46E5" />
          </View>
          <View style={styles.settingsContent}>
            <Text style={styles.settingsTitle}>Update Cycle Data</Text>
            <Text style={styles.settingsText}>Change your period start date</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#6C757D" />
        </TouchableOpacity>

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('DailyLog')}>
            <View style={styles.actionIconBadge}>
              <Ionicons name="create-outline" size={24} color="#E63946" />
            </View>
            <Text style={styles.actionText}>Daily Log</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('calendar')}>
            <View style={styles.actionIconBadge}>
              <Ionicons name="calendar-outline" size={24} color="#2A9D8F" />
            </View>
            <Text style={styles.actionText}>Calendar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>

          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('LogHistory')}>
            <View style={styles.menuIcon}>
              <Ionicons name="stats-chart-outline" size={22} color="#4F46E5" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Log History</Text>
              <Text style={styles.menuSubtitle}>View your daily logs</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color="#6C757D" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('CycleHistory')}>
            <View style={styles.menuIcon}>
              <MaterialCommunityIcons name="chart-timeline-variant" size={22} color="#E63946" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Cycle History</Text>
              <Text style={styles.menuSubtitle}>Track your cycle patterns</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color="#6C757D" />
          </TouchableOpacity>
        </View>

        <View style={styles.insights}>
          <View style={styles.insightsHeader}>
            <Ionicons name="bulb-outline" size={18} color="#B7791F" />
            <Text style={styles.insightsTitle}>Insights</Text>
          </View>
          <Text style={styles.insightsText}>
            Your average cycle length is 28 days. You're most fertile between days 12-16.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  greeting: { fontSize: 16, color: '#6C757D', marginBottom: 4 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A' },
  content: { flex: 1, padding: 20 },
  cycleCard: { backgroundColor: '#E63946', borderRadius: 20, padding: 24, marginBottom: 16 },
  cycleInfo: { alignItems: 'center', marginBottom: 20 },
  cycleDay: { fontSize: 48, fontWeight: 'bold', color: '#FFFFFF' },
  cycleLabel: { fontSize: 16, color: '#FFFFFF', opacity: 0.9 },
  cycleProgress: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 4,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressBar: { height: '100%', backgroundColor: '#FFFFFF', borderRadius: 4 },
  nextPeriod: { fontSize: 14, color: '#FFFFFF', textAlign: 'center', opacity: 0.9 },
  fertileCard: { backgroundColor: '#E5F5F3', borderRadius: 16, padding: 16, marginBottom: 16 },
  fertileInfo: { flex: 1 },
  fertileTitle: { fontSize: 16, fontWeight: '600', color: '#2A9D8F', marginBottom: 2 },
  fertileText: { fontSize: 13, color: '#2A9D8F' },
  settingsCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  settingsIcon: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#F8F9FA', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  settingsContent: { flex: 1 },
  settingsTitle: { fontSize: 15, fontWeight: '600', color: '#1A1A1A', marginBottom: 2 },
  settingsText: { fontSize: 13, color: '#6C757D' },
  quickActions: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  actionButton: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, alignItems: 'center' },
  actionIconBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  actionText: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A1A', marginBottom: 12 },
  menuItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuContent: { flex: 1 },
  menuTitle: { fontSize: 15, fontWeight: '600', color: '#1A1A1A', marginBottom: 2 },
  menuSubtitle: { fontSize: 13, color: '#6C757D' },
  insights: { backgroundColor: '#FFF9E6', borderRadius: 16, padding: 16, marginBottom: 20 },
  insightsHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  insightsTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
  insightsText: { fontSize: 14, color: '#6C757D', lineHeight: 20 },
});
