class AttendancesController < ApplicationController
  before_action :set_attendance, only: %i[show edit update destroy]

  def index
    authorize Attendance
    scope = policy_scope(Attendance).includes(:doctor)

    # Admin can filter by doctor
    if params[:doctor_id].present? && current_user.admin?
      scope = scope.for_doctor(params[:doctor_id])
    end

    # Month filter (default: current month)
    @year  = (params[:year]  || Date.current.year).to_i
    @month = (params[:month] || Date.current.month).to_i
    scope  = scope.for_month(@year, @month).ordered

    @pagy, @attendances = pagy(scope, limit: 31)
    @doctors = Doctor.ordered if current_user.admin?

    # Monthly summary
    @summary = {
      present:  scope.present.count,
      absent:   scope.absent.count,
      leave:    scope.leave.count,
      half_day: scope.half_day.count
    }
  end

  def show
    authorize @attendance
  end

  def new
    @attendance = Attendance.new(date: Date.current)
    # Doctor marks their own attendance
    if current_user.doctor?
      @attendance.doctor = current_user.doctor
    end
    authorize @attendance
    @doctors = Doctor.ordered if current_user.admin?
  end

  def create
    @attendance = Attendance.new(attendance_params)
    # Auto-assign doctor for doctor role
    if current_user.doctor? && current_user.doctor
      @attendance.doctor = current_user.doctor
    end
    authorize @attendance

    if @attendance.save
      redirect_to attendances_path, notice: "Attendance marked successfully."
    else
      @doctors = Doctor.ordered if current_user.admin?
      render :new, status: :unprocessable_entity
    end
  end

  def edit
    authorize @attendance
    @doctors = Doctor.ordered if current_user.admin?
  end

  def update
    authorize @attendance

    if @attendance.update(attendance_params)
      redirect_to attendances_path, notice: "Attendance updated successfully."
    else
      @doctors = Doctor.ordered if current_user.admin?
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    authorize @attendance
    @attendance.destroy
    redirect_to attendances_path, notice: "Attendance record removed."
  end

  private

  def set_attendance
    @attendance = Attendance.find(params[:id])
  end

  def attendance_params
    permitted = %i[date status check_in check_out notes]
    permitted << :doctor_id if current_user.admin?
    params.require(:attendance).permit(permitted)
  end
end