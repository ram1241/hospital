module Api
  module V1
    class AttendancesController < BaseController
      before_action :set_attendance, only: %i[show update destroy]

      def index
        authorize Attendance
        scope = policy_scope(Attendance).includes(:doctor)

        scope = scope.for_doctor(params[:doctor_id]) if params[:doctor_id].present? && current_user.admin?

        year  = (params[:year]  || Date.current.year).to_i
        month = (params[:month] || Date.current.month).to_i
        scope = scope.for_month(year, month).ordered

        @pagy, attendances = pagy(scope, limit: 31)

        summary = {
          present:  scope.present.count,
          absent:   scope.absent.count,
          leave:    scope.leave.count,
          half_day: scope.half_day.count,
          total:    scope.count
        }

        render json: {
          attendances: attendances.map { |a| attendance_json(a) },
          summary:     summary,
          month:       month,
          year:        year
        }
      end

      def show
        authorize @attendance
        render json: { attendance: attendance_json(@attendance) }
      end

      def create
        @attendance = Attendance.new(attendance_params)
        if current_user.doctor? && current_user.doctor
          @attendance.doctor = current_user.doctor
        end
        authorize @attendance

        if @attendance.save
          render json: { message: "Attendance marked.", attendance: attendance_json(@attendance) },
                 status: :created
        else
          render_error(@attendance.errors.full_messages)
        end
      end

      def update
        authorize @attendance

        if @attendance.update(attendance_params)
          render json: { message: "Attendance updated.", attendance: attendance_json(@attendance) }
        else
          render_error(@attendance.errors.full_messages)
        end
      end

      def destroy
        authorize @attendance
        @attendance.destroy
        render json: { message: "Attendance record deleted." }
      end

      private

      def set_attendance
        @attendance = Attendance.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render_not_found("Attendance")
      end

      def attendance_params
        permitted = %i[date status check_in check_out notes]
        permitted << :doctor_id if current_user.admin?
        params.require(:attendance).permit(permitted)
      end

      def attendance_json(att)
        {
          id:          att.id,
          date:        att.date,
          status:      att.status,
          check_in:    att.check_in&.strftime("%H:%M"),
          check_out:   att.check_out&.strftime("%H:%M"),
          duration:    att.duration,
          notes:       att.notes,
          doctor_name: att.doctor.full_name
        }
      end
    end
  end
end