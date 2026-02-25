import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function TemperatureInput({ value, onChange }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChange}
          placeholder="36.5"
          keyboardType="decimal-pad"
          maxLength={4}
        />
        <Text style={styles.unit}>°C</Text>
      </View>
      <Text style={styles.hint}>Normal range: 36.1 - 37.2°C</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', borderRadius: 12, paddingHorizontal: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  input: { flex: 1, fontSize: 18, paddingVertical: 16, color: '#1A1A1A' },
  unit: { fontSize: 18, color: '#6C757D', fontWeight: '600' },
  hint: { fontSize: 12, color: '#6C757D', marginTop: 8, marginLeft: 4 },
});
