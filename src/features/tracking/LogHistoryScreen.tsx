import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const logs = [
  { date: 'Today', day: 'Dec 25', symptoms: ['Cramps', 'Fatigue'], mood: '??', temp: '36.7°C' },
  { date: 'Yesterday', day: 'Dec 24', symptoms: ['Headache'], mood: '??', temp: '36.5°C' },
  { date: '2 days ago', day: 'Dec 23', symptoms: ['Bloating', 'Acne'], mood: '??', temp: '36.6°C' },
  { date: '3 days ago', day: 'Dec 22', symptoms: [], mood: '??', temp: '36.4°C' },
  { date: '4 days ago', day: 'Dec 21', symptoms: ['Tender Breasts'], mood: '??', temp: '36.8°C' },
];

export default function LogHistoryScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.title}>Log History</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {logs.map((log, index) => (
          <View key={index} style={styles.logCard}>
            <View style={styles.logHeader}>
              <View>
                <Text style={styles.logDate}>{log.date}</Text>
                <Text style={styles.logDay}>{log.day}</Text>
              </View>
              <Text style={styles.mood}>{log.mood}</Text>
            </View>

            <View style={styles.logDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Temperature:</Text>
                <Text style={styles.detailValue}>{log.temp}</Text>
              </View>

              {log.symptoms.length > 0 && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Symptoms:</Text>
                  <View style={styles.symptoms}>
                    {log.symptoms.map((symptom, i) => (
                      <View key={i} style={styles.symptomTag}>
                        <Text style={styles.symptomText}>{symptom}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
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
  logCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12 },
  logHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  logDate: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
  logDay: { fontSize: 13, color: '#6C757D', marginTop: 2 },
  mood: { fontSize: 32 },
  logDetails: { gap: 12 },
  detailRow: { flexDirection: 'row', alignItems: 'flex-start' },
  detailLabel: { fontSize: 14, color: '#6C757D', width: 100 },
  detailValue: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' },
  symptoms: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  symptomTag: { backgroundColor: '#FFE5E7', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  symptomText: { fontSize: 12, color: '#E63946', fontWeight: '500' },
});
