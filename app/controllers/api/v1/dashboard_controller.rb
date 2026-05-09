module Api
  module V1
    class DashboardController < BaseController
      def index
        data = {}

        if current_user.doctor?
          doctor = current_user.doctor
          if doctor
            data = {
              role: "doctor",
              doctor: {
                id:             doctor.id,
                full_name:      doctor.full_name,
                specialization: doctor.specialization,
                department:     doctor.department&.name
              },
              stats: {
                today_appointments:    Appointment.for_doctor(doctor.id).today.count,
                upcoming_appointments: Appointment.for_doctor(doctor.id).upcoming.count,
                total_patients:        Appointment.for_doctor(doctor.id).select(:patient_id).distinct.count
              },
              today_appointments: appointments_json(
                Appointment.for_doctor(doctor.id).today.includes(:patient).limit(10)
              ),
              upcoming_appointments: appointments_json(
                Appointment.for_doctor(doctor.id).upcoming.includes(:patient).limit(5)
              )
            }
          end

        elsif current_user.receptionist?
          data = {
            role: "receptionist",
            stats: {
              total_patients:      Patient.count,
              total_doctors:       Doctor.count,
              today_appointments:  Appointment.today.count,
              pending_appointments: Appointment.where(status: :pending).count
            },
            today_appointments: appointments_json(
              Appointment.today.includes(:patient, :doctor).limit(10)
            )
          }

        elsif current_user.patient?
          patient = current_user.patient
          if patient
            data = {
              role: "patient",
              patient: {
                id:         patient.id,
                full_name:  patient.full_name,
                blood_group: patient.blood_group
              },
              stats: {
                upcoming_appointments: Appointment.for_patient(patient.id).upcoming.count,
                total_appointments:    Appointment.for_patient(patient.id).count
              },
              upcoming_appointments: appointments_json(
                Appointment.for_patient(patient.id).upcoming.includes(:doctor).limit(5)
              )
            }
          end
        end

        render json: data
      end

      private

      def appointments_json(appointments)
        appointments.map do |appt|
          {
            id:               appt.id,
            appointment_date: appt.appointment_date,
            formatted_date:   appt.formatted_date,
            status:           appt.status,
            reason:           appt.reason,
            doctor_name:      appt.respond_to?(:doctor) ? appt.doctor&.full_name : nil,
            patient_name:     appt.respond_to?(:patient) ? appt.patient&.full_name : nil
          }
        end
      end
    end
  end
end