import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CycleCalendar from './components/CycleCalendar';

export default function CycleSettingsScreen({ navigation }: any) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [cycleLength, setCycleLength] = useState('28');
  const [periodLength, setPeriodLength] = useState('5');
  const [showCalendar, setShowCalendar] = useState(false);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setShowCalendar(false);
  };

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
  };

  const handleSave = async () => {
    if (!selectedDate) {
      Alert.alert('Error', 'Please select your last period start date');
      return;
    }

    const cycleData = {
      lastPeriodDate: selectedDate.toISOString(),
      cycleLength: parseInt(cycleLength),
      periodLength: parseInt(periodLength),
      updatedAt: new Date().toISOString()
    };

    await AsyncStorage.setItem('cycleData', JSON.stringify(cycleData));
    Alert.alert('Success', 'Cycle data saved successfully!');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.title}>Cycle Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.label}>Last Period Start Date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowCalendar(!showCalendar)}
          >
            <Ionicons name="calendar" size={20} color="#E63946" />
            <Text style={[styles.dateButtonText, { color: selectedDate ? '#1A1A1A' : '#6C757D' }]}>
              {selectedDate ? formatDate(selectedDate) : 'Select date'}
            </Text>
          </TouchableOpacity>
          <Text style={styles.hint}>Tap to select the first day of your last period</Text>
        </View>

        {showCalendar && (
          <CycleCalendar
            onDateSelect={handleDateSelect}
            selectedDate={selectedDate || undefined}
            maxDate={new Date()}
          />
        )}

        <View style={styles.card}>
          <Text style={styles.label}>Average Cycle Length (days)</Text>
          <TextInput
            style={styles.input}
            placeholder="28"
            keyboardType="numeric"
            value={cycleLength}
            onChangeText={setCycleLength}
          />
          <Text style={styles.hint}>Usually 21-35 days</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Period Duration (days)</Text>
          <TextInput
            style={styles.input}
            placeholder="5"
            keyboardType="numeric"
            value={periodLength}
            onChangeText={setPeriodLength}
          />
          <Text style={styles.hint}>How many days your period lasts</Text>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, backgroundColor: '#FFFFFF' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  content: { flex: 1, padding: 20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginBottom: 16 },
  label: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 16, fontSize: 16, backgroundColor: '#F8F9FA' },
  hint: { fontSize: 13, color: '#6C757D', marginTop: 8 },
  saveButton: { backgroundColor: '#E63946', padding: 18, borderRadius: 16, alignItems: 'center', marginTop: 20, marginBottom: 20 },
  saveButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  dateButton: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 16, backgroundColor: '#F8F9FA' },
  dateButtonText: { fontSize: 16, marginLeft: 12, flex: 1 },
});
