import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { apiCall, API_CONFIG } from '../../config/api';
import SlimToast from '../../components/common/SlimToast';

const genders = ['MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY'] as const;
type Gender = typeof genders[number];

export default function ProfileEditScreen({ navigation }: any) {
  const { colors } = useTheme();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<Gender | ''>('');
  // Patient medical profile fields
  const [heightCm, setHeightCm] = useState<string>('');
  const [weightKg, setWeightKg] = useState<string>('');
  const [bloodType, setBloodType] = useState<string>('');
  const [avgCycleLength, setAvgCycleLength] = useState<string>('');
  const [avgPeriodLength, setAvgPeriodLength] = useState<string>('');
  const [lastPeriodStart, setLastPeriodStart] = useState<string>('');
  const [hormonalData, setHormonalData] = useState<string>(''); // JSON
  const [lifestyleSignals, setLifestyleSignals] = useState<string>(''); // JSON
  const [medicalConditions, setMedicalConditions] = useState<string>('');
  const [medications, setMedications] = useState<string>('');
  const [allergies, setAllergies] = useState<string>('');
  const [pregnancyHistory, setPregnancyHistory] = useState<string>(''); // JSON
  const [fertilityGoals, setFertilityGoals] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('info');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await apiCall(API_CONFIG.ENDPOINTS.AUTH.PROFILE, { method: 'GET' });
        const u = data?.data || data?.user || {};
        setFirstName(u.firstName || '');
        setLastName(u.lastName || '');
        setEmail(u.email || '');
        setPhone(u.phone || '');
        setDateOfBirth(u.dateOfBirth ? String(u.dateOfBirth).slice(0, 10) : '');
        if (u.gender) setGender(u.gender);
        // Load patient medical profile
        const pp = await apiCall('/patient-profile', { method: 'GET' });
        const p = pp?.data || null;
        if (p) {
          setHeightCm(p.heightCm != null ? String(p.heightCm) : '');
          setWeightKg(p.weightKg != null ? String(p.weightKg) : '');
          setBloodType(p.bloodType ?? '');
          setAvgCycleLength(p.avgCycleLength != null ? String(p.avgCycleLength) : '');
          setAvgPeriodLength(p.avgPeriodLength != null ? String(p.avgPeriodLength) : '');
          setLastPeriodStart(p.lastPeriodStart ? String(p.lastPeriodStart).slice(0, 10) : '');
          setHormonalData(p.hormonalData ? JSON.stringify(p.hormonalData) : '');
          setLifestyleSignals(p.lifestyleSignals ? JSON.stringify(p.lifestyleSignals) : '');
          setMedicalConditions(p.medicalConditions ?? '');
          setMedications(p.medications ?? '');
          setAllergies(p.allergies ?? '');
          setPregnancyHistory(p.pregnancyHistory ? JSON.stringify(p.pregnancyHistory) : '');
          setFertilityGoals(p.fertilityGoals ?? '');
        }
      } catch (e) {
        setToastType('error');
        setToastMsg('Failed to load profile');
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 1500);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const save = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const payload: any = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim() || undefined,
        dateOfBirth: dateOfBirth || undefined,
      };
      if (gender) payload.gender = gender;
      const res = await apiCall(API_CONFIG.PATIENT_PROFILE.UPDATE, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      // Build patient profile payload
      const parseJsonField = (val: string) => {
        if (!val) return null;
        try {
          return JSON.parse(val);
        } catch {
          return val; // if invalid JSON, send raw string to help debug
        }
      };
      const patientPayload = {
        heightCm: heightCm ? Number(heightCm) : null,
        weightKg: weightKg ? Number(weightKg) : null,
        bloodType: bloodType || null,
        avgCycleLength: avgCycleLength ? Number(avgCycleLength) : null,
        avgPeriodLength: avgPeriodLength ? Number(avgPeriodLength) : null,
        lastPeriodStart: lastPeriodStart || null,
        hormonalData: parseJsonField(hormonalData),
        lifestyleSignals: parseJsonField(lifestyleSignals),
        medicalConditions: medicalConditions || null,
        medications: medications || null,
        allergies: allergies || null,
        pregnancyHistory: parseJsonField(pregnancyHistory),
        fertilityGoals: fertilityGoals || null,
      };
      const res2 = await apiCall('/patient-profile', {
        method: 'PUT',
        body: JSON.stringify(patientPayload),
      });
      const ok = res?.success && res2?.success;
      setToastType(ok ? 'success' : 'error');
      setToastMsg(ok ? 'Profile saved successfully' : (res2?.message || res?.message || 'Update failed'));
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 1500);
    } catch (e: any) {
      setToastType('error');
      setToastMsg(e?.data?.message || e?.message || 'Update failed');
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 1500);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <SlimToast visible={toastVisible} message={toastMsg} type={toastType} />
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Edit Profile</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 24 }}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>First Name</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={firstName} onChangeText={setFirstName} />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Last Name</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={lastName} onChangeText={setLastName} />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Email (read-only)</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text, opacity: 0.6 }]} value={email} editable={false} />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Phone</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Date of Birth (YYYY-MM-DD)</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={dateOfBirth} onChangeText={setDateOfBirth} placeholder="1995-04-23" placeholderTextColor="#9AA0A6" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Gender</Text>
        <View style={styles.genderRow}>
          {genders.map((g) => (
            <TouchableOpacity key={g} onPress={() => setGender(g)} style={[styles.genderChip, gender === g && styles.genderChipActive]}>
              <Text style={[styles.genderText, gender === g && styles.genderTextActive]}>{g.replaceAll('_', ' ')}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.label, { color: colors.textSecondary, marginTop: 16 }]}>Height (cm)</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={heightCm} onChangeText={setHeightCm} keyboardType="numeric" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Weight (kg)</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={weightKg} onChangeText={setWeightKg} keyboardType="numeric" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Blood Type</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={bloodType} onChangeText={setBloodType} placeholder="O+, A-, etc." placeholderTextColor="#9AA0A6" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Average Cycle Length (days)</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={avgCycleLength} onChangeText={setAvgCycleLength} keyboardType="numeric" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Average Period Length (days)</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={avgPeriodLength} onChangeText={setAvgPeriodLength} keyboardType="numeric" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Last Period Start (YYYY-MM-DD)</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={lastPeriodStart} onChangeText={setLastPeriodStart} placeholder="2026-03-01" placeholderTextColor="#9AA0A6" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Hormonal Results (JSON)</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text, height: 90 }]} value={hormonalData} onChangeText={setHormonalData} multiline />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Lifestyle Information (JSON)</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text, height: 90 }]} value={lifestyleSignals} onChangeText={setLifestyleSignals} multiline />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Medical Conditions</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={medicalConditions} onChangeText={setMedicalConditions} placeholder="e.g., PCOS, endometriosis" placeholderTextColor="#9AA0A6" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Medications</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={medications} onChangeText={setMedications} placeholder="List medications" placeholderTextColor="#9AA0A6" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Allergies</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={allergies} onChangeText={setAllergies} placeholder="List allergies" placeholderTextColor="#9AA0A6" />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Pregnancy History (JSON)</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text, height: 90 }]} value={pregnancyHistory} onChangeText={setPregnancyHistory} multiline />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Fertility Goals</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.card, color: colors.text }]} value={fertilityGoals} onChangeText={setFertilityGoals} placeholder="e.g., conceive within 6 months" placeholderTextColor="#9AA0A6" />

        <TouchableOpacity style={[styles.saveButton, { backgroundColor: '#2A9D8F' }]} onPress={save} disabled={isSaving}>
          <Text style={styles.saveText}>{isSaving ? 'Saving...' : 'Save Changes'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: { padding: 4 },
  title: { fontSize: 20, fontWeight: '700' },
  content: { paddingHorizontal: 20, paddingTop: 12 },
  label: { fontSize: 13, marginTop: 14 },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    fontSize: 16,
    marginTop: 6,
  },
  genderRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  genderChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  genderChipActive: { backgroundColor: '#2A9D8F', borderColor: '#2A9D8F' },
  genderText: { fontSize: 12, color: '#1A1A1A' },
  genderTextActive: { color: '#FFFFFF' },
  saveButton: { marginTop: 20, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  saveText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
