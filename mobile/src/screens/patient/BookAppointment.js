import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Alert, ActivityIndicator, Platform,
} from 'react-native';
import { getDoctors } from '../../api/dashboard';
import { createAppointment } from '../../api/appointments';
import { COLORS, SIZES, SHADOWS } from '../../theme';

export default function BookAppointment({ navigation }) {
  const [doctors, setDoctors]       = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [reason, setReason]         = useState('');
  const [loading, setLoading]       = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Simple date picker: next 7 days
  const today    = new Date();
  const dates    = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    return d;
  });
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

  useEffect(() => {
    getDoctors()
      .then(res => setDoctors(res.data.doctors || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async () => {
    if (!selectedDoc) { Alert.alert('Error', 'Please select a doctor.'); return; }
    if (!selectedDate) { Alert.alert('Error', 'Please select a date.'); return; }
    if (!selectedTime) { Alert.alert('Error', 'Please select a time slot.'); return; }

    const dt = new Date(selectedDate);
    const [h, m] = selectedTime.split(':');
    dt.setHours(parseInt(h), parseInt(m), 0, 0);

    setSubmitting(true);
    try {
      await createAppointment({
        doctor_id:        selectedDoc.id,
        appointment_date: dt.toISOString(),
        reason:           reason,
        status:           'pending',
      });
      Alert.alert('Success', 'Appointment booked successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      const msg = e.response?.data?.errors?.[0] || 'Failed to book appointment.';
      Alert.alert('Error', msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Doctor Selection */}
      <Text style={styles.sectionLabel}>Select Doctor</Text>
      {doctors.map(doc => (
        <TouchableOpacity
          key={doc.id}
          style={[styles.doctorCard, selectedDoc?.id === doc.id && styles.doctorCardActive]}
          onPress={() => setSelectedDoc(doc)}
          activeOpacity={0.8}
        >
          <View style={styles.docAvatar}>
            <Text style={styles.docAvatarText}>{doc.full_name?.charAt(4) || 'D'}</Text>
          </View>
          <View style={styles.docInfo}>
            <Text style={[styles.docName, selectedDoc?.id === doc.id && styles.docNameActive]}>
              {doc.full_name}
            </Text>
            <Text style={styles.docSpec}>{doc.specialization} · {doc.department || '—'}</Text>
          </View>
          {selectedDoc?.id === doc.id && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>
      ))}

      {/* Date Selection */}
      <Text style={styles.sectionLabel}>Select Date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateRow}>
        {dates.map((d, i) => {
          const isSelected = selectedDate?.toDateString() === d.toDateString();
          return (
            <TouchableOpacity
              key={i}
              style={[styles.dateBtn, isSelected && styles.dateBtnActive]}
              onPress={() => setSelectedDate(d)}
            >
              <Text style={[styles.dateDay, isSelected && styles.dateDayActive]}>
                {d.toLocaleDateString('en', { weekday: 'short' })}
              </Text>
              <Text style={[styles.dateNum, isSelected && styles.dateNumActive]}>
                {d.getDate()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Time Slots */}
      <Text style={styles.sectionLabel}>Select Time</Text>
      <View style={styles.timeGrid}>
        {TIME_SLOTS.map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.timeBtn, selectedTime === t && styles.timeBtnActive]}
            onPress={() => setSelectedTime(t)}
          >
            <Text style={[styles.timeText, selectedTime === t && styles.timeTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Reason */}
      <Text style={styles.sectionLabel}>Reason (optional)</Text>
      <View style={styles.reasonBox}>
        <Text
          style={styles.reasonInput}
          onPress={() => {}}
        >
          {reason || <Text style={styles.placeholder}>Describe your symptoms…</Text>}
        </Text>
      </View>

      {/* Submit */}
      <TouchableOpacity
        style={[styles.submitBtn, submitting && styles.btnDisabled]}
        onPress={handleSubmit}
        disabled={submitting}
        activeOpacity={0.85}
      >
        {submitting
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.submitText}>Book Appointment</Text>
        }
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: COLORS.bg },
  content:      { padding: 16, paddingBottom: 32 },
  center:       { flex: 1, justifyContent: 'center', alignItems: 'center' },
  sectionLabel: { fontSize: SIZES.sm, fontWeight: '700', color: COLORS.textSecondary,
                  textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 20, marginBottom: 8 },
  doctorCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.white, borderRadius: SIZES.radius,
    padding: 12, marginBottom: 8, gap: 12,
    borderWidth: 2, borderColor: 'transparent',
    ...SHADOWS.sm,
  },
  doctorCardActive: { borderColor: COLORS.primary, backgroundColor: COLORS.accentLight },
  docAvatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: COLORS.accent, justifyContent: 'center', alignItems: 'center',
  },
  docAvatarText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  docInfo:       { flex: 1 },
  docName:       { fontSize: SIZES.base, fontWeight: '700', color: COLORS.textPrimary },
  docNameActive: { color: COLORS.primary },
  docSpec:       { fontSize: SIZES.xs, color: COLORS.textSecondary, marginTop: 2 },
  checkmark:     { color: COLORS.primary, fontSize: 18, fontWeight: '700' },
  dateRow:       { marginBottom: 4 },
  dateBtn: {
    width: 52, marginRight: 8, padding: 10,
    backgroundColor: COLORS.white, borderRadius: SIZES.radius,
    alignItems: 'center', borderWidth: 2, borderColor: 'transparent',
    ...SHADOWS.sm,
  },
  dateBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  dateDay:       { fontSize: 10, color: COLORS.textSecondary },
  dateDayActive: { color: 'rgba(255,255,255,0.8)' },
  dateNum:       { fontSize: SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginTop: 2 },
  dateNumActive: { color: '#fff' },
  timeGrid:      { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  timeBtn: {
    paddingHorizontal: 16, paddingVertical: 10,
    backgroundColor: COLORS.white, borderRadius: SIZES.radius,
    borderWidth: 1, borderColor: COLORS.border,
  },
  timeBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  timeText:      { fontSize: SIZES.sm, color: COLORS.textPrimary, fontWeight: '500' },
  timeTextActive:{ color: '#fff', fontWeight: '700' },
  reasonBox: {
    backgroundColor: COLORS.white, borderRadius: SIZES.radius,
    padding: 12, minHeight: 80, ...SHADOWS.sm,
  },
  reasonInput:  { fontSize: SIZES.base, color: COLORS.textPrimary },
  placeholder:  { color: COLORS.textMuted },
  submitBtn: {
    backgroundColor: COLORS.primary, borderRadius: SIZES.radius,
    padding: 16, alignItems: 'center', marginTop: 24,
  },
  btnDisabled:  { opacity: 0.6 },
  submitText:   { color: '#fff', fontWeight: '700', fontSize: SIZES.md },
});