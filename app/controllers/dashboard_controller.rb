class DashboardController < ApplicationController
  def index
    @total_patients    = Patient.count
    @total_doctors     = Doctor.count
    @total_departments = Department.count
    @total_appointments = Appointment.count

    @today_appointments = Appointment.today.includes(:patient, :doctor)
    @upcoming_appointments = Appointment.upcoming.limit(5).includes(:patient, :doctor)

    if current_user.doctor?
      @doctor = current_user.doctor
      if @doctor
        @my_appointments = Appointment.for_doctor(@doctor.id).upcoming.limit(10).includes(:patient)
        @my_today = Appointment.for_doctor(@doctor.id).today.includes(:patient)
      end
    elsif current_user.patient?
      @patient = current_user.patient
      if @patient
        @my_appointments = Appointment.for_patient(@patient.id).upcoming.limit(10).includes(:doctor)
      end
    end
  end
end