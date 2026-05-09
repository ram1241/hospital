class PatientsController < ApplicationController
  before_action :set_patient, only: %i[show edit update destroy]

  def index
    authorize Patient
    @pagy, @patients = pagy(Patient.ordered.includes(:user))
  end

  def show
    authorize @patient
    @appointments = Appointment.for_patient(@patient.id).ordered.limit(10).includes(:doctor)
  end

  def new
    @patient = Patient.new
    authorize @patient
  end

  def create
    @patient = Patient.new(patient_params)
    authorize @patient

    if @patient.save
      redirect_to @patient, notice: "Patient was successfully registered."
    else
      render :new, status: :unprocessable_entity
    end
  end

  def edit
    authorize @patient
  end

  def update
    authorize @patient

    if @patient.update(patient_params)
      redirect_to @patient, notice: "Patient profile was successfully updated."
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    authorize @patient
    @patient.destroy
    redirect_to patients_path, notice: "Patient was successfully removed."
  end

  private

  def set_patient
    @patient = Patient.find(params[:id])
  end

  def patient_params
    params.require(:patient).permit(
      :user_id, :first_name, :last_name, :date_of_birth, :gender,
      :phone, :address, :blood_group,
      :emergency_contact_name, :emergency_contact_phone
    )
  end
end