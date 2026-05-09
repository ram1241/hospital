# CORS configuration for React Native API access
Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins "*"  # In production, restrict to your app's domain/IP

    resource "/api/*",
      headers: :any,
      methods: %i[get post put patch delete options head],
      expose: [ "Authorization" ]  # Expose JWT token header
  end
end