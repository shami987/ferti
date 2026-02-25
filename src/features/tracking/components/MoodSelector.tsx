import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const moods = [
  { id: 'happy', label: 'Happy', icon: '😊' },
  { id: 'sad', label: 'Sad', icon: '😢' },
  { id: 'anxious', label: 'Anxious', icon: '😰' },
  { id: 'angry', label: 'Angry', icon: '😠' },
  { id: 'calm', label: 'Calm', icon: '😌' },
  { id: 'energetic', label: 'Energetic', icon: '⚡' },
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
          <Text style={styles.icon}>{mood.icon}</Text>
          <Text style={styles.label}>{mood.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  item: { backgroundColor: '#F8F9FA', borderRadius: 12, padding: 12, alignItems: 'center', width: '30%', borderWidth: 2, borderColor: 'transparent' },
  selected: { backgroundColor: '#E5F5F3', borderColor: '#2A9D8F' },
  icon: { fontSize: 24, marginBottom: 4 },
  label: { fontSize: 12, color: '#1A1A1A', textAlign: 'center' },
});
