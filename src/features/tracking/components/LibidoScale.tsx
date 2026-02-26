import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const levels = [
  { id: 1, label: 'Low', icon: 'weather-night' },
  { id: 2, label: 'Medium', icon: 'weather-partly-cloudy' },
  { id: 3, label: 'High', icon: 'fire' },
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
          <View style={styles.iconBadge}>
            <MaterialCommunityIcons
              name={level.icon as any}
              size={20}
              color={selected === level.id ? '#E63946' : '#6C757D'}
            />
          </View>
          <Text style={styles.label}>{level.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 12, justifyContent: 'space-between' },
  item: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: { backgroundColor: '#FFE5E7', borderColor: '#E63946' },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  label: { fontSize: 14, color: '#1A1A1A', fontWeight: '600' },
});
