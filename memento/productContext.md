# Product Context

## Why This Project Exists
Hospitals and clinics need a centralized system to manage their daily operations — tracking patients, scheduling doctor appointments, organizing departments, and controlling staff access. This app replaces paper-based or fragmented spreadsheet workflows.

## Problems It Solves
1. **Disorganized patient records** — Central registry for all patient data
2. **Appointment chaos** — Structured booking with doctor availability
3. **Access control** — Staff see only what their role permits
4. **Department visibility** — Clear assignment of doctors to departments

## How It Should Work

### User Journeys

**Admin**
- Logs in → sees full dashboard (counts of patients, doctors, appointments)
- Can manage all entities: create/edit/delete departments, doctors, patients, appointments
- Can manage user accounts and assign roles

**Doctor**
- Logs in → sees their own appointment schedule
- Can view their patient list
- Can update appointment status (confirm, complete, cancel)

**Receptionist**
- Logs in → can register new patients
- Can book appointments on behalf of patients
- Can view and manage appointment calendar

**Patient**
- Logs in → can view their own appointments
- Can book new appointments with available doctors
- Can view their profile

## User Experience Goals
- Fast, intuitive navigation with a clear sidebar menu
- Role-aware UI: menus and actions change based on role
- Confirmation dialogs before destructive actions
- Flash messages for all actions (success/error)
- Responsive layout that works on tablets (used at reception desks)