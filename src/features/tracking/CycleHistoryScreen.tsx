import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const cycles = [
  { id: 1, startDate: 'Dec 5, 2024', endDate: 'Dec 9, 2024', length: 28, periodDays: 5 },
  { id: 2, startDate: 'Nov 7, 2024', endDate: 'Nov 11, 2024', length: 28, periodDays: 5 },
  { id: 3, startDate: 'Oct 10, 2024', endDate: 'Oct 14, 2024', length: 28, periodDays: 5 },
  { id: 4, startDate: 'Sep 12, 2024', endDate: 'Sep 16, 2024', length: 28, periodDays: 5 },
];

export default function CycleHistoryScreen({ navigation }: any) {
  const avgCycleLength = 28;
  const avgPeriodLength = 5;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.title}>Cycle History</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Your Averages</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{avgCycleLength}</Text>
              <Text style={styles.statLabel}>Cycle Length</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{avgPeriodLength}</Text>
              <Text style={styles.statLabel}>Period Length</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Past Cycles</Text>

        {cycles.map((cycle) => (
          <View key={cycle.id} style={styles.cycleCard}>
            <View style={styles.cycleHeader}>
              <View style={styles.cycleDot} />
              <View style={styles.cycleInfo}>
                <Text style={styles.cycleDate}>{cycle.startDate} - {cycle.endDate}</Text>
                <Text style={styles.cycleMeta}>Cycle: {cycle.length} days • Period: {cycle.periodDays} days</Text>
              </View>
            </View>
            <View style={styles.cycleBar}>
              <View style={[styles.periodBar, { width: `${(cycle.periodDays / cycle.length) * 100}%` }]} />
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: { width: 30, height: 30, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  content: { flex: 1, padding: 20 },
  statsCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginBottom: 24 },
  statsTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 16, textAlign: 'center' },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 32, fontWeight: 'bold', color: '#E63946', marginBottom: 4 },
  statLabel: { fontSize: 13, color: '#6C757D' },
  divider: { width: 1, height: 40, backgroundColor: '#E0E0E0' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A1A', marginBottom: 16 },
  cycleCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12 },
  cycleHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  cycleDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#E63946', marginTop: 4, marginRight: 12 },
  cycleInfo: { flex: 1 },
  cycleDate: { fontSize: 15, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  cycleMeta: { fontSize: 13, color: '#6C757D' },
  cycleBar: { height: 8, backgroundColor: '#F8F9FA', borderRadius: 4, overflow: 'hidden' },
  periodBar: { height: '100%', backgroundColor: '#E63946', borderRadius: 4 },
});
