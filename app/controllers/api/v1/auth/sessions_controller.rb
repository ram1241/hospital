module Api
  module V1
    module Auth
      class SessionsController < Devise::SessionsController
        respond_to :json
        skip_before_action :verify_authenticity_token
        skip_before_action :authenticate_user!, only: :create

        public

        def create
          user = User.find_for_database_authentication(email: sign_in_params[:email].to_s.strip.downcase)

          if user&.valid_password?(sign_in_params[:password])
            sign_in(resource_name, user)

            render json: {
              message: "Logged in successfully.",
              user: user_payload(user)
            }, status: :ok
          else
            render json: { error: "Invalid email or password." }, status: :unauthorized
          end
        end

        private

        def sign_in_params
          params.require(:user).permit(:email, :password)
        end

        def respond_to_on_destroy
          if current_user
            render json: { message: "Logged out successfully." }, status: :ok
          else
            render json: { message: "Logged out." }, status: :ok
          end
        end

        def user_payload(user)
          {
            id:           user.id,
            email:        user.email,
            role:         user.role,
            full_name:    user.full_name,
            display_role: user.display_role,
            doctor_id:    user.doctor&.id,
            patient_id:   user.patient&.id
          }
        end
      end
    end
  end
end