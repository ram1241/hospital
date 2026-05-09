import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SIZES, SHADOWS, STATUS_COLORS } from '../theme';

export default function AppointmentCard({ appointment, onPress, showDoctor = true, showPatient = false }) {
  const statusColor = STATUS_COLORS[appointment.status] || { bg: '#f1f3f4', text: COLORS.textSecondary };

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress && onPress(appointment)} activeOpacity={0.85}>
      <View style={styles.header}>
        <View style={styles.dateBlock}>
          <Text style={styles.dateText}>{appointment.formatted_date || appointment.appointment_date}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor.bg }]}>
          <Text style={[styles.statusText, { color: statusColor.text }]}>
            {appointment.status?.toUpperCase()}
          </Text>
        </View>
      </View>

      {showDoctor && appointment.doctor && (
        <Text style={styles.name}>👨‍⚕️ {appointment.doctor.name}</Text>
      )}
      {showPatient && appointment.patient && (
        <Text style={styles.name}>👤 {appointment.patient.name}</Text>
      )}
      {appointment.reason ? (
        <Text style={styles.reason} numberOfLines={2}>{appointment.reason}</Text>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: 14,
    marginBottom: 10,
    ...SHADOWS.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  dateBlock: {},
  dateText:   { fontSize: SIZES.sm, color: COLORS.textSecondary, fontWeight: '600' },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusText: { fontSize: 10, fontWeight: '700' },
  name:       { fontSize: SIZES.base, color: COLORS.textPrimary, fontWeight: '600', marginBottom: 4 },
  reason:     { fontSize: SIZES.sm, color: COLORS.textSecondary },
});