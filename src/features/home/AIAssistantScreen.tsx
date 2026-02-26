import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function AIAssistantScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Assistant</Text>
        <Text style={styles.subtitle}>Your fertility companion</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.chatBubble}>
          <Ionicons name="sparkles" size={20} color="#E63946" />
          <Text style={styles.chatText}>Hi! I'm here to help with your fertility journey. Ask me anything!</Text>
        </View>

        <View style={styles.suggestions}>
          <TouchableOpacity style={styles.suggestionCard}>
            <Text style={styles.suggestionText}>When is my fertile window?</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.suggestionCard}>
            <Text style={styles.suggestionText}>Explain my cycle phase</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.suggestionCard}>
            <Text style={styles.suggestionText}>Tips for conception</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Ask me anything..." placeholderTextColor="#999" />
        <TouchableOpacity style={styles.sendButton}>
          <Ionicons name="send" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingVertical: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#E63946' },
  subtitle: { fontSize: 14, color: '#2A9D8F', marginTop: 4 },
  content: { flex: 1, padding: 20 },
  chatBubble: { backgroundColor: '#FFF5F5', borderRadius: 16, padding: 16, flexDirection: 'row', gap: 12, marginBottom: 20, borderWidth: 1, borderColor: '#E63946' },
  chatText: { flex: 1, fontSize: 15, color: '#1A1A1A', lineHeight: 22 },
  suggestions: { gap: 12 },
  suggestionCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#2A9D8F' },
  suggestionText: { fontSize: 15, color: '#1A1A1A' },
  inputContainer: { flexDirection: 'row', padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E5E5', gap: 12 },
  input: { flex: 1, backgroundColor: '#F8F9FA', borderRadius: 24, paddingHorizontal: 20, paddingVertical: 12, fontSize: 15 },
  sendButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#2A9D8F', alignItems: 'center', justifyContent: 'center' },
});
