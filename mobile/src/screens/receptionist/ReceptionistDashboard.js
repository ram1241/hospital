import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  RefreshControl, ActivityIndicator,
} from 'react-native';
import { getDashboard } from '../../api/dashboard';
import StatCard from '../../components/StatCard';
import AppointmentCard from '../../components/AppointmentCard';
import { COLORS, SIZES } from '../../theme';

export default function ReceptionistDashboard({ navigation }) {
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
        <Text style={styles.bannerTitle}>Reception Desk 🏥</Text>
        <Text style={styles.bannerSub}>Today: {new Date().toDateString()}</Text>
      </View>

      <View style={styles.statsGrid}>
        <StatCard icon="👥" number={data?.stats?.total_patients    ?? 0} label="Patients"    color={COLORS.accent} />
        <StatCard icon="👨‍⚕️" number={data?.stats?.total_doctors    ?? 0} label="Doctors"    color={COLORS.success} />
        <StatCard icon="📅" number={data?.stats?.today_appointments ?? 0} label="Today"      color="#7c4dff" />
        <StatCard icon="⏳" number={data?.stats?.pending_appointments ?? 0} label="Pending"  color={COLORS.warning} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Appointments</Text>
        {data?.today_appointments?.length > 0
          ? data.today_appointments.map(appt => (
              <AppointmentCard
                key={appt.id}
                appointment={appt}
                showDoctor
                showPatient
                onPress={() => navigation.navigate('AppointmentDetail', { id: appt.id })}
              />
            ))
          : <Text style={styles.empty}>No appointments today.</Text>
        }
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: COLORS.bg },
  center:      { flex: 1, justifyContent: 'center', alignItems: 'center' },
  banner:      { backgroundColor: '#f57c00', padding: 20, paddingTop: 28 },
  bannerTitle: { fontSize: SIZES.xl, fontWeight: '700', color: '#fff' },
  bannerSub:   { fontSize: SIZES.sm, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  statsGrid:   { flexDirection: 'row', flexWrap: 'wrap', gap: 10, padding: 16, paddingBottom: 0 },
  section:     { padding: 16 },
  sectionTitle:{ fontSize: SIZES.md, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  empty:       { color: COLORS.textMuted, fontSize: SIZES.sm, textAlign: 'center', paddingVertical: 20 },
});