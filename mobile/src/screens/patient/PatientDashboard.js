import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  TouchableOpacity, RefreshControl, ActivityIndicator,
} from 'react-native';
import { getDashboard } from '../../api/dashboard';
import StatCard from '../../components/StatCard';
import AppointmentCard from '../../components/AppointmentCard';
import { useAuth } from '../../context/AuthContext';
import { COLORS, SIZES } from '../../theme';

export default function PatientDashboard({ navigation }) {
  const { user } = useAuth();
  const [data, setData]           = useState(null);
  const [loading, setLoading]     = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await getDashboard();
      setData(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);
  const onRefresh = () => { setRefreshing(true); load(); };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />}
    >
      <View style={styles.banner}>
        <Text style={styles.greeting}>Hello 👋</Text>
        <Text style={styles.name}>{data?.patient?.full_name || user?.full_name}</Text>
        {data?.patient?.blood_group ? (
          <View style={styles.bloodGroup}>
            <Text style={styles.bloodGroupText}>🩸 {data.patient.blood_group}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.statsRow}>
        <StatCard icon="📅" number={data?.stats?.upcoming_appointments ?? 0} label="Upcoming" color={COLORS.accent} />
        <StatCard icon="📋" number={data?.stats?.total_appointments ?? 0}    label="Total"    color={COLORS.success} />
      </View>

      <View style={styles.bookSection}>
        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => navigation.navigate('BookAppointment')}
          activeOpacity={0.85}
        >
          <Text style={styles.bookBtnText}>＋ Book New Appointment</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
        {data?.upcoming_appointments?.length > 0
          ? data.upcoming_appointments.map(appt => (
              <AppointmentCard
                key={appt.id}
                appointment={appt}
                showDoctor
                onPress={() => navigation.navigate('AppointmentDetail', { id: appt.id })}
              />
            ))
          : (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyIcon}>📅</Text>
              <Text style={styles.emptyText}>No upcoming appointments.</Text>
              <TouchableOpacity style={styles.bookSmall} onPress={() => navigation.navigate('BookAppointment')}>
                <Text style={styles.bookSmallText}>Book Now</Text>
              </TouchableOpacity>
            </View>
          )
        }
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: COLORS.bg },
  center:       { flex: 1, justifyContent: 'center', alignItems: 'center' },
  banner:       { backgroundColor: COLORS.success, padding: 24, paddingTop: 32 },
  greeting:     { fontSize: SIZES.sm, color: 'rgba(255,255,255,0.8)' },
  name:         { fontSize: SIZES.xxl, fontWeight: '800', color: '#fff', marginTop: 2 },
  bloodGroup: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 999, paddingHorizontal: 10,
    paddingVertical: 3, marginTop: 8, alignSelf: 'flex-start',
  },
  bloodGroupText: { color: '#fff', fontSize: SIZES.sm, fontWeight: '600' },
  statsRow:     { flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 8 },
  bookSection:  { paddingHorizontal: 16, marginBottom: 8 },
  bookBtn: {
    backgroundColor: COLORS.primary, borderRadius: SIZES.radius,
    padding: 14, alignItems: 'center',
  },
  bookBtnText:  { color: '#fff', fontWeight: '700', fontSize: SIZES.base },
  section:      { padding: 16 },
  sectionTitle: { fontSize: SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  emptyBox:     { alignItems: 'center', paddingVertical: 24 },
  emptyIcon:    { fontSize: 36, marginBottom: 8 },
  emptyText:    { color: COLORS.textMuted, fontSize: SIZES.sm, marginBottom: 12 },
  bookSmall: {
    backgroundColor: COLORS.primary, borderRadius: 999,
    paddingHorizontal: 20, paddingVertical: 8,
  },
  bookSmallText: { color: '#fff', fontWeight: '600', fontSize: SIZES.sm },
});