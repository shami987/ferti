import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

export default function TelemedicineScreen({ navigation }: any) {
  const { colors } = useTheme();
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Text style={styles.title}>Telemedicine</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Ionicons name="videocam-outline" size={48} color="#2A9D8F" />
          <Text style={[styles.cardTitle, { color: colors.text }]}>Video Consultation</Text>
          <Text style={[styles.cardText, { color: colors.textSecondary }]}>Connect with healthcare professionals</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Book Appointment</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Ionicons name="chatbubbles-outline" size={48} color="#2A9D8F" />
          <Text style={[styles.cardTitle, { color: colors.text }]}>Chat with Doctor</Text>
          <Text style={[styles.cardText, { color: colors.textSecondary }]}>Get instant medical advice</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Start Chat</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingVertical: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2A9D8F' },
  content: { flex: 1, padding: 20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24, marginBottom: 16, alignItems: 'center', borderWidth: 2, borderColor: '#2A9D8F' },
  cardTitle: { fontSize: 20, fontWeight: '600', color: '#1A1A1A', marginTop: 16, marginBottom: 8 },
  cardText: { fontSize: 14, color: '#6C757D', textAlign: 'center', marginBottom: 20 },
  button: { backgroundColor: '#2A9D8F', paddingHorizontal: 32, paddingVertical: 12, borderRadius: 25 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
