import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState, useRef } from 'react';
import { sendMessageToHuggingFace, Message } from '../../services/ai/huggingfaceService';
import MessageBubble from './components/MessageBubble';

export default function AIAssistantScreen({ navigation }: any) {
  // State to store all chat messages (both user and AI)
  const [messages, setMessages] = useState<Message[]>([]);
  
  // State to store the current text input value
  const [input, setInput] = useState('');
  
  // State to show loading indicator while AI is "thinking"
  const [loading, setLoading] = useState(false);
  
  // Reference to ScrollView so we can auto-scroll to bottom when new messages arrive
  const scrollViewRef = useRef<ScrollView>(null);

  // Function that handles sending a message
  const handleSend = async (text?: string) => {
    // Get the message text (either from parameter or input field)
    const messageText = text || input.trim();
    
    // Don't send if message is empty or already loading
    if (!messageText || loading) return;

    // Create user message object
    const userMessage: Message = { role: 'user', content: messageText };
    
    // Add user message to the chat
    setMessages(prev => [...prev, userMessage]);
    
    // Clear the input field
    setInput('');
    
    // Show loading indicator
    setLoading(true);

    try {
      // Call the AI service to get a response
      const response = await sendMessageToHuggingFace(messageText, messages);
      
      // Add AI response to the chat
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      // If there's an error, show it in the chat
      console.error('Chat Error:', error);
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${errorMsg}` }]);
    } finally {
      // Hide loading indicator
      setLoading(false);
      
      // Auto-scroll to bottom to show new message
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Assistant</Text>
        <Text style={styles.subtitle}>Your fertility companion</Text>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView ref={scrollViewRef} style={styles.content} showsVerticalScrollIndicator={false}>
          {messages.length === 0 ? (
            <>
              <View style={styles.welcomeBubble}>
                <Ionicons name="sparkles" size={20} color="#E63946" />
                <Text style={styles.welcomeText}>Hi! I'm here to help with your fertility journey. Ask me anything!</Text>
              </View>
              <View style={styles.suggestions}>
                <TouchableOpacity style={styles.suggestionCard} onPress={() => handleSend('When is my fertile window?')}>
                  <Text style={styles.suggestionText}>When is my fertile window?</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.suggestionCard} onPress={() => handleSend('Explain my cycle phase')}>
                  <Text style={styles.suggestionText}>Explain my cycle phase</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.suggestionCard} onPress={() => handleSend('Tips for conception')}>
                  <Text style={styles.suggestionText}>Tips for conception</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            messages.map((msg, idx) => <MessageBubble key={idx} role={msg.role} content={msg.content} />)
          )}
          {loading && <ActivityIndicator size="small" color="#2A9D8F" style={{ marginTop: 12 }} />}
        </ScrollView>

        <View style={styles.inputContainer}>
          <TextInput 
            style={styles.input} 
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
  suggestions: { gap: 12 },
  suggestionCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#2A9D8F' },
  suggestionText: { fontSize: 15, color: '#1A1A1A' },
  inputContainer: { flexDirection: 'row', padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E5E5', gap: 12 },
  input: { flex: 1, backgroundColor: '#F8F9FA', borderRadius: 24, paddingHorizontal: 20, paddingVertical: 12, fontSize: 15 },
  sendButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#2A9D8F', alignItems: 'center', justifyContent: 'center' },
});
