import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function SleepInput({ value = 7, onChange }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        <TouchableOpacity style={styles.button} onPress={() => onChange(Math.max(0, value - 0.5))}>
          <Text style={styles.buttonText}>−</Text>
        </TouchableOpacity>
        <View style={styles.display}>
          <Text style={styles.value}>{value}</Text>
          <Text style={styles.unit}>hours</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={() => onChange(Math.min(24, value + 0.5))}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.hint}>Recommended: 7-9 hours</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 20 },
  button: { width: 50, height: 50, backgroundColor: '#E63946', borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold' },
  display: { alignItems: 'center', minWidth: 100 },
  value: { fontSize: 36, fontWeight: 'bold', color: '#1A1A1A' },
  unit: { fontSize: 14, color: '#6C757D', marginTop: 4 },
  hint: { fontSize: 12, color: '#6C757D', marginTop: 12, textAlign: 'center' },
});
