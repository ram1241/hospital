import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../theme';

export default function StatCard({ icon, number, label, color = COLORS.accent }) {
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <Text style={styles.icon}>{icon}</Text>
      <View>
        <Text style={[styles.number, { color }]}>{number}</Text>
        <Text style={styles.label}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: 14,
    borderLeftWidth: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...SHADOWS.sm,
  },
  icon:   { fontSize: 28 },
  number: { fontSize: 24, fontWeight: '700', lineHeight: 28 },
  label:  { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
});