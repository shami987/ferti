import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface CycleProfile {
  id: string;
  name: string;
  lastPeriodDate: string;
  cycleLength: number;
  isOwn: boolean;
}

export default function ManageProfilesScreen({ navigation }: any) {
  const [profiles, setProfiles] = useState<CycleProfile[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newCycleLength, setNewCycleLength] = useState('28');

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    const data = await AsyncStorage.getItem('cycleProfiles');
    if (data) {
      setProfiles(JSON.parse(data));
    }
  };

  const addProfile = async () => {
    if (!newName || !newDate) {
      Alert.alert('Error', 'Please enter name and date');
      return;
    }

    const newProfile: CycleProfile = {
      id: Date.now().toString(),
      name: newName,
      lastPeriodDate: newDate,
      cycleLength: parseInt(newCycleLength),
      isOwn: false
    };

    const updated = [...profiles, newProfile];
    await AsyncStorage.setItem('cycleProfiles', JSON.stringify(updated));
    setProfiles(updated);
    setShowAddForm(false);
    setNewName('');
    setNewDate('');
    Alert.alert('Success', `${newName}'s cycle added!`);
  };

  const deleteProfile = async (id: string) => {
    const updated = profiles.filter(p => p.id !== id);
    await AsyncStorage.setItem('cycleProfiles', JSON.stringify(updated));
    setProfiles(updated);
  };

  const calculateCycleDay = (lastPeriodDate: string, cycleLength: number) => {
    const [day, month, year] = lastPeriodDate.split('/');
    const lastPeriod = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    const today = new Date();
    const daysSince = Math.floor((today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24));
    return (daysSince % cycleLength) + 1;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.title}>Manage Cycles</Text>
        <TouchableOpacity onPress={() => setShowAddForm(!showAddForm)}>
          <Ionicons name="add-circle" size={28} color="#2A9D8F" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {showAddForm && (
          <View style={styles.addForm}>
            <Text style={styles.formTitle}>Add New Profile</Text>
            <TextInput
              style={styles.input}
              placeholder="Name (e.g., Partner, Friend)"
              value={newName}
              onChangeText={setNewName}
            />
            <TextInput
              style={styles.input}
              placeholder="Last Period Date (DD/MM/YYYY)"
              value={newDate}
              onChangeText={setNewDate}
            />
            <TextInput
              style={styles.input}
              placeholder="Cycle Length (days)"
              keyboardType="numeric"
              value={newCycleLength}
              onChangeText={setNewCycleLength}
            />
            <TouchableOpacity style={styles.addButton} onPress={addProfile}>
              <Text style={styles.addButtonText}>Add Profile</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={styles.sectionTitle}>Tracked Cycles</Text>

        {profiles.map((profile) => {
          const currentDay = calculateCycleDay(profile.lastPeriodDate, profile.cycleLength);
          const isFertile = currentDay >= 12 && currentDay <= 16;

          return (
            <View key={profile.id} style={styles.profileCard}>
              <View style={styles.profileHeader}>
                <View style={styles.profileIcon}>
                  <Ionicons name="person" size={24} color="#2A9D8F" />
                </View>
                <View style={styles.profileInfo}>
                  <Text style={styles.profileName}>{profile.name}</Text>
                  <Text style={styles.profileDate}>Last period: {profile.lastPeriodDate}</Text>
                </View>
                <TouchableOpacity onPress={() => deleteProfile(profile.id)}>
                  <Ionicons name="trash-outline" size={20} color="#E63946" />
                </TouchableOpacity>
              </View>

              <View style={styles.cycleInfo}>
                <View style={styles.cycleDay}>
                  <Text style={styles.cycleDayNumber}>Day {currentDay}</Text>
                  <Text style={styles.cycleDayLabel}>of cycle</Text>
                </View>
                {isFertile && (
                  <View style={styles.fertileTag}>
                    <Text style={styles.fertileText}>Fertile Window</Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}

        {profiles.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={64} color="#E0E0E0" />
            <Text style={styles.emptyText}>No profiles yet</Text>
            <Text style={styles.emptyHint}>Tap + to add a cycle to track</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, backgroundColor: '#FFFFFF' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  content: { flex: 1, padding: 20 },
  addForm: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginBottom: 20 },
  formTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A1A', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, padding: 16, fontSize: 16, backgroundColor: '#F8F9FA', marginBottom: 12 },
  addButton: { backgroundColor: '#2A9D8F', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  addButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A1A', marginBottom: 16 },
  profileCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  profileIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E8F5F3', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  profileDate: { fontSize: 13, color: '#6C757D' },
  cycleInfo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cycleDay: { alignItems: 'center' },
  cycleDayNumber: { fontSize: 32, fontWeight: 'bold', color: '#E63946' },
  cycleDayLabel: { fontSize: 13, color: '#6C757D' },
  fertileTag: { backgroundColor: '#E8F5F3', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  fertileText: { fontSize: 12, fontWeight: '600', color: '#2A9D8F' },
  emptyState: { alignItems: 'center', marginTop: 60 },
  emptyText: { fontSize: 18, fontWeight: '600', color: '#6C757D', marginTop: 16 },
  emptyHint: { fontSize: 14, color: '#B0B0B0', marginTop: 8 },
});
