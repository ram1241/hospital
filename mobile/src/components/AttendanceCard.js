import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES, SHADOWS, ATTENDANCE_COLORS } from '../theme';

export default function AttendanceCard({ attendance }) {
  const colors = ATTENDANCE_COLORS[attendance.status] || { bg: '#f1f3f4', text: COLORS.textSecondary, icon: '—' };

  return (
    <View style={[styles.card, { borderLeftColor: colors.text }]}>
      <View style={styles.left}>
        <Text style={styles.icon}>{colors.icon}</Text>
      </View>
      <View style={styles.mid}>
        <Text style={styles.date}>{attendance.date}</Text>
        {attendance.doctor_name ? (
          <Text style={styles.doctor}>{attendance.doctor_name}</Text>
        ) : null}
        {attendance.check_in ? (
          <Text style={styles.times}>
            🕐 {attendance.check_in}{attendance.check_out ? ` → ${attendance.check_out}` : ''}
            {attendance.duration ? ` (${attendance.duration})` : ''}
          </Text>
        ) : null}
        {attendance.notes ? <Text style={styles.notes}>{attendance.notes}</Text> : null}
      </View>
      <View style={[styles.badge, { backgroundColor: colors.bg }]}>
        <Text style={[styles.badgeText, { color: colors.text }]}>
          {attendance.status?.replace('_', ' ').toUpperCase()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderLeftWidth: 4,
    ...SHADOWS.sm,
  },
  left:      { width: 32, alignItems: 'center' },
  icon:      { fontSize: 20 },
  mid:       { flex: 1 },
  date:      { fontSize: SIZES.base, fontWeight: '700', color: COLORS.textPrimary },
  doctor:    { fontSize: SIZES.sm, color: COLORS.textSecondary, marginTop: 2 },
  times:     { fontSize: SIZES.sm, color: COLORS.textSecondary, marginTop: 2 },
  notes:     { fontSize: SIZES.sm, color: COLORS.textMuted, marginTop: 2, fontStyle: 'italic' },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: { fontSize: 10, fontWeight: '700' },
});