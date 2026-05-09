# frozen_string_literal: true
# Seeds — Hospital Management System
# Run: bin/rails db:seed

puts "Seeding database..."

# ── Admin User ──────────────────────────────────────────────────────────────
admin = User.find_or_create_by!(email: "admin@hospital.com") do |u|
  u.password = "password123"
  u.role = :admin
end
puts "  ✓ Admin: #{admin.email} (password: password123)"

# ── Departments ─────────────────────────────────────────────────────────────
departments_data = [
  { name: "Cardiology",       description: "Diagnosis and treatment of heart disorders and cardiovascular diseases." },
  { name: "Neurology",        description: "Care for disorders of the nervous system including brain and spinal cord." },
  { name: "Orthopedics",      description: "Treatment of musculoskeletal system conditions including bones and joints." },
  { name: "Pediatrics",       description: "Medical care for infants, children, and adolescents." },
  { name: "General Medicine", description: "Diagnosis and non-surgical treatment of diseases in adults." },
  { name: "Gynecology",       description: "Health of the female reproductive system." },
  { name: "Dermatology",      description: "Treatment of skin, hair, and nail conditions." },
  { name: "Emergency",        description: "Immediate treatment for acute illnesses and injuries." }
]

departments = departments_data.map do |d|
  dept = Department.find_or_create_by!(name: d[:name]) do |dep|
    dep.description = d[:description]
  end
  puts "  ✓ Department: #{dept.name}"
  dept
end

# ── Doctor Users ─────────────────────────────────────────────────────────────
doctors_data = [
  { email: "dr.sharma@hospital.com",    first_name: "Rajesh",  last_name: "Sharma",    specialization: "Cardiologist",    license_number: "MED001", phone: "+91-9876543201", dept: "Cardiology"       },
  { email: "dr.kumar@hospital.com",     first_name: "Priya",   last_name: "Kumar",     specialization: "Neurologist",     license_number: "MED002", phone: "+91-9876543202", dept: "Neurology"        },
  { email: "dr.patel@hospital.com",     first_name: "Amit",    last_name: "Patel",     specialization: "Orthopedic Surgeon", license_number: "MED003", phone: "+91-9876543203", dept: "Orthopedics"   },
  { email: "dr.reddy@hospital.com",     first_name: "Sunita",  last_name: "Reddy",     specialization: "Pediatrician",    license_number: "MED004", phone: "+91-9876543204", dept: "Pediatrics"       },
  { email: "dr.singh@hospital.com",     first_name: "Vikram",  last_name: "Singh",     specialization: "General Physician", license_number: "MED005", phone: "+91-9876543205", dept: "General Medicine" }
]

doctors_data.each do |d|
  user = User.find_or_create_by!(email: d[:email]) do |u|
    u.password = "password123"
    u.role = :doctor
  end
  dept = Department.find_by!(name: d[:dept])
  Doctor.find_or_create_by!(license_number: d[:license_number]) do |doc|
    doc.user          = user
    doc.department    = dept
    doc.first_name    = d[:first_name]
    doc.last_name     = d[:last_name]
    doc.specialization = d[:specialization]
    doc.phone         = d[:phone]
    doc.bio           = "Experienced #{d[:specialization]} with over 10 years of clinical practice."
  end
  puts "  ✓ Doctor: Dr. #{d[:first_name]} #{d[:last_name]} (#{d[:email]} / password123)"
end

# ── Receptionist User ──────────────────────────────────────────────────────
receptionist = User.find_or_create_by!(email: "receptionist@hospital.com") do |u|
  u.password = "password123"
  u.role = :receptionist
end
puts "  ✓ Receptionist: #{receptionist.email} (password: password123)"

