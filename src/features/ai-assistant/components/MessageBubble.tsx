import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
}

export default function MessageBubble({ role, content }: MessageBubbleProps) {
  const isUser = role === 'user';
  
  return (
    <View style={[styles.container, isUser ? styles.userContainer : styles.assistantContainer]}>
      {!isUser && <Ionicons name="sparkles" size={20} color="#E63946" style={styles.icon} />}
      <View style={[styles.bubble, isUser ? styles.userBubble : styles.assistantBubble]}>
        <Text style={[styles.text, isUser ? styles.userText : styles.assistantText]}>{content}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 12, gap: 8 },
  userContainer: { justifyContent: 'flex-end' },
  assistantContainer: { justifyContent: 'flex-start' },
  bubble: { maxWidth: '75%', borderRadius: 16, padding: 12 },
  userBubble: { backgroundColor: '#2A9D8F' },
  assistantBubble: { backgroundColor: '#FFF5F5', borderWidth: 1, borderColor: '#E63946' },
  text: { fontSize: 15, lineHeight: 20 },
  userText: { color: '#FFFFFF' },
  assistantText: { color: '#1A1A1A' },
  icon: { marginTop: 4 }
});
