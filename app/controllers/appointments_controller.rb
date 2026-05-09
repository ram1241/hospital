class AppointmentsController < ApplicationController
  before_action :set_appointment, only: %i[show edit update destroy]

  def index
    authorize Appointment
    scope = policy_scope(Appointment).includes(:patient, :doctor)
    scope = scope.ordered

    # Filters
    if params[:status].present?
      scope = scope.where(status: params[:status])
    end
    if params[:doctor_id].present?
      scope = scope.for_doctor(params[:doctor_id])
    end
    if params[:date].present?
      date = Date.parse(params[:date]) rescue nil
      scope = scope.where(appointment_date: date.beginning_of_day..date.end_of_day) if date
    end

    @pagy, @appointments = pagy(scope)
    @doctors = Doctor.ordered
  end

  def show
    authorize @appointment
  end

  def new
    @appointment = Appointment.new
    authorize @appointment
    @doctors  = Doctor.ordered.includes(:department)
    @patients = Patient.ordered
  end

  def create
    @appointment = Appointment.new(appointment_params)
    authorize @appointment

    # If current user is a patient, auto-assign their patient record
    if current_user.patient? && current_user.patient
      @appointment.patient = current_user.patient
    end

    if @appointment.save
      redirect_to @appointment, notice: "Appointment was successfully booked."
    else
      @doctors  = Doctor.ordered.includes(:department)
      @patients = Patient.ordered
      render :new, status: :unprocessable_entity
    end
  end

  def edit
    authorize @appointment
    @doctors  = Doctor.ordered.includes(:department)
    @patients = Patient.ordered
  end

  def update
    authorize @appointment

    if @appointment.update(appointment_params)
      redirect_to @appointment, notice: "Appointment was successfully updated."
    else
      @doctors  = Doctor.ordered.includes(:department)
      @patients = Patient.ordered
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    authorize @appointment
    @appointment.destroy
    redirect_to appointments_path, notice: "Appointment was successfully cancelled."
  end

  private

  def set_appointment
    @appointment = Appointment.find(params[:id])
  end

  def appointment_params
    params.require(:appointment).permit(
      :patient_id, :doctor_id, :appointment_date,
      :status, :reason, :notes
    )
  end
end