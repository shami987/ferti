import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import SymptomSelector from './components/SymptomSelector';
import MoodSelector from './components/MoodSelector';
import TemperatureInput from './components/TemperatureInput';
import DischargeSelector from './components/DischargeSelector';
import LibidoScale from './components/LibidoScale';
import SleepInput from './components/SleepInput';

export default function DailyLogScreen({ navigation }: any) {
  const [symptoms, setSymptoms] = useState([]);
  const [mood, setMood] = useState('');
  const [temperature, setTemperature] = useState('');
  const [discharge, setDischarge] = useState('');
  const [libido, setLibido] = useState(0);
  const [sleep, setSleep] = useState(7);

  const handleSave = () => {
    console.log({ symptoms, mood, temperature, discharge, libido, sleep });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.title}>Daily Log</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How are you feeling?</Text>
          <MoodSelector selected={mood} onSelect={setMood} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Symptoms</Text>
          <SymptomSelector selected={symptoms} onSelect={setSymptoms} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basal Body Temperature</Text>
          <TemperatureInput value={temperature} onChange={setTemperature} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cervical Mucus</Text>
          <DischargeSelector selected={discharge} onSelect={setDischarge} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Libido</Text>
          <LibidoScale selected={libido} onSelect={setLibido} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sleep Duration</Text>
          <SleepInput value={sleep} onChange={setSleep} />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Log</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: { width: 30, height: 30, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  content: { flex: 1, paddingHorizontal: 20 },
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 16 },
  saveButton: { backgroundColor: '#E63946', padding: 16, borderRadius: 12, alignItems: 'center', marginVertical: 32 },
  saveButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
