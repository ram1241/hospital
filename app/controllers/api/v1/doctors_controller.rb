module Api
  module V1
    class DoctorsController < BaseController
      before_action :set_doctor, only: %i[show update]

      def index
        authorize Doctor
        @pagy, doctors = pagy(Doctor.ordered.includes(:department, :user), limit: 20)
        render json: {
          doctors: doctors.map { |d| doctor_json(d) },
          meta: { current_page: @pagy.page, total_pages: @pagy.pages, total_count: @pagy.count }
        }
      end

      def show
        authorize @doctor
        render json: { doctor: doctor_json(@doctor, detailed: true) }
      end

      def update
        authorize @doctor
        if @doctor.update(doctor_params)
          render json: { message: "Profile updated.", doctor: doctor_json(@doctor) }
        else
          render_error(@doctor.errors.full_messages)
        end
      end

      private

      def set_doctor
        @doctor = Doctor.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render_not_found("Doctor")
      end

      def doctor_params
        params.require(:doctor).permit(
          :first_name, :last_name, :specialization,
          :license_number, :phone, :bio, :department_id
        )
      end

      def doctor_json(doc, detailed: false)
        data = {
          id:             doc.id,
          full_name:      doc.full_name,
          specialization: doc.specialization,
          department:     doc.department&.name,
          phone:          doc.phone,
          license_number: doc.license_number
        }
        if detailed
          data.merge!(
            bio:        doc.bio,
            department_id: doc.department_id,
            user_id:    doc.user_id
          )
        end
        data
      end
    end
  end
end