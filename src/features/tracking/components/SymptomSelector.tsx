import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

const symptoms = [
  { id: 'cramps', label: 'Cramps', icon: 'activity' },
  { id: 'headache', label: 'Headache', icon: 'alert-octagon' },
  { id: 'bloating', label: 'Bloating', icon: 'circle' },
  { id: 'acne', label: 'Acne', icon: 'target' },
  { id: 'tender', label: 'Tender Breasts', icon: 'heart' },
  { id: 'fatigue', label: 'Fatigue', icon: 'moon' },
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
      {symptoms.map((symptom) => {
        const isSelected = selected.includes(symptom.id);
        return (
          <TouchableOpacity
            key={symptom.id}
            style={[styles.item, isSelected && styles.selected]}
            onPress={() => toggleSymptom(symptom.id)}
          >
            <View style={styles.iconBadge}>
              <Feather name={symptom.icon as any} size={18} color={isSelected ? '#E63946' : '#6C757D'} />
            </View>
            <Text style={styles.label}>{symptom.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  item: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    width: '30%',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: { backgroundColor: '#FFE5E7', borderColor: '#E63946' },
  iconBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  label: { fontSize: 12, color: '#1A1A1A', textAlign: 'center' },
});
