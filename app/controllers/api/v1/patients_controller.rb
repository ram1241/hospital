module Api
  module V1
    class PatientsController < BaseController
      before_action :set_patient, only: %i[show]

      def index
        authorize Patient
        @pagy, patients = pagy(Patient.ordered, limit: 20)
        render json: {
          patients: patients.map { |p| patient_json(p) },
          meta: { current_page: @pagy.page, total_pages: @pagy.pages, total_count: @pagy.count }
        }
      end

      def show
        authorize @patient
        render json: { patient: patient_json(@patient, detailed: true) }
      end

      private

      def set_patient
        @patient = Patient.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render_not_found("Patient")
      end

      def patient_json(pat, detailed: false)
        data = {
          id:          pat.id,
          full_name:   pat.full_name,
          gender:      pat.gender,
          blood_group: pat.blood_group,
          phone:       pat.phone,
          age:         pat.respond_to?(:age) ? pat.age : nil
        }
        if detailed
          data.merge!(
            date_of_birth:           pat.date_of_birth,
            address:                 pat.address,
            emergency_contact_name:  pat.emergency_contact_name,
            emergency_contact_phone: pat.emergency_contact_phone
          )
        end
        data
      end
    end
  end
end