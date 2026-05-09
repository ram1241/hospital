module Api
  module V1
    class AppointmentsController < BaseController
      before_action :set_appointment, only: %i[show update destroy]

      def index
        authorize Appointment
        scope = policy_scope(Appointment).includes(:patient, :doctor).ordered

        scope = scope.where(status: params[:status]) if params[:status].present?
        scope = scope.for_doctor(params[:doctor_id]) if params[:doctor_id].present?
        if params[:date].present?
          date = Date.parse(params[:date]) rescue nil
          scope = scope.where(appointment_date: date.beginning_of_day..date.end_of_day) if date
        end

        @pagy, appointments = pagy(scope, limit: 20)

        render json: {
          appointments: appointments.map { |a| appointment_json(a) },
          meta:         pagy_metadata(@pagy)
        }
      end

      def show
        authorize @appointment
        render json: { appointment: appointment_json(@appointment) }
      end

      def create
        @appointment = Appointment.new(appointment_params)
        authorize @appointment

        if current_user.patient? && current_user.patient
          @appointment.patient = current_user.patient
        end

        if @appointment.save
          render json: { message: "Appointment booked.", appointment: appointment_json(@appointment) },
                 status: :created
        else
          render_error(@appointment.errors.full_messages)
        end
      end

      def update
        authorize @appointment

        if @appointment.update(appointment_params)
          render json: { message: "Appointment updated.", appointment: appointment_json(@appointment) }
        else
          render_error(@appointment.errors.full_messages)
        end
      end

      def destroy
        authorize @appointment
        @appointment.destroy
        render json: { message: "Appointment cancelled." }
      end

      private

      def set_appointment
        @appointment = Appointment.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render_not_found("Appointment")
      end

      def appointment_params
        params.require(:appointment).permit(
          :patient_id, :doctor_id, :appointment_date, :status, :reason, :notes
        )
      end

      def appointment_json(appt)
        {
          id:               appt.id,
          appointment_date: appt.appointment_date,
          formatted_date:   appt.formatted_date,
          status:           appt.status,
          reason:           appt.reason,
          notes:            appt.notes,
          doctor:  { id: appt.doctor.id,  name: appt.doctor.full_name,
                     specialization: appt.doctor.specialization },
          patient: { id: appt.patient.id, name: appt.patient.full_name }
        }
      end

      def pagy_metadata(pagy)
        {
          current_page: pagy.page,
          total_pages:  pagy.pages,
          total_count:  pagy.count
        }
      end
    end
  end
end