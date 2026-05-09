import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  RefreshControl, ActivityIndicator,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { getDashboard } from '../../api/dashboard';
import StatCard from '../../components/StatCard';
import AppointmentCard from '../../components/AppointmentCard';
import { COLORS, SIZES, SHADOWS } from '../../theme';

export default function DoctorDashboard({ navigation }) {
  const { user } = useAuth();
  const [data, setData]           = useState(null);
  const [loading, setLoading]     = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await getDashboard();
      setData(res.data);
    } catch (e) {
      console.error('Dashboard load error:', e);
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
      {/* Welcome Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Welcome, {data?.doctor?.full_name || user?.full_name} 👋</Text>
        <Text style={styles.bannerSub}>{data?.doctor?.specialization} · {data?.doctor?.department}</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsGrid}>
        <StatCard icon="📅" number={data?.stats?.today_appointments ?? 0} label="Today" color={COLORS.accent} />
        <StatCard icon="📋" number={data?.stats?.upcoming_appointments ?? 0} label="Upcoming" color={COLORS.success} />
        <StatCard icon="👥" number={data?.stats?.total_patients ?? 0} label="My Patients" color="#7c4dff" />
      </View>

      {/* Today's Appointments */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Appointments</Text>
        {data?.today_appointments?.length > 0
          ? data.today_appointments.map(appt => (
              <AppointmentCard
                key={appt.id}
                appointment={appt}
                showPatient
                onPress={() => navigation.navigate('AppointmentDetail', { id: appt.id })}
              />
            ))
          : <Text style={styles.empty}>No appointments today.</Text>
        }
      </View>

      {/* Upcoming */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
        {data?.upcoming_appointments?.length > 0
          ? data.upcoming_appointments.map(appt => (
              <AppointmentCard
                key={appt.id}
                appointment={appt}
                showPatient
                onPress={() => navigation.navigate('AppointmentDetail', { id: appt.id })}
              />
            ))
          : <Text style={styles.empty}>No upcoming appointments.</Text>
        }
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:  { flex: 1, backgroundColor: COLORS.bg },
  center:     { flex: 1, justifyContent: 'center', alignItems: 'center' },
  banner: {
    backgroundColor: COLORS.primary,
    padding: 20,
    paddingTop: 28,
  },
  bannerTitle: { fontSize: SIZES.xl, fontWeight: '700', color: '#fff' },
  bannerSub:   { fontSize: SIZES.sm, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  statsGrid:   { flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 0 },
  section:     { padding: 16 },
  sectionTitle: { fontSize: SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  empty:       { color: COLORS.textMuted, fontSize: SIZES.sm, textAlign: 'center', paddingVertical: 20 },
});