class DoctorsController < ApplicationController
  before_action :set_doctor, only: %i[show edit update destroy]

  def index
    authorize Doctor
    @pagy, @doctors = pagy(
      Doctor.ordered.includes(:department, :user)
    )
  end

  def show
    authorize @doctor
    @appointments = Appointment.for_doctor(@doctor.id).upcoming.limit(10).includes(:patient)
  end

  def new
    @doctor = Doctor.new
    authorize @doctor
  end

  def create
    @doctor = Doctor.new(doctor_params)
    authorize @doctor

    if @doctor.save
      redirect_to @doctor, notice: "Doctor was successfully registered."
    else
      render :new, status: :unprocessable_entity
    end
  end

  def edit
    authorize @doctor
  end

  def update
    authorize @doctor

    if @doctor.update(doctor_params)
      redirect_to @doctor, notice: "Doctor profile was successfully updated."
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    authorize @doctor
    @doctor.destroy
    redirect_to doctors_path, notice: "Doctor was successfully removed."
  end

  private

  def set_doctor
    @doctor = Doctor.find(params[:id])
  end

  def doctor_params
    params.require(:doctor).permit(
      :user_id, :department_id, :first_name, :last_name,
      :specialization, :license_number, :phone, :bio
    )
  end
end