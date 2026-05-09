module Api
  module V1
    class ProfileController < BaseController
      def show
        render json: {
          user: {
            id:           current_user.id,
            email:        current_user.email,
            role:         current_user.role,
            full_name:    current_user.full_name,
            display_role: current_user.display_role
          },
          doctor:  current_user.doctor? ? doctor_detail(current_user.doctor) : nil,
          patient: current_user.patient? ? patient_detail(current_user.patient) : nil
        }
      end

      def update
        if current_user.update(profile_params)
          render json: { message: "Profile updated.", user: { email: current_user.email } }
        else
          render_error(current_user.errors.full_messages)
        end
      end

      private

      def profile_params
        params.require(:user).permit(:email, :password, :password_confirmation, :current_password)
      end

      def doctor_detail(doc)
        return nil unless doc
        {
          id:             doc.id,
          full_name:      doc.full_name,
          specialization: doc.specialization,
          license_number: doc.license_number,
          phone:          doc.phone,
          bio:            doc.bio,
          department:     doc.department&.name
        }
      end

      def patient_detail(pat)
        return nil unless pat
        {
          id:                     pat.id,
          full_name:              pat.full_name,
          date_of_birth:          pat.date_of_birth,
          gender:                 pat.gender,
          phone:                  pat.phone,
          blood_group:            pat.blood_group,
          address:                pat.address,
          emergency_contact_name: pat.emergency_contact_name,
          emergency_contact_phone: pat.emergency_contact_phone
        }
      end
    end
  end
end