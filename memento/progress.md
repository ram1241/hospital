# Progress

## Current Status
🟢 **Phase 1-5 COMPLETE** — Full hospital management system + React Native Android app.

## What Works

### Rails Backend (Web + API)
- ✅ Rails 8.0.5 running on port 3001
- ✅ Devise authentication (sign in, sign up, sign out)
- ✅ User roles: admin, doctor, receptionist, patient
- ✅ Full CRUD: Departments, Doctors, Patients, Appointments
- ✅ **Attendance Management** — doctors mark own; admin sees all
- ✅ Pundit authorization (all models incl. Attendance)
- ✅ Pagy pagination on all index pages
- ✅ Role-based dashboard
- ✅ **JWT API** (`devise-jwt`) at `/api/v1/`
- ✅ **CORS** configured for React Native
- ✅ API endpoints: auth, dashboard, profile, appointments, attendances, doctors, patients, departments
- ✅ **Mobile-first responsive UI** with bottom nav for non-admin roles
- ✅ Role-based sidebar navigation via `sidebar_nav_items()` helper
- ✅ Attendance views: monthly summary, mark today, edit/delete

### React Native App (`mobile/`)
- ✅ Expo blank template, Node 20
- ✅ React Navigation (bottom tabs + native stack)
- ✅ JWT auth with AsyncStorage persistence
- ✅ Role-based navigation:
  - Doctor: Dashboard, Schedule, Attendance, Profile
  - Receptionist: Dashboard, Patients, Appointments
  - Patient: Home, Book Appointment, Profile
  - Admin: blocked (web only message)
- ✅ All screens built and connected to API
- ✅ Centralized theme (`src/theme.js`)

## File Map
```
app/
  models/          user.rb, department.rb, doctor.rb, patient.rb,
                   appointment.rb, attendance.rb
  controllers/
    application_controller.rb, dashboard_controller.rb,
    departments_controller.rb, doctors_controller.rb,
    patients_controller.rb, appointments_controller.rb,
    attendances_controller.rb
    users/sessions_controller.rb, users/registrations_controller.rb
    api/v1/base_controller.rb
    api/v1/auth/sessions_controller.rb
    api/v1/auth/registrations_controller.rb
    api/v1/dashboard_controller.rb, profile_controller.rb,
    api/v1/appointments_controller.rb, attendances_controller.rb,
    api/v1/doctors_controller.rb, patients_controller.rb,
    api/v1/departments_controller.rb
  policies/        all 6 policies incl. attendance_policy.rb
  views/
    layouts/       application.html.erb (mobile-first responsive)
    dashboard/     index.html.erb
    attendances/   index, new, edit, _form
    [all other CRUD views]
  helpers/         application_helper.rb (attendance_status_badge,
                   sidebar_nav_items)
  assets/
    stylesheets/   application.css (mobile-first, bottom nav, CSS vars)

config/
  routes.rb          (web + API v1 namespaced routes)
  initializers/
    devise_jwt.rb    (JWT config)
    cors.rb          (rack-cors config)

db/
  migrations/        20260508114649_create_attendances.rb
                     20260508115600_add_jti_to_users.rb

mobile/
  App.js
  src/
    api/             client.js, auth.js, appointments.js,
                     attendances.js, dashboard.js
    context/         AuthContext.js
    navigation/      AppNavigator.js
    screens/
      LoginScreen.js
      doctor/        DoctorDashboard, MySchedule, AttendanceScreen, MyProfile
      receptionist/  ReceptionistDashboard, PatientsList
      patient/       PatientDashboard, BookAppointment, PatientProfile
    components/      StatCard, AppointmentCard, AttendanceCard
    theme.js
  README.md
```

## Known Issues
- Port 3000 is occupied on dev machine → use port 3001
- Mobile app API_BASE_URL must be set to `10.0.2.2:3001` for emulator or LAN IP for physical device

## What's Left (V2)
- [ ] Appointment detail screen in mobile
- [ ] Doctor edit profile form in mobile
- [ ] Receptionist profile + sign out screen
- [ ] Push notifications (Expo Notifications)
- [ ] Patient appointment cancellation in mobile
- [ ] Admin user management page (web)
- [ ] Search on patients/doctors (web)
- [ ] Turbo Stream live status updates
- [ ] EAS build configuration for APK distribution

## Milestones
| Milestone | Status |
|-----------|--------|
| Memento docs created | ✅ Done |
| Models + Migrations | ✅ Done |
| Devise Auth + Policies | ✅ Done |
| Controllers + Views | ✅ Done |
| CSS (mobile-first responsive) | ✅ Done |
| Seeds + Routes | ✅ Done |
| Attendance Management | ✅ Done |
| Rails JSON API (JWT) | ✅ Done |
| React Native App (Expo) | ✅ Done |
| App runs end-to-end (web) | ✅ Verified |