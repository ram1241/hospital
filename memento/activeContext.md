# Active Context

## Current Work Focus
**Phase 5 COMPLETE** — Attendance Management + React Native Android App + Rails JSON API

## What Was Just Built

### 1. Attendance Management (Rails)
- `Attendance` model with statuses: present / absent / leave / half_day
- `AttendancesController` — doctors mark their own; admin sees all
- `AttendancePolicy` — Pundit-based access control
- Views: index (monthly view with summary cards), new, edit, _form
- `attendance_status_badge` helper
- Migration: `attendances` table with doctor_id + date unique index

### 2. Rails JSON API (`/api/v1/`)
- **JWT auth** via `devise-jwt` (v0.13)
- **CORS** via `rack-cors` (all origins, exposes Authorization header)
- `Api::V1::BaseController` — base with Pundit + JSON error responses
- **Auth**: `POST /api/v1/auth/sign_in` → returns JWT + user payload
- **Endpoints**: appointments, attendances, doctors, patients, departments, dashboard, profile
- JTI column on users for JWT revocation

### 3. React Native App (`mobile/`)
- **Framework**: Expo (blank template) + React Navigation
- **Role-based navigation**:
  - Doctor → 4 tabs: Dashboard, Schedule, Attendance, Profile
  - Receptionist → 3 tabs: Dashboard, Patients, Appointments
  - Patient → 3 tabs: Home, Book Appointment, Profile
  - Admin → blocked with message (web-portal only)
- **Screens built**:
  - `LoginScreen` — JWT login, stores token in AsyncStorage
  - Doctor: `DoctorDashboard`, `MySchedule`, `AttendanceScreen`, `MyProfile`
  - Receptionist: `ReceptionistDashboard`, `PatientsList`
  - Patient: `PatientDashboard`, `BookAppointment`, `PatientProfile`
- **Components**: `StatCard`, `AppointmentCard`, `AttendanceCard`
- **Theme**: centralized colors, sizes, shadows in `src/theme.js`

### 4. Responsive Web UI
- Role-based sidebar navigation via `sidebar_nav_items()` helper
- Bottom navigation bar for non-admin roles on mobile (≤1023px)
- Mobile sidebar: slide-in overlay with close button + backdrop
- CSS: complete mobile-first responsive design
- `hide-mobile` / `show-mobile` utility classes for table↔card switching

## Server Running
- Rails: Port **3001** — http://localhost:3001
- API base: http://10.0.2.2:3001/api/v1 (Android emulator)

## Active Decisions
- JWT revocation uses JTI matcher strategy
- Admin role is web-only; mobile app shows informational message
- Attendance: one record per doctor per day (unique index enforced)
- React Native uses Expo managed workflow for easy Android builds

## Next Steps / Potential Improvements
- Add appointment detail screen in mobile app
- Add receptionist profile screen
- Add push notifications (Expo Notifications)
- Add doctor edit profile form in mobile
- Patient appointment cancellation in mobile
- Admin mobile app (separate or admin-only routes)