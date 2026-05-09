class ReportsController < ApplicationController
  def index
    authorize :report, :index?

    @total_appointments = Appointment.count
    @total_patients     = Patient.count
    @total_doctors      = Doctor.count
    @appointments_by_status = Appointment.group(:status).count
    @appointments_this_month = Appointment.where(
      appointment_date: Time.current.beginning_of_month..Time.current.end_of_month
    ).count
  end

  def appointments
    authorize :report, :appointments?

    scope = Appointment.includes(:patient, :doctor)

    if params[:date_from].present?
      date_from = Date.parse(params[:date_from]) rescue nil
      scope = scope.where("appointment_date >= ?", date_from.beginning_of_day) if date_from
    end

    if params[:date_to].present?
      date_to = Date.parse(params[:date_to]) rescue nil
      scope = scope.where("appointment_date <= ?", date_to.end_of_day) if date_to
    end

    scope = scope.where(status: params[:status]) if params[:status].present?
    scope = scope.where(doctor_id: params[:doctor_id]) if params[:doctor_id].present?

    @by_status = scope.group(:status).count
    @by_doctor = scope.joins(:doctor)
                      .group("doctors.first_name", "doctors.last_name")
                      .count
                      .transform_keys { |fn, ln| "#{fn} #{ln}" }

    @pagy, @appointments = pagy(scope.order(appointment_date: :desc))
    @doctors = Doctor.ordered
    @total = scope.count
  end

  def doctors
    authorize :report, :doctors?

    @doctors = Doctor.includes(:department, :appointments).ordered
    @doctor_stats = @doctors.map do |doctor|
      appts = doctor.appointments
      {
        doctor:      doctor,
        total:       appts.count,
        completed:   appts.completed.count,
        cancelled:   appts.cancelled.count,
        pending:     appts.pending.count,
        att_total:   doctor.attendances.count,
        att_present: doctor.attendances.present.count
      }
    end
  end

  def attendance
    authorize :report, :attendance?

    scope = Attendance.includes(:doctor)
    scope = scope.where(doctor_id: params[:doctor_id]) if params[:doctor_id].present?

    if params[:month].present? && params[:year].present?
      month = params[:month].to_i
      year  = params[:year].to_i
      scope = scope.where(date: Date.new(year, month).beginning_of_month..Date.new(year, month).end_of_month)
    elsif params[:year].present?
      year  = params[:year].to_i
      scope = scope.where(date: Date.new(year).beginning_of_year..Date.new(year).end_of_year)
    end

    @by_status  = scope.group(:status).count
    @by_doctor  = scope.joins(:doctor)
                       .group("doctors.first_name", "doctors.last_name", :status)
                       .count

    @pagy, @attendances = pagy(scope.order(date: :desc))
    @doctors = Doctor.ordered
    @months  = (1..12).map { |m| [Date::MONTHNAMES[m], m] }
    @years   = (2020..Date.current.year).to_a.reverse
    @total   = scope.count
  end

  def patients
    authorize :report, :patients?

    @total_patients  = Patient.count
    @by_gender       = Patient.group(:gender).count
    @by_blood_group  = Patient.group(:blood_group).count

    @new_by_month = Patient
      .where("created_at >= ?", 12.months.ago.beginning_of_month)
      .group("strftime('%Y-%m', created_at)")
      .order("strftime('%Y-%m', created_at)")
      .count

    @pagy, @patients = pagy(Patient.order(created_at: :desc))
  end
end