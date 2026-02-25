import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const types = [
  { id: 'dry', label: 'Dry', color: '#F4E4C1' },
  { id: 'sticky', label: 'Sticky', color: '#E8D4A2' },
  { id: 'creamy', label: 'Creamy', color: '#F5E6D3' },
  { id: 'watery', label: 'Watery', color: '#D4E8F5' },
  { id: 'egg-white', label: 'Egg White', color: '#E5F5F3' },
];

export default function DischargeSelector({ selected, onSelect }: any) {
  return (
    <View style={styles.container}>
      {types.map((type) => (
        <TouchableOpacity
          key={type.id}
          style={[styles.item, { backgroundColor: type.color }, selected === type.id && styles.selected]}
          onPress={() => onSelect(type.id)}
        >
          <Text style={styles.label}>{type.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  item: { borderRadius: 12, padding: 16, alignItems: 'center', width: '30%', borderWidth: 2, borderColor: 'transparent' },
  selected: { borderColor: '#2A9D8F', borderWidth: 3 },
  label: { fontSize: 13, color: '#1A1A1A', fontWeight: '600', textAlign: 'center' },
});
