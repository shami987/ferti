import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function IndexScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>FertiTerra Mobile</Text>
        <Text style={styles.subtitle}>Your Agricultural Companion</Text>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => router.push('/track-cycle')}
          >
            <Ionicons name="calendar-outline" size={24} color="#FFFFFF" />
            <Text style={styles.buttonText}>Track Your Cycle</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.features}>
          <TouchableOpacity style={styles.featureCard}>
            <Ionicons name="medkit-outline" size={32} color="#10B981" />
            <Text style={styles.featureTitle}>Health Diagnostics</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.featureCard}>
            <Ionicons name="leaf-outline" size={32} color="#10B981" />
            <Text style={styles.featureTitle}>Crop Analysis</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.featureCard}>
            <Ionicons name="book-outline" size={32} color="#10B981" />
            <Text style={styles.featureTitle}>Agricultural Tips</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF7F0',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#10B981',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 40,
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#10B981',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  features: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    width: '30%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  featureTitle: {
    fontSize: 14,
    color: '#1F2937',
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '500',
  },
});
