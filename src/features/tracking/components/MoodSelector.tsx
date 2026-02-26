import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

const moods = [
  { id: 'happy', label: 'Happy', icon: 'smile' },
  { id: 'sad', label: 'Sad', icon: 'frown' },
  { id: 'anxious', label: 'Anxious', icon: 'alert-circle' },
  { id: 'angry', label: 'Angry', icon: 'slash' },
  { id: 'calm', label: 'Calm', icon: 'circle' },
  { id: 'energetic', label: 'Energetic', icon: 'zap' },
];

export default function MoodSelector({ selected, onSelect }: any) {
  return (
    <View style={styles.container}>
      {moods.map((mood) => (
        <TouchableOpacity
          key={mood.id}
          style={[styles.item, selected === mood.id && styles.selected]}
          onPress={() => onSelect(mood.id)}
        >
          <View style={styles.iconBadge}>
            <Feather name={mood.icon as any} size={18} color={selected === mood.id ? '#2A9D8F' : '#6C757D'} />
          </View>
          <Text style={styles.label}>{mood.label}</Text>
        </TouchableOpacity>
      ))}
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
  selected: { backgroundColor: '#E5F5F3', borderColor: '#2A9D8F' },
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
