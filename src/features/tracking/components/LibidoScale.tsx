import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const levels = [
  { id: 1, label: 'Low', icon: '🌙' },
  { id: 2, label: 'Medium', icon: '☀️' },
  { id: 3, label: 'High', icon: '🔥' },
];

export default function LibidoScale({ selected, onSelect }: any) {
  return (
    <View style={styles.container}>
      {levels.map((level) => (
        <TouchableOpacity
          key={level.id}
          style={[styles.item, selected === level.id && styles.selected]}
          onPress={() => onSelect(level.id)}
        >
          <Text style={styles.icon}>{level.icon}</Text>
          <Text style={styles.label}>{level.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 12, justifyContent: 'space-between' },
  item: { flex: 1, backgroundColor: '#F8F9FA', borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 2, borderColor: 'transparent' },
  selected: { backgroundColor: '#FFE5E7', borderColor: '#E63946' },
  icon: { fontSize: 28, marginBottom: 8 },
  label: { fontSize: 14, color: '#1A1A1A', fontWeight: '600' },
});
