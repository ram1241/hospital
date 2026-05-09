# HospitalMS Mobile App

React Native (Expo) Android app for **doctors**, **receptionists**, and **patients**.  
Admin users must use the web portal at http://localhost:3001.

## Architecture

```
mobile/
├── App.js                          ← Entry point
├── src/
│   ├── api/
│   │   ├── client.js               ← Axios instance + JWT interceptor
│   │   ├── auth.js                 ← Sign in / sign out
│   │   ├── appointments.js         ← Appointment CRUD
│   │   ├── attendances.js          ← Attendance CRUD
│   │   └── dashboard.js            ← Dashboard, profile, doctors, patients
│   ├── context/
│   │   └── AuthContext.js          ← JWT session state
│   ├── navigation/
│   │   └── AppNavigator.js         ← Role-based bottom-tab navigation
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── doctor/
│   │   │   ├── DoctorDashboard.js  ← Stats + today's/upcoming appointments
│   │   │   ├── MySchedule.js       ← Filter appointments by status
│   │   │   ├── AttendanceScreen.js ← Monthly view + mark today
│   │   │   └── MyProfile.js        ← Professional details + sign out
│   │   ├── receptionist/
│   │   │   ├── ReceptionistDashboard.js
│   │   │   └── PatientsList.js     ← Searchable patient list
│   │   └── patient/
│   │       ├── PatientDashboard.js ← Upcoming + book appointment
│   │       ├── BookAppointment.js  ← Doctor picker + date/time slots
│   │       └── PatientProfile.js   ← Personal info + sign out
│   ├── components/
│   │   ├── StatCard.js
│   │   ├── AppointmentCard.js
│   │   └── AttendanceCard.js
│   └── theme.js                    ← Colors, sizes, shadows
```

## Role-Based Navigation

| Role         | Tabs                                          |
|--------------|-----------------------------------------------|
| Doctor       | Dashboard · Schedule · Attendance · Profile   |
| Receptionist | Dashboard · Patients · Appointments           |
| Patient      | Home · Book Appointment · Profile             |
| Admin        | ⛔ Web portal only (shows message)            |

## Setup

### Prerequisites
- Node.js 20.19.4+ (recommended: latest Node 20 LTS)
- Expo CLI via `npx expo`
- Rails API running on port `3001`
- Android Studio emulator and/or Expo Go on Android/iOS devices

### 1. Configure API URL (no source edits needed)

Set `EXPO_PUBLIC_API_BASE_URL` before launching Expo.

```bash
# Android emulator (default fallback in code)
export EXPO_PUBLIC_API_BASE_URL=http://10.0.2.2:3001/api/v1

# iOS simulator (default fallback in code)
export EXPO_PUBLIC_API_BASE_URL=http://127.0.0.1:3001/api/v1

# Physical device on same WiFi (replace with your Mac IP)
export EXPO_PUBLIC_API_BASE_URL=http://192.168.1.X:3001/api/v1
```

If `EXPO_PUBLIC_API_BASE_URL` is not set, the app falls back to:
- Android: `http://10.0.2.2:3001/api/v1`
- iOS: `http://127.0.0.1:3001/api/v1`

### 2. Start Rails backend

```bash
cd /path/to/Hospital_app
bin/rails server -p 3001
```

### 3. Run mobile app

```bash
cd mobile
npm install
npx expo start
```

Then choose one:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR with Expo Go on Android/iOS physical devices

### 4. Install on physical devices

#### Android
- Install **Expo Go** from Play Store and scan the Expo QR.
- For a shareable APK/AAB, use EAS build:

```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

#### iOS
- Install **Expo Go** from App Store and scan the Expo QR.
- For installable IPA/TestFlight build:

```bash
npm install -g eas-cli
eas login
eas build --platform ios --profile preview
```

## API Endpoints Used

| Method | Endpoint                      | Used By               |
|--------|-------------------------------|-----------------------|
| POST   | /api/v1/auth/sign_in          | Login                 |
| DELETE | /api/v1/auth/sign_out         | Logout                |
| GET    | /api/v1/dashboard             | All dashboards        |
| GET    | /api/v1/profile               | Profile screens       |
| GET    | /api/v1/appointments          | Schedule/appointments |
| POST   | /api/v1/appointments          | Book appointment      |
| PATCH  | /api/v1/appointments/:id      | Update status         |
| GET    | /api/v1/attendances           | Attendance list       |
| POST   | /api/v1/attendances           | Mark attendance       |
| PATCH  | /api/v1/attendances/:id       | Edit attendance       |
| GET    | /api/v1/doctors               | Doctor list           |
| GET    | /api/v1/patients              | Patient list          |

## Test Credentials (from seeds)

| Role         | Email                    | Password   |
|--------------|--------------------------|------------|
| Doctor       | dr.sharma@hospital.com   | password123|
| Patient      | patient1@example.com     | password123|
| Receptionist | receptionist@hospital.com| password123|
