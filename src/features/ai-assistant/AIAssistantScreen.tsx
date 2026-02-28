import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState, useRef } from 'react';
import { sendMessageToGemini, Message } from '../../services/ai/geminiService';
import MessageBubble from './components/MessageBubble';
import { useTheme } from '../../contexts/ThemeContext';

export default function AIAssistantScreen({ navigation }: any) {
  const { colors } = useTheme();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || loading) return;

    const userMessage: Message = { role: 'user', content: messageText };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await sendMessageToGemini(messageText, messages);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      console.error('Chat Error:', error);
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${errorMsg}` }]);
    } finally {
      setLoading(false);
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Text style={styles.title}>AI Assistant</Text>
        <Text style={styles.subtitle}>Your fertility companion</Text>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
        <ScrollView ref={scrollViewRef} style={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {messages.length === 0 ? (
            <View style={styles.welcomeBubble}>
              <Ionicons name="sparkles" size={20} color="#E63946" />
              <Text style={styles.welcomeText}>Hi! Ask me anything.</Text>
            </View>
          ) : (
            messages.map((msg, idx) => <MessageBubble key={idx} role={msg.role} content={msg.content} />)
          )}
          {loading && <ActivityIndicator size="small" color="#2A9D8F" style={{ marginTop: 12 }} />}
        </ScrollView>

        <View style={[styles.inputContainer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <TextInput 
            style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text }]} 
            placeholder="Ask me anything..." 
            placeholderTextColor="#999" 
            value={input}
            onChangeText={setInput}
            onSubmitEditing={() => handleSend()}
            editable={!loading}
          />
          <TouchableOpacity style={styles.sendButton} onPress={() => handleSend()} disabled={loading || !input.trim()}>
            <Ionicons name="send" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingVertical: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#E63946' },
  subtitle: { fontSize: 14, color: '#2A9D8F', marginTop: 4 },
  content: { flex: 1, padding: 20 },
  welcomeBubble: { backgroundColor: '#FFF5F5', borderRadius: 16, padding: 16, flexDirection: 'row', gap: 12, marginBottom: 20, borderWidth: 1, borderColor: '#E63946' },
  welcomeText: { flex: 1, fontSize: 15, color: '#1A1A1A', lineHeight: 22 },
  inputContainer: { flexDirection: 'row', padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E5E5', gap: 12 },
  input: { flex: 1, backgroundColor: '#F8F9FA', borderRadius: 24, paddingHorizontal: 20, paddingVertical: 12, fontSize: 15 },
  sendButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#2A9D8F', alignItems: 'center', justifyContent: 'center' },
});
