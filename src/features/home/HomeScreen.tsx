import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Wombs</Text>
          <Text style={styles.subtitle}>by FertiTerra</Text>
        </View>
        <View>
          <Text style={styles.greeting}>Good morning,</Text>
          <Text style={styles.userName}>Ornellasimbibeza</Text>
        </View>
      </View>

      <View style={styles.insightCard}>
        <Text style={styles.insightTitle}>Your Fertility Insights</Text>
        <Text style={styles.insightText}>
          Based on your recent tracking, your fertile window is approaching in 3 days. Consider scheduling intimacy and monitoring ovulation signs.
        </Text>
        <TouchableOpacity style={styles.detailsButton}>
          <Text style={styles.detailsButtonText}>View Details</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionCard}>
          <View style={styles.actionIcon}>
            <Text style={styles.iconText}>📊</Text>
          </View>
          <Text style={styles.actionTitle}>Log Symptoms</Text>
          <Text style={styles.actionSubtitle}>Track today's data</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <View style={[styles.actionIcon, styles.actionIconGreen]}>
            <Text style={styles.iconText}>📈</Text>
          </View>
          <Text style={styles.actionTitle}>View Cycle</Text>
          <Text style={styles.actionSubtitle}>See predictions</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.cycleCard}>
        <Text style={styles.cycleTitle}>Current Cycle</Text>
        <View style={styles.cycleInfo}>
          <Text style={styles.dayNumber}>Day 14</Text>
          <View style={styles.phaseBadge}>
            <Text style={styles.phaseText}>Ovulation Phase</Text>
          </View>
        </View>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
        <Text style={styles.cycleDays}>14 days into cycle</Text>

        <View style={styles.cycleStats}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Fertile Window</Text>
            <Text style={styles.statValue}>3 days</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Next Period</Text>
            <Text style={styles.statValue}>14 days</Text>
          </View>
        </View>
      </View>

      <View style={styles.educationSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Health Education</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.educationCard}>
          <Text style={styles.educationTitle}>Understanding Ovulation Signs</Text>
          <Text style={styles.educationText}>Learn to identify your body's fertile signals</Text>
          <TouchableOpacity>
            <Text style={styles.readMore}>Read More →</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.careSection}>
        <Text style={styles.sectionTitle}>Care Navigation</Text>
        <Text style={styles.careTitle}>Find Fertility Clinics Near You</Text>
        <Text style={styles.careText}>Connect with trusted specialists in your area</Text>
        <TouchableOpacity style={styles.clinicsButton}>
          <Text style={styles.clinicsButtonText}>Find Clinics</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, backgroundColor: '#FFFFFF' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1A1A1A' },
  subtitle: { fontSize: 12, color: '#6C757D' },
  greeting: { fontSize: 12, color: '#6C757D', textAlign: 'right' },
  userName: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', textAlign: 'right' },
  insightCard: { margin: 20, padding: 24, backgroundColor: '#E63946', borderRadius: 16 },
  insightTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 12 },
  insightText: { fontSize: 14, color: '#FFFFFF', lineHeight: 20, marginBottom: 16 },
  detailsButton: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 12, borderRadius: 8, alignSelf: 'flex-start' },
  detailsButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A', paddingHorizontal: 20, marginBottom: 16 },
  quickActions: { flexDirection: 'row', paddingHorizontal: 20, gap: 16, marginBottom: 24 },
  actionCard: { flex: 1, backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12 },
  actionIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E8F4F8', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  actionIconGreen: { backgroundColor: '#D4F1E8' },
  iconText: { fontSize: 24 },
  actionTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  actionSubtitle: { fontSize: 12, color: '#6C757D' },
  cycleCard: { margin: 20, padding: 20, backgroundColor: '#FFFFFF', borderRadius: 12 },
  cycleTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 16 },
  cycleInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  dayNumber: { fontSize: 36, fontWeight: 'bold', color: '#E63946' },
  phaseBadge: { backgroundColor: '#D4F1E8', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  phaseText: { color: '#2A9D8F', fontSize: 12, fontWeight: '600' },
  progressBar: { height: 8, backgroundColor: '#E0E0E0', borderRadius: 4, marginBottom: 8 },
  progressFill: { width: '50%', height: '100%', backgroundColor: '#E63946', borderRadius: 4 },
  cycleDays: { fontSize: 12, color: '#6C757D', marginBottom: 16 },
  cycleStats: { flexDirection: 'row', gap: 16 },
  statBox: { flex: 1, backgroundColor: '#F5F5F5', padding: 16, borderRadius: 8 },
  statLabel: { fontSize: 12, color: '#6C757D', marginBottom: 4 },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#1A1A1A' },
  educationSection: { paddingHorizontal: 20, marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  seeAll: { color: '#E63946', fontSize: 14, fontWeight: '600' },
  educationCard: { backgroundColor: '#FFF5F5', padding: 16, borderRadius: 12 },
  educationTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 8 },
  educationText: { fontSize: 14, color: '#6C757D', marginBottom: 12 },
  readMore: { color: '#E63946', fontSize: 14, fontWeight: '600' },
  careSection: { paddingHorizontal: 20, marginBottom: 40 },
  careTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 8 },
  careText: { fontSize: 14, color: '#6C757D', marginBottom: 16 },
  clinicsButton: { backgroundColor: '#E63946', padding: 16, borderRadius: 12, alignItems: 'center' },
  clinicsButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
