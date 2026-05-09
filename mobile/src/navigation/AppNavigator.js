import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';

import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES } from '../theme';

// Screens
import LoginScreen            from '../screens/LoginScreen';

// Doctor
import DoctorDashboard        from '../screens/doctor/DoctorDashboard';
import MySchedule             from '../screens/doctor/MySchedule';
import AttendanceScreen       from '../screens/doctor/AttendanceScreen';
import MyProfile              from '../screens/doctor/MyProfile';

// Receptionist
import ReceptionistDashboard  from '../screens/receptionist/ReceptionistDashboard';
import PatientsList           from '../screens/receptionist/PatientsList';

// Patient
import PatientDashboard       from '../screens/patient/PatientDashboard';
import BookAppointment        from '../screens/patient/BookAppointment';
import PatientProfile         from '../screens/patient/PatientProfile';

// Shared appointment list (receptionist)
import MySchedule2            from '../screens/doctor/MySchedule'; // reuse for receptionist appointments

const Stack  = createNativeStackNavigator();
const Tab    = createBottomTabNavigator();

// ─── Tab Icon ────────────────────────────────────────────────
function TabIcon({ icon, focused }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.55 }}>{icon}</Text>
    </View>
  );
}

const headerStyle = {
  headerStyle:         { backgroundColor: COLORS.primary },
  headerTintColor:     '#fff',
  headerTitleStyle:    { fontWeight: '700' },
};

// ─── Doctor Navigator ─────────────────────────────────────────
function DoctorTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor:   COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle:             { height: 60, paddingBottom: 8 },
        tabBarLabelStyle:        { fontSize: SIZES.xs, fontWeight: '600' },
        ...headerStyle,
      }}
    >
      <Tab.Screen name="Dashboard"  component={DoctorDashboard}
        options={{ title: 'Dashboard',  tabBarIcon: ({ focused }) => <TabIcon icon="📊" focused={focused} /> }} />
      <Tab.Screen name="Schedule"   component={MySchedule}
        options={{ title: 'Schedule',   tabBarIcon: ({ focused }) => <TabIcon icon="📅" focused={focused} /> }} />
      <Tab.Screen name="Attendance" component={AttendanceScreen}
        options={{ title: 'Attendance', tabBarIcon: ({ focused }) => <TabIcon icon="📋" focused={focused} /> }} />
      <Tab.Screen name="Profile"    component={MyProfile}
        options={{ title: 'Profile',    tabBarIcon: ({ focused }) => <TabIcon icon="👤" focused={focused} /> }} />
    </Tab.Navigator>
  );
}

// ─── Receptionist Navigator ───────────────────────────────────
function ReceptionistTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor:   '#f57c00',
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle:             { height: 60, paddingBottom: 8 },
        tabBarLabelStyle:        { fontSize: SIZES.xs, fontWeight: '600' },
        ...headerStyle,
      }}
    >
      <Tab.Screen name="Dashboard"   component={ReceptionistDashboard}
        options={{ title: 'Dashboard',    tabBarIcon: ({ focused }) => <TabIcon icon="🏥" focused={focused} /> }} />
      <Tab.Screen name="Patients"    component={PatientsList}
        options={{ title: 'Patients',     tabBarIcon: ({ focused }) => <TabIcon icon="👥" focused={focused} /> }} />
      <Tab.Screen name="Appointments" component={MySchedule2}
        options={{ title: 'Appointments', tabBarIcon: ({ focused }) => <TabIcon icon="📅" focused={focused} /> }} />
    </Tab.Navigator>
  );
}

// ─── Patient Navigator ────────────────────────────────────────
function PatientTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor:   COLORS.success,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle:             { height: 60, paddingBottom: 8 },
        tabBarLabelStyle:        { fontSize: SIZES.xs, fontWeight: '600' },
        ...headerStyle,
      }}
    >
      <Tab.Screen name="Home"       component={PatientDashboard}
        options={{ title: 'Home',        tabBarIcon: ({ focused }) => <TabIcon icon="🏠" focused={focused} /> }} />
      <Tab.Screen name="Book"       component={BookAppointment}
        options={{ title: 'Book Appt',   tabBarIcon: ({ focused }) => <TabIcon icon="➕" focused={focused} /> }} />
      <Tab.Screen name="Profile"    component={PatientProfile}
        options={{ title: 'Profile',     tabBarIcon: ({ focused }) => <TabIcon icon="👤" focused={focused} /> }} />
    </Tab.Navigator>
  );
}

// ─── Root Navigator ───────────────────────────────────────────
export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.primary }}>
        <Text style={{ fontSize: 48 }}>🏥</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    );
  }

  // Role-based navigation
  const RoleNavigator = () => {
    switch (user.role) {
      case 'doctor':       return <DoctorTabs />;
      case 'receptionist': return <ReceptionistTabs />;
      case 'patient':      return <PatientTabs />;
      default:
        return (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
            <Text style={{ fontSize: 24, fontWeight: '700', textAlign: 'center' }}>
              Admin access is only available via the web portal.
            </Text>
          </View>
        );
    }
  };

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={RoleNavigator} />
    </Stack.Navigator>
  );
}