# ── Patient Users ────────────────────────────────────────────────────────────
patients_data = [
  { email: "patient1@example.com", first_name: "Arjun",   last_name: "Mehta",    dob: "1985-04-12", gender: "Male",   phone: "+91-9876500001", blood_group: "O+",  address: "12 MG Road, Bangalore" },
  { email: "patient2@example.com", first_name: "Priya",   last_name: "Nair",     dob: "1992-07-23", gender: "Female", phone: "+91-9876500002", blood_group: "A+",  address: "45 Park Street, Chennai" },
  { email: "patient3@example.com", first_name: "Rohan",   last_name: "Desai",    dob: "1978-11-05", gender: "Male",   phone: "+91-9876500003", blood_group: "B+",  address: "78 Linking Road, Mumbai" },
  { email: "patient4@example.com", first_name: "Ananya",  last_name: "Gupta",    dob: "2000-02-18", gender: "Female", phone: "+91-9876500004", blood_group: "AB+", address: "23 Civil Lines, Delhi" },
  { email: "patient5@example.com", first_name: "Kartik",  last_name: "Rao",      dob: "1995-09-30", gender: "Male",   phone: "+91-9876500005", blood_group: "O-",  address: "56 Banjara Hills, Hyderabad" }
]

patients_data.each do |p|
  user = User.find_or_create_by!(email: p[:email]) do |u|
    u.password = "password123"
    u.role = :patient
  end
  Patient.find_or_create_by!(user: user) do |pat|
    pat.first_name  = p[:first_name]
    pat.last_name   = p[:last_name]
    pat.date_of_birth = Date.parse(p[:dob])
    pat.gender      = p[:gender]
    pat.phone       = p[:phone]
    pat.blood_group = p[:blood_group]
    pat.address     = p[:address]
  end
  puts "  ✓ Patient: #{p[:first_name]} #{p[:last_name]} (#{p[:email]} / password123)"
end

User.where(jti: [nil, ""]).find_each do |user|
  user.update_columns(jti: SecureRandom.uuid, updated_at: Time.current)
end

# ── Sample Appointments ──────────────────────────────────────────────────────
puts "\nCreating sample appointments..."

patients = Patient.all.to_a
doctors  = Doctor.all.to_a

if patients.any? && doctors.any?
  [
    { patient: patients[0], doctor: doctors[0], date: 2.days.from_now, status: :confirmed, reason: "Regular cardiac checkup",                           past: false },
    { patient: patients[1], doctor: doctors[1], date: 3.days.from_now, status: :pending,   reason: "Persistent headaches and dizziness",                past: false },
    { patient: patients[2], doctor: doctors[2], date: 5.days.from_now, status: :pending,   reason: "Knee pain evaluation",                              past: false },
    { patient: patients[3], doctor: doctors[3], date: 1.day.from_now,  status: :confirmed, reason: "Annual pediatric checkup",                          past: false },
    { patient: patients[4], doctor: doctors[4], date: 7.days.from_now, status: :pending,   reason: "General health consultation",                       past: false },
    { patient: patients[0], doctor: doctors[1], date: 1.week.ago,      status: :completed, reason: "Follow-up on previous neurological symptoms",       past: true  },
    { patient: patients[1], doctor: doctors[2], date: 2.weeks.ago,     status: :completed, reason: "Post-surgery follow-up",                            past: true  }
  ].each do |a|
    existing = Appointment.find_by(patient: a[:patient], doctor: a[:doctor], appointment_date: a[:date])
    unless existing
      appt = Appointment.new(
        patient:          a[:patient],
        doctor:           a[:doctor],
        appointment_date: a[:date],
        status:           a[:status],
        reason:           a[:reason]
      )
      appt.save(validate: !a[:past])
    end
    puts "  ✓ Appointment: #{a[:patient].full_name} → #{a[:doctor].full_name}"
  end
end

puts "\n✅ Seeding complete!"
puts "\nLogin credentials:"
puts "  Admin:        admin@hospital.com / password123"
puts "  Doctor:       dr.sharma@hospital.com / password123"
puts "  Receptionist: receptionist@hospital.com / password123"
puts "  Patient:      patient1@example.com / password123"
