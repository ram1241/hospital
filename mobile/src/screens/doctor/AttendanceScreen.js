import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  RefreshControl, ActivityIndicator, Alert,
} from 'react-native';
import { getAttendances, markAttendance } from '../../api/attendances';
import AttendanceCard from '../../components/AttendanceCard';
import { COLORS, SIZES, SHADOWS, ATTENDANCE_COLORS } from '../../theme';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const STATUS_OPTIONS = ['present', 'absent', 'leave', 'half_day'];

export default function AttendanceScreen({ navigation }) {
  const now   = new Date();
  const [month, setMonth]         = useState(now.getMonth() + 1);
  const [year]                    = useState(now.getFullYear());
  const [attendances, setAttendances] = useState([]);
  const [summary, setSummary]     = useState({});
  const [loading, setLoading]     = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [marking, setMarking]     = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await getAttendances({ month, year });
      setAttendances(res.data.attendances || []);
      setSummary(res.data.summary || {});
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [month, year]);

  useEffect(() => { setLoading(true); load(); }, [load]);

  const onRefresh = () => { setRefreshing(true); load(); };

  const handleMarkToday = () => {
    Alert.alert(
      'Mark Today\'s Attendance',
      'Select status:',
      STATUS_OPTIONS.map(s => ({
        text: `${ATTENDANCE_COLORS[s]?.icon} ${s.replace('_', ' ').toUpperCase()}`,
        onPress: () => submitAttendance(s),
      })).concat([{ text: 'Cancel', style: 'cancel' }])
    );
  };

  const submitAttendance = async (status) => {
    setMarking(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      await markAttendance({ date: today, status });
      load();
    } catch (e) {
      const msg = e.response?.data?.errors?.[0] || 'Failed to mark attendance.';
      Alert.alert('Error', msg);
    } finally {
      setMarking(false);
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
    <View style={styles.container}>
      {/* Month selector */}
      <View style={styles.monthRow}>
        {MONTHS.map((m, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.monthBtn, month === i + 1 && styles.monthBtnActive]}
            onPress={() => setMonth(i + 1)}
          >
            <Text style={[styles.monthText, month === i + 1 && styles.monthTextActive]}>{m}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Summary */}
      <View style={styles.summary}>
        {Object.entries(summary).filter(([k]) => k !== 'total').map(([key, val]) => {
          const c = ATTENDANCE_COLORS[key];
          return (
            <View key={key} style={[styles.sumCard, { borderTopColor: c?.text || COLORS.border }]}>
              <Text style={styles.sumIcon}>{c?.icon}</Text>
              <Text style={[styles.sumNum, { color: c?.text }]}>{val}</Text>
              <Text style={styles.sumLabel}>{key.replace('_', ' ')}</Text>
            </View>
          );
        })}
      </View>

      {/* Mark Today button */}
      <View style={styles.markRow}>
        <TouchableOpacity
          style={[styles.markBtn, marking && styles.btnDisabled]}
          onPress={handleMarkToday}
          disabled={marking}
        >
          {marking
            ? <ActivityIndicator color="#fff" size="small" />
            : <Text style={styles.markBtnText}>✓ Mark Today's Attendance</Text>
          }
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={attendances}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <AttendanceCard attendance={item} />}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />}
        ListEmptyComponent={
          <Text style={styles.empty}>No attendance records for {MONTHS[month - 1]} {year}.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: COLORS.bg },
  center:       { flex: 1, justifyContent: 'center', alignItems: 'center' },
  monthRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingHorizontal: 8,
    paddingVertical: 10,
    ...SHADOWS.sm,
  },
  monthBtn: {
    flex: 1, alignItems: 'center', paddingVertical: 5,
    borderRadius: 999,
  },
  monthBtnActive: { backgroundColor: COLORS.primary },
  monthText:      { fontSize: 9, color: COLORS.textSecondary },
  monthTextActive:{ color: '#fff', fontWeight: '700' },
  summary: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  sumCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: 10,
    alignItems: 'center',
    borderTopWidth: 3,
    ...SHADOWS.sm,
  },
  sumIcon:  { fontSize: 16 },
  sumNum:   { fontSize: 18, fontWeight: '700', marginTop: 2 },
  sumLabel: { fontSize: 9, color: COLORS.textSecondary, marginTop: 2, textTransform: 'capitalize' },
  markRow:  { paddingHorizontal: 12, marginBottom: 8 },
  markBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    padding: 14,
    alignItems: 'center',
  },
  btnDisabled:  { opacity: 0.6 },
  markBtnText:  { color: '#fff', fontWeight: '700', fontSize: SIZES.base },
  list:         { padding: 12, paddingTop: 0 },
  empty:        { textAlign: 'center', color: COLORS.textMuted, padding: 30, fontSize: SIZES.sm },
});