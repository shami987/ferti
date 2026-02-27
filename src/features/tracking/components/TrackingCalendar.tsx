import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TrackingCalendar({
  selectedDate,
  onDateSelect,
  cycleData = {},
  showLegend = true,
  currentMonth = new Date(),
  selectionRangeDays = 1,
}: any) {
  const monthDate = new Date(currentMonth);
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();

  const normalizeDate = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const selectedAsDate = selectedDate instanceof Date ? normalizeDate(selectedDate) : null;

  const getDaysInMonth = () => {
    const days = [];
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const getDayColor = (day: number) => {
    if (cycleData[day]?.period) return '#E63946';
    if (cycleData[day]?.fertile) return '#2A9D8F';
    if (cycleData[day]?.logged) return '#FFE5E7';
    return 'transparent';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <Text key={day} style={styles.dayLabel}>{day}</Text>
        ))}
      </View>
      <View style={styles.grid}>
        {getDaysInMonth().map((day, index) => (
          (() => {
            if (day == null) {
              return <View key={index} style={styles.day} />;
            }

            const cellDate = new Date(year, month, day);
            const cycleColor = getDayColor(day);
            const isExactSelected = selectedAsDate
              ? cellDate.toDateString() === selectedAsDate.toDateString()
              : selectedDate === day;

            const isInSelectedRange = selectedAsDate
              ? (() => {
                  const rangeEnd = new Date(selectedAsDate);
                  rangeEnd.setDate(selectedAsDate.getDate() + Math.max(selectionRangeDays - 1, 0));
                  return cellDate >= selectedAsDate && cellDate <= rangeEnd;
                })()
              : isExactSelected;

            const handlePress = () => {
              if (selectedAsDate) {
                onDateSelect(cellDate);
                return;
              }
              onDateSelect(day);
            };

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.day,
                  { backgroundColor: cycleColor },
                  isInSelectedRange && styles.rangeSelected,
                  isExactSelected && styles.selected,
                ]}
                onPress={handlePress}
              >
                <Text style={[styles.dayText, (isInSelectedRange || cycleColor !== 'transparent') && styles.dayTextWhite]}>
                  {day}
                </Text>
              </TouchableOpacity>
            );
          })()
        ))}
      </View>
      {showLegend && (
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#E63946' }]} />
            <Text style={styles.legendText}>Period</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#2A9D8F' }]} />
            <Text style={styles.legendText}>Fertile</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#FFE5E7' }]} />
            <Text style={styles.legendText}>Logged</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16 },
  header: { flexDirection: 'row', marginBottom: 12 },
  dayLabel: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '600', color: '#6C757D' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  day: { width: '14.28%', aspectRatio: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 8, marginBottom: 4 },
  rangeSelected: { backgroundColor: '#FF4D6D' },
  selected: { borderWidth: 2, borderColor: '#1A1A1A' },
  dayText: { fontSize: 14, color: '#1A1A1A' },
  dayTextWhite: { color: '#FFFFFF', fontWeight: '600' },
  legend: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 12, height: 12, borderRadius: 6 },
  legendText: { fontSize: 12, color: '#6C757D' },
});
