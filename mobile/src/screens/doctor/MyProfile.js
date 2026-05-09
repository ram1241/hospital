import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  TouchableOpacity, Alert, ActivityIndicator,
} from 'react-native';
import { getProfile } from '../../api/dashboard';
import { useAuth } from '../../context/AuthContext';
import { COLORS, SIZES, SHADOWS } from '../../theme';

export default function MyProfile() {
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
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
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

  const doc = profile?.doctor;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Avatar */}
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.full_name?.charAt(0) || 'D'}</Text>
        </View>
        <Text style={styles.name}>{user?.full_name}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>👨‍⚕️ Doctor</Text>
        </View>
      </View>

      {doc && (
        <>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Professional Details</Text>
            <Row label="Specialization" value={doc.specialization} />
            <Row label="Department"     value={doc.department} />
            <Row label="License Number" value={doc.license_number} />
            <Row label="Phone"          value={doc.phone} />
          </View>

          {doc.bio ? (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>About</Text>
              <Text style={styles.bio}>{doc.bio}</Text>
            </View>
          ) : null}
        </>
      )}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Account</Text>
        <Row label="Email" value={user?.email} />
        <Row label="Role"  value={user?.display_role} />
      </View>

      <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut} activeOpacity={0.8}>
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
    backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center',
    ...SHADOWS.md,
  },
  avatarText:  { color: '#fff', fontSize: 32, fontWeight: '700' },
  name:        { fontSize: SIZES.xl, fontWeight: '700', color: COLORS.textPrimary, marginTop: 12 },
  roleBadge: {
    backgroundColor: COLORS.accentLight, borderRadius: 999,
    paddingHorizontal: 12, paddingVertical: 4, marginTop: 6,
  },
  roleText:   { color: COLORS.accent, fontSize: SIZES.sm, fontWeight: '600' },
  card: {
    backgroundColor: COLORS.white, borderRadius: SIZES.radius,
    padding: 16, marginBottom: 12, ...SHADOWS.sm,
  },
  cardTitle:  { fontSize: SIZES.base, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 8, borderBottomWidth: 1, borderColor: COLORS.border,
  },
  rowLabel:   { fontSize: SIZES.sm, color: COLORS.textSecondary, flex: 1 },
  rowValue:   { fontSize: SIZES.sm, color: COLORS.textPrimary, flex: 2, textAlign: 'right', fontWeight: '500' },
  bio:        { fontSize: SIZES.sm, color: COLORS.textSecondary, lineHeight: 20 },
  signOutBtn: {
    backgroundColor: COLORS.danger, borderRadius: SIZES.radius,
    padding: 14, alignItems: 'center', marginTop: 8,
  },
  signOutText: { color: '#fff', fontWeight: '700', fontSize: SIZES.base },
});