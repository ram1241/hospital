import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  TouchableOpacity, Alert, ActivityIndicator,
} from 'react-native';
import { getProfile } from '../../api/dashboard';
import { useAuth } from '../../context/AuthContext';
import { COLORS, SIZES, SHADOWS } from '../../theme';

export default function PatientProfile() {
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then(res => setProfile(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: signOut },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const pat = profile?.patient;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.avatarSection}>
        <View style={[styles.avatar, { backgroundColor: COLORS.success }]}>
          <Text style={styles.avatarText}>{user?.full_name?.charAt(0) || 'P'}</Text>
        </View>
        <Text style={styles.name}>{user?.full_name}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>🏥 Patient</Text>
        </View>
      </View>

      {pat && (
        <>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Personal Information</Text>
            <Row label="Date of Birth" value={pat.date_of_birth} />
            <Row label="Gender"        value={pat.gender} />
            <Row label="Blood Group"   value={pat.blood_group} />
            <Row label="Phone"         value={pat.phone} />
            <Row label="Address"       value={pat.address} />
          </View>

          {(pat.emergency_contact_name || pat.emergency_contact_phone) && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Emergency Contact</Text>
              <Row label="Name"  value={pat.emergency_contact_name} />
              <Row label="Phone" value={pat.emergency_contact_phone} />
            </View>
          )}
        </>
      )}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Account</Text>
        <Row label="Email" value={user?.email} />
        <Row label="Role"  value={user?.display_role} />
      </View>

      <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value || '—'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:     { flex: 1, backgroundColor: COLORS.bg },
  content:       { padding: 16, paddingBottom: 32 },
  center:        { flex: 1, justifyContent: 'center', alignItems: 'center' },
  avatarSection: { alignItems: 'center', marginBottom: 20, paddingTop: 8 },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    justifyContent: 'center', alignItems: 'center', ...SHADOWS.md,
  },
  avatarText:  { color: '#fff', fontSize: 32, fontWeight: '700' },
  name:        { fontSize: SIZES.xl, fontWeight: '700', color: COLORS.textPrimary, marginTop: 12 },
  roleBadge:   { backgroundColor: COLORS.successLight, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, marginTop: 6 },
  roleText:    { color: COLORS.success, fontSize: SIZES.sm, fontWeight: '600' },
  card:        { backgroundColor: COLORS.white, borderRadius: SIZES.radius, padding: 16, marginBottom: 12, ...SHADOWS.sm },
  cardTitle:   { fontSize: SIZES.base, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  row:         { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderColor: COLORS.border },
  rowLabel:    { fontSize: SIZES.sm, color: COLORS.textSecondary, flex: 1 },
  rowValue:    { fontSize: SIZES.sm, color: COLORS.textPrimary, flex: 2, textAlign: 'right', fontWeight: '500' },
  signOutBtn:  { backgroundColor: COLORS.danger, borderRadius: SIZES.radius, padding: 14, alignItems: 'center', marginTop: 8 },
  signOutText: { color: '#fff', fontWeight: '700', fontSize: SIZES.base },
});