Devise::JWT.configure do |config|
  config.secret = Rails.application.credentials.secret_key_base
  config.dispatch_requests = [
    [ "POST", %r{^/api/v1/auth/sign_in$} ]
  ]
  config.revocation_requests = [
    [ "DELETE", %r{^/api/v1/auth/sign_out$} ]
  ]
  config.expiration_time = 7.days.to_i
end