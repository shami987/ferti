import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen({ navigation }: any) {
  const handleLogout = async () => {
    await AsyncStorage.removeItem('hasCompletedOnboarding');
    navigation.setAuth(false);
    navigation.navigate('login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('settings')}>
            <Ionicons name="person-outline" size={22} color="#E63946" />
            <Text style={styles.menuText}>Profile</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('settings')}>
            <Ionicons name="notifications-outline" size={22} color="#E63946" />
            <Text style={styles.menuText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tracking</Text>
          
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('tracking')}>
            <Ionicons name="calendar-outline" size={22} color="#2A9D8F" />
            <Text style={styles.menuText}>Cycle Tracking</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('DailyLog')}>
            <Ionicons name="create-outline" size={22} color="#2A9D8F" />
            <Text style={styles.menuText}>Daily Log</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('CycleHistory')}>
            <Ionicons name="stats-chart-outline" size={22} color="#2A9D8F" />
            <Text style={styles.menuText}>Cycle History</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Services</Text>
          
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('ai')}>
            <Ionicons name="sparkles-outline" size={22} color="#9D4EDD" />
            <Text style={styles.menuText}>AI Assistant</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('telemedicine')}>
            <Ionicons name="videocam-outline" size={22} color="#9D4EDD" />
            <Text style={styles.menuText}>Telemedicine</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="moon-outline" size={22} color="#6C757D" />
            <Text style={styles.menuText}>Dark Mode</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="language-outline" size={22} color="#6C757D" />
            <Text style={styles.menuText}>Language</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="help-circle-outline" size={22} color="#6C757D" />
            <Text style={styles.menuText}>Help Center</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="shield-checkmark-outline" size={22} color="#6C757D" />
            <Text style={styles.menuText}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingVertical: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A' },
  content: { flex: 1 },
  section: { backgroundColor: '#FFFFFF', marginTop: 20, paddingVertical: 8 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: '#6C757D', paddingHorizontal: 20, paddingVertical: 12 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, gap: 16 },
  menuText: { flex: 1, fontSize: 16, color: '#1A1A1A' },
  logoutButton: { backgroundColor: '#FFFFFF', marginHorizontal: 20, marginTop: 20, marginBottom: 40, paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  logoutText: { fontSize: 16, fontWeight: '600', color: '#E63946' },
});
