module Api
  module V1
    class DepartmentsController < BaseController
      before_action :set_department, only: %i[show]

      def index
        authorize Department
        departments = Department.all.order(:name)
        render json: {
          departments: departments.map { |d| { id: d.id, name: d.name, description: d.description,
                                               doctors_count: d.doctors.count } }
        }
      end

      def show
        authorize @department
        render json: {
          department: {
            id:           @department.id,
            name:         @department.name,
            description:  @department.description,
            doctors:      @department.doctors.map { |d| { id: d.id, full_name: d.full_name,
                                                           specialization: d.specialization } }
          }
        }
      end

      private

      def set_department
        @department = Department.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render_not_found("Department")
      end
    end
  end
end