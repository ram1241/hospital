module Api
  module V1
    class BaseController < ApplicationController
      # Skip browser check and CSRF for API
      skip_before_action :verify_authenticity_token
      skip_before_action :authenticate_user!
      protect_from_forgery with: :null_session

      # Authenticate using the Devise scope generated for the namespaced API routes.
      before_action :authenticate_api_user!

      respond_to :json

      private

      def authenticate_api_user!
        token = Warden::JWTAuth::HeaderParser.from_env(request.env)
        return render_unauthorized unless token

        @current_user = Warden::JWTAuth::UserDecoder.new.call(token, :api_v1_user, nil)
      rescue JWT::DecodeError, Warden::JWTAuth::Errors::RevokedToken,
             Warden::JWTAuth::Errors::NilUser, Warden::JWTAuth::Errors::WrongScope,
             Warden::JWTAuth::Errors::WrongAud
        render_unauthorized
      end

      def current_user
        @current_user
      end

      def render_unauthorized
        render json: { error: "Unauthorized" }, status: :unauthorized
      end

      def render_not_found(resource = "Resource")
        render json: { error: "#{resource} not found" }, status: :not_found
      end

      def render_error(errors, status = :unprocessable_entity)
        render json: { errors: errors }, status: status
      end

      # Override to send JSON 401 instead of redirect
      def user_not_authorized
        render json: { error: "You are not authorized to perform this action." },
               status: :forbidden
      end
    end
  end
end