# System Patterns

## Architecture Overview
Standard Rails MVC monolith with Hotwire for frontend interactivity.

```
Browser ─── Turbo ──► Rails Router
                          │
                    Controllers (CRUD)
                          │
               ┌──────────┼──────────┐
            Models      Policies    Views
           (ActiveRecord) (Pundit)  (ERB + Turbo)
                          │
                       SQLite3
```

## Data Model

```
User (Devise)
  ├── role: enum [admin, doctor, receptionist, patient]
  ├── has_one :doctor_profile (if role == doctor)
  └── has_one :patient_profile (if role == patient)

Department
  ├── name: string
  ├── description: text
  └── has_many :doctors

Doctor
  ├── belongs_to :user
  ├── belongs_to :department
  ├── specialization: string
  ├── license_number: string
  └── has_many :appointments

Patient
  ├── belongs_to :user
  ├── first_name, last_name: string
  ├── date_of_birth: date
  ├── gender: string
  ├── phone: string
  ├── address: text
  └── has_many :appointments

Appointment
  ├── belongs_to :patient
  ├── belongs_to :doctor
  ├── appointment_date: datetime
  ├── status: enum [pending, confirmed, completed, cancelled]
  ├── reason: text
  └── notes: text
```

## Key Design Patterns

### Authentication (Devise)
- `User` model with Devise modules: database_authenticatable, registerable, recoverable, rememberable, validatable
- Role stored as integer enum on User: `admin=0, doctor=1, receptionist=2, patient=3`
- After sign-in redirect based on role

### Authorization (Pundit)
- One policy class per model in `app/policies/`
- `ApplicationPolicy` base class with default deny
- Controllers call `authorize @record` before every action
- Views use `policy(@record).action?` to show/hide buttons
- `ApplicationController` includes `Pundit::Authorization` and handles `Pundit::NotAuthorizedError`

### Pagination (Pagy)
- `ApplicationController` includes `Pagy::Backend`
- `ApplicationHelper` includes `Pagy::Frontend`
- All index actions use `@pagy, @records = pagy(Model.all)`

### Flash Messages
- Success: `flash[:notice]`
- Error: `flash[:alert]`
- Rendered in `application.html.erb` layout

## Controller Structure
```
app/controllers/
  application_controller.rb      ← Pundit + Pagy includes
  dashboard_controller.rb        ← Role-based dashboard
  departments_controller.rb      ← CRUD (admin only)
  doctors_controller.rb          ← CRUD (admin manages, doctor views own)
  patients_controller.rb         ← CRUD (admin/receptionist)
  appointments_controller.rb     ← CRUD (all roles, scoped)
```

## Routes Pattern
```ruby
devise_for :users
root to: "dashboard#index"

resources :departments
resources :doctors
resources :patients
resources :appointments
```

## View Structure
```
app/views/
  layouts/
    application.html.erb   ← Main layout with nav sidebar
  dashboard/
    index.html.erb         ← Role-specific dashboard
  departments/             ← Standard CRUD views
  doctors/
  patients/
  appointments/
  shared/
    _flash.html.erb        ← Flash messages partial
    _pagination.html.erb   ← Pagy nav partial
```

## CSS Architecture
- Single `application.css` with custom properties (CSS variables)
- Sections: reset, layout, sidebar, cards, tables, forms, buttons, badges
- Color system based on hospital theme (blues and whites)