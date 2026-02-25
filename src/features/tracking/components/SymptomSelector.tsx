import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const symptoms = [
  { id: 'cramps', label: 'Cramps', icon: '🤕' },
  { id: 'headache', label: 'Headache', icon: '🤯' },
  { id: 'bloating', label: 'Bloating', icon: '🎈' },
  { id: 'acne', label: 'Acne', icon: '😣' },
  { id: 'tender', label: 'Tender Breasts', icon: '💢' },
  { id: 'fatigue', label: 'Fatigue', icon: '😴' },
];

export default function SymptomSelector({ selected = [], onSelect }: any) {
  const toggleSymptom = (id: string) => {
    if (selected.includes(id)) {
      onSelect(selected.filter((s: string) => s !== id));
    } else {
      onSelect([...selected, id]);
    }
  };

  return (
    <View style={styles.container}>
      {symptoms.map((symptom) => (
        <TouchableOpacity
          key={symptom.id}
          style={[styles.item, selected.includes(symptom.id) && styles.selected]}
          onPress={() => toggleSymptom(symptom.id)}
        >
          <Text style={styles.icon}>{symptom.icon}</Text>
          <Text style={styles.label}>{symptom.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  item: { backgroundColor: '#F8F9FA', borderRadius: 12, padding: 12, alignItems: 'center', width: '30%', borderWidth: 2, borderColor: 'transparent' },
  selected: { backgroundColor: '#FFE5E7', borderColor: '#E63946' },
  icon: { fontSize: 24, marginBottom: 4 },
  label: { fontSize: 12, color: '#1A1A1A', textAlign: 'center' },
});
