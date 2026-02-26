import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function TodayScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="settings-outline" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.date}>Feb 26</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.periodCard}>
          <Text style={styles.periodTitle}>Next Period</Text>
          <Text style={styles.periodDays}>3 Days Left</Text>
          <Text style={styles.ovulation}>Next ovulation: 17 days left</Text>
          <TouchableOpacity style={styles.periodButton}>
            <Text style={styles.periodButtonText}>Period Starts</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quickCards}>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardTitle}>Partner Mode</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardTitle}>CYCLE DAY</Text>
            <Text style={styles.cycleDay}>26</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.feelingCard}>
          <Text style={styles.feelingTitle}>How are you feeling today?</Text>
          <Text style={styles.feelingSubtitle}>Tell us more about your body</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A1A' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, backgroundColor: '#E63946' },
  date: { fontSize: 18, fontWeight: '600', color: '#FFFFFF' },
  content: { flex: 1, padding: 20 },
  periodCard: { backgroundColor: '#E63946', borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 20 },
  periodTitle: { fontSize: 16, color: '#FFFFFF', marginBottom: 8 },
  periodDays: { fontSize: 48, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  ovulation: { fontSize: 14, color: '#FFFFFF', opacity: 0.9, marginBottom: 20 },
  periodButton: { backgroundColor: '#FFFFFF', paddingHorizontal: 32, paddingVertical: 12, borderRadius: 25 },
  periodButtonText: { color: '#E63946', fontSize: 16, fontWeight: '600' },
  quickCards: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  card: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, minHeight: 120 },
  cardTitle: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  cycleDay: { fontSize: 36, fontWeight: 'bold', color: '#E63946', marginTop: 8 },
  feelingCard: { backgroundColor: '#2A9D8F', borderRadius: 16, padding: 20 },
  feelingTitle: { fontSize: 18, fontWeight: '600', color: '#FFFFFF', marginBottom: 4 },
  feelingSubtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
});
