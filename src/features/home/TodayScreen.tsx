import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useEffect, useState } from 'react';
import { apiCall, API_CONFIG } from '../../config/api';

export default function TodayScreen({ navigation }: any) {
  const { colors } = useTheme();
  const [firstName, setFirstName] = useState<string | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoadingProfile(true);
        const data = await apiCall(API_CONFIG.ENDPOINTS.AUTH.PROFILE, { method: 'GET' });
        const name = data?.data?.firstName || data?.user?.firstName || null;
        setFirstName(name);
      } catch (e) {
        // ignore; show fallback
      } finally {
        setLoadingProfile(false);
      }
    };
    loadProfile();
  }, []);
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.header, { backgroundColor: colors.card }]}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={24} color="#FFFFFF" />
            </View>
            <View>
              <Text style={[styles.greeting, { color: colors.text }]}>
                {loadingProfile ? 'Hey...' : `Hey${firstName ? `, ${firstName}` : ''}!`}
              </Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Track your fertility journey</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationBtn}>
            <Ionicons name="notifications" size={24} color="#E63946" />
            <View style={styles.badge} />
          </TouchableOpacity>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Your fertility is{' \n'}important</Text>
            <Text style={styles.heroSubtitle}>Looking for guidance?</Text>
            <TouchableOpacity style={styles.bookBtn} onPress={() => navigation.navigate('tracking')}>
              <Text style={styles.bookBtnText}>Track Now</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.heroIcon}>
            <MaterialCommunityIcons name="flower-tulip" size={80} color="#FFFFFF" />
          </View>
        </View>

        <View style={[styles.servicesContainer, { backgroundColor: colors.card }]}>
          <TouchableOpacity style={styles.serviceCard} onPress={() => navigation.navigate('tracking')}>
            <View style={[styles.serviceIcon, { backgroundColor: '#E8F5F3' }]}>
              <MaterialCommunityIcons name="calendar-heart" size={28} color="#2A9D8F" />
            </View>
            <Text style={[styles.serviceText, { color: colors.text }]}>Cycle</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.serviceCard} onPress={() => navigation.navigate('tracking')}>
            <View style={[styles.serviceIcon, { backgroundColor: '#FFE8EA' }]}>
              <MaterialCommunityIcons name="heart-pulse" size={28} color="#E63946" />
            </View>
            <Text style={[styles.serviceText, { color: colors.text }]}>Ovulation</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.serviceCard} onPress={() => navigation.navigate('DailyLog')}>
            <View style={[styles.serviceIcon, { backgroundColor: '#FFF4E6' }]}>
              <Ionicons name="fitness" size={28} color="#F4A261" />
            </View>
            <Text style={[styles.serviceText, { color: colors.text }]}>Symptoms</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.serviceCard} onPress={() => navigation.navigate('settings')}>
            <View style={[styles.serviceIcon, { backgroundColor: '#F0E6FF' }]}>
              <Ionicons name="ellipsis-horizontal" size={28} color="#9D4EDD" />
            </View>
            <Text style={[styles.serviceText, { color: colors.text }]}>More</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput 
            style={[styles.searchInput, { color: colors.text }]} 
            placeholder="Looking for health service?"
            placeholderTextColor="#B0B0B0"
          />
          <TouchableOpacity>
            <Ionicons name="options" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <View style={styles.featuredHeader}>
          <Text style={[styles.featuredTitle, { color: colors.text }]}>Featured Service</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredScroll}>
          <View style={[styles.featuredCard, { backgroundColor: colors.card }]}>
            <Image 
              source={require('../../../assets/doctor1.webp')}
              style={styles.featuredImage}
              resizeMode="cover"
            />
            <View style={styles.featuredInfo}>
              <Text style={[styles.doctorName, { color: colors.text }]}>Dr. Cephas</Text>
              <Text style={[styles.doctorSpecialty, { color: colors.textSecondary }]}>Fertility Specialist{' \n'}and Gynecologist</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={14} color="#F4A261" />
                <Text style={[styles.rating, { color: colors.text }]}>4.7</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>Available</Text>
              </View>
              <View style={styles.timeSlot}>
                <Ionicons name="time" size={14} color="#FFFFFF" />
                <Text style={styles.timeText}>4:00PM - 9:00PM</Text>
              </View>
            </View>
          </View>

          <View style={[styles.featuredCard, { backgroundColor: colors.card }]}>
            <Image 
              source={require('../../../assets/doctor2.jpeg')}
              style={styles.featuredImage}
              resizeMode="cover"
            />
            <View style={styles.featuredInfo}>
              <Text style={[styles.doctorName, { color: colors.text }]}>Dr. Mizero Aime</Text>
              <Text style={[styles.doctorSpecialty, { color: colors.textSecondary }]}>Reproductive{' \n'}Endocrinologist</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={14} color="#F4A261" />
                <Text style={[styles.rating, { color: colors.text }]}>4.8</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>Available</Text>
              </View>
              <View style={styles.timeSlot}>
                <Ionicons name="time" size={14} color="#FFFFFF" />
                <Text style={styles.timeText}>3:00PM - 8:00PM</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={styles.featuresSection}>
          <Text style={[styles.featuresTitle, { color: colors.text }]}>What You Can Do</Text>
          
          <TouchableOpacity style={[styles.featureCard, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('tracking')}>
            <View style={[styles.featureIcon, { backgroundColor: colors.inputBg }]}>
              <Ionicons name="calendar-outline" size={28} color="#E63946" />
            </View>
            <View style={styles.featureContent}>
              <Text style={[styles.featureTitle, { color: colors.text }]}>Track Your Cycle</Text>
              <Text style={[styles.featureText, { color: colors.textSecondary }]}>Monitor periods, ovulation, and fertility windows with accurate predictions</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.featureCard, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('DailyLog')}>
            <View style={[styles.featureIcon, { backgroundColor: colors.inputBg }]}>
              <Ionicons name="fitness-outline" size={28} color="#E63946" />
            </View>
            <View style={styles.featureContent}>
              <Text style={[styles.featureTitle, { color: colors.text }]}>Log Symptoms</Text>
              <Text style={[styles.featureText, { color: colors.textSecondary }]}>Track mood, temperature, sleep, and other health metrics daily</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.featureCard, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('ai')}>
            <View style={[styles.featureIcon, { backgroundColor: colors.inputBg }]}>
              <Ionicons name="sparkles-outline" size={28} color="#2A9D8F" />
            </View>
            <View style={styles.featureContent}>
              <Text style={[styles.featureTitle, { color: colors.text }]}>AI Assistant</Text>
              <Text style={[styles.featureText, { color: colors.textSecondary }]}>Get instant answers to fertility questions and personalized insights</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.featureCard, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('telemedicine')}>
            <View style={[styles.featureIcon, { backgroundColor: colors.inputBg }]}>
              <Ionicons name="videocam-outline" size={28} color="#2A9D8F" />
            </View>
            <View style={styles.featureContent}>
              <Text style={[styles.featureTitle, { color: colors.text }]}>Consult Doctors</Text>
              <Text style={[styles.featureText, { color: colors.textSecondary }]}>Video consultations with fertility specialists and gynecologists</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.featureCard, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('tracking')}>
            <View style={[styles.featureIcon, { backgroundColor: colors.inputBg }]}>
              <Ionicons name="people-outline" size={28} color="#9D4EDD" />
            </View>
            <View style={styles.featureContent}>
              <Text style={[styles.featureTitle, { color: colors.text }]}>Partner Mode</Text>
              <Text style={[styles.featureText, { color: colors.textSecondary }]}>Share cycle information with your partner for better planning</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.featureCard, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('CycleHistory')}>
            <View style={[styles.featureIcon, { backgroundColor: colors.inputBg }]}>
              <Ionicons name="analytics-outline" size={28} color="#F4A261" />
            </View>
            <View style={styles.featureContent}>
              <Text style={[styles.featureTitle, { color: colors.text }]}>Insights & Reports</Text>
              <Text style={[styles.featureText, { color: colors.textSecondary }]}>View cycle patterns, trends, and detailed health analytics</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20, backgroundColor: '#FFFFFF' },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#2A9D8F', justifyContent: 'center', alignItems: 'center' },
  greeting: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
  subtitle: { fontSize: 12, color: '#6C757D', marginTop: 2 },
  notificationBtn: { position: 'relative' },
  badge: { position: 'absolute', top: 0, right: 0, width: 8, height: 8, borderRadius: 4, backgroundColor: '#E63946' },
  heroCard: { backgroundColor: '#2A9D8F', marginHorizontal: 20, marginTop: 20, borderRadius: 20, padding: 20, flexDirection: 'row', justifyContent: 'space-between' },
  heroContent: { flex: 1 },
  heroTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8 },
  heroSubtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9, marginBottom: 16 },
  bookBtn: { backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, alignSelf: 'flex-start' },
  bookBtnText: { color: '#2A9D8F', fontSize: 14, fontWeight: '600' },
  heroIcon: { justifyContent: 'center', alignItems: 'center' },
  servicesContainer: { flexDirection: 'row', backgroundColor: '#FFFFFF', marginHorizontal: 20, marginTop: 20, borderRadius: 20, padding: 16, justifyContent: 'space-around' },
  serviceCard: { alignItems: 'center', gap: 8 },
  serviceIcon: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
  serviceText: { fontSize: 12, color: '#1A1A1A', fontWeight: '500' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', marginHorizontal: 20, marginTop: 20, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  searchInput: { flex: 1, fontSize: 14, color: '#1A1A1A' },
  featuredHeader: { paddingHorizontal: 20, marginTop: 24, marginBottom: 16 },
  featuredTitle: { fontSize: 18, fontWeight: '600', color: '#2A9D8F' },
  featuredScroll: { paddingLeft: 20 },
  featuredCard: { width: 200, backgroundColor: '#FFFFFF', borderRadius: 16, marginRight: 16, overflow: 'hidden', marginBottom: 20 },
  featuredImage: { height: 140, width: '100%', backgroundColor: '#F0F0F0' },
  featuredInfo: { padding: 12 },
  doctorName: { fontSize: 15, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  doctorSpecialty: { fontSize: 11, color: '#6C757D', marginBottom: 8, lineHeight: 16 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  rating: { fontSize: 12, color: '#1A1A1A', fontWeight: '500' },
  statusBadge: { backgroundColor: '#E8F5F3', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start', marginBottom: 8 },
  statusText: { fontSize: 10, color: '#2A9D8F', fontWeight: '600' },
  timeSlot: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2A9D8F', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, gap: 4 },
  timeText: { fontSize: 10, color: '#FFFFFF', fontWeight: '500' },
  featuresSection: { paddingHorizontal: 20, marginTop: 24, marginBottom: 40 },
  featuresTitle: { fontSize: 20, fontWeight: '600', color: '#1A1A1A', marginBottom: 16 },
  featureCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12, gap: 16 },
  featureIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#F8F9FA', justifyContent: 'center', alignItems: 'center' },
  featureContent: { flex: 1 },
  featureTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  featureText: { fontSize: 13, color: '#6C757D', lineHeight: 18 },
});
