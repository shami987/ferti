import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TrackingCalendar from './components/TrackingCalendar';

export default function CalendarViewScreen({ navigation }: any) {
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const [cycleData, setCycleData] = useState<Record<number, { period?: boolean; fertile?: boolean; logged?: boolean }>>({});
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    loadCycleData();
  }, [currentMonth]);

  const loadCycleData = async () => {
    const data = await AsyncStorage.getItem('cycleData');
    if (data) {
      const { lastPeriodDate, cycleLength = 28, periodLength = 5 } = JSON.parse(data);
      const [day, month, year] = lastPeriodDate.split('/');
      const lastPeriod = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
      
      const newCycleData: Record<number, { period?: boolean; fertile?: boolean; logged?: boolean }> = {};
      
      // Calculate all cycles up to current month
      const startOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
      const endOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
      
      let cycleStart = new Date(lastPeriod);
      
      // Go back to find cycles before the selected month
      while (cycleStart > startOfMonth) {
        cycleStart.setDate(cycleStart.getDate() - cycleLength);
      }
      
      // Mark all cycles in the current month view
      while (cycleStart <= endOfMonth) {
        // Mark period days
        for (let i = 0; i < periodLength; i++) {
          const periodDay = new Date(cycleStart);
          periodDay.setDate(cycleStart.getDate() + i);
          if (periodDay.getMonth() === currentMonth.getMonth() && periodDay.getFullYear() === currentMonth.getFullYear()) {
            newCycleData[periodDay.getDate()] = { period: true };
          }
        }
        
        // Mark fertile window (days 12-16 of cycle)
        for (let i = 11; i <= 15; i++) {
          const fertileDay = new Date(cycleStart);
          fertileDay.setDate(cycleStart.getDate() + i);
          if (fertileDay.getMonth() === currentMonth.getMonth() && fertileDay.getFullYear() === currentMonth.getFullYear()) {
            newCycleData[fertileDay.getDate()] = { fertile: true };
          }
        }
        
        cycleStart.setDate(cycleStart.getDate() + cycleLength);
      }
      
      setCycleData(newCycleData);
    }
  };

  const changeMonth = (direction: number) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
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
          <TouchableOpacity style={styles.navButton} onPress={() => changeMonth(-1)}>
            <Ionicons name="chevron-back" size={24} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.monthText}>{currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</Text>
          <TouchableOpacity style={styles.navButton} onPress={() => changeMonth(1)}>
            <Ionicons name="chevron-forward" size={24} color="#1A1A1A" />
          </TouchableOpacity>
        </View>

        <TrackingCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} cycleData={cycleData} currentMonth={currentMonth} />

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
