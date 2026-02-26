import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import TrackingCalendar from './components/TrackingCalendar';

export default function CalendarViewScreen({ navigation }: any) {
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());

  const cycleData: Record<number, { period?: boolean; fertile?: boolean; logged?: boolean }> = {
    5: { period: true },
    6: { period: true },
    7: { period: true },
    8: { period: true },
    9: { period: true },
    14: { fertile: true },
    15: { fertile: true },
    16: { fertile: true },
    17: { fertile: true },
    20: { logged: true },
    21: { logged: true },
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.title}>Calendar</Text>
        <View style={{ width: 30 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.monthHeader}>
          <TouchableOpacity style={styles.navButton}>
            <Ionicons name="chevron-back" size={24} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.monthText}>{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</Text>
          <TouchableOpacity style={styles.navButton}>
            <Ionicons name="chevron-forward" size={24} color="#1A1A1A" />
          </TouchableOpacity>
        </View>

        <TrackingCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} cycleData={cycleData} />

        <View style={styles.info}>
          <Text style={styles.infoTitle}>Day {selectedDate}</Text>
          <Text style={styles.infoText}>
            {cycleData[selectedDate]?.period
              ? 'Period Day'
              : cycleData[selectedDate]?.fertile
              ? 'Fertile Window'
              : cycleData[selectedDate]?.logged
              ? 'Data Logged'
              : 'No data logged'}
          </Text>
          <TouchableOpacity style={styles.logButton} onPress={() => navigation.navigate('DailyLog')}>
            <Text style={styles.logButtonText}>Log Today's Data</Text>
          </TouchableOpacity>
        </View>
      </View>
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
  monthHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  navButton: { padding: 8 },
  monthText: { fontSize: 18, fontWeight: '600', color: '#1A1A1A' },
  info: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginTop: 20 },
  infoTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 8 },
  infoText: { fontSize: 14, color: '#6C757D', marginBottom: 16 },
  logButton: { backgroundColor: '#E63946', padding: 14, borderRadius: 12, alignItems: 'center' },
  logButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
