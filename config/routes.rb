Rails.application.routes.draw do
  # ── Web (Browser) Routes ──────────────────────────────────────────
  devise_for :users, controllers: {
    sessions:      "users/sessions",
    registrations: "users/registrations"
  }

  authenticated :user do
    root to: "dashboard#index", as: :authenticated_root
  end

  root to: redirect("/users/sign_in")

  get "dashboard", to: "dashboard#index", as: :dashboard

  resources :departments
  resources :doctors
  resources :patients
  resources :appointments
  resources :attendances

  resources :users, only: %i[index show edit update]

  resources :reports, only: [:index] do
    collection do
      get :appointments
      get :doctors
      get :attendance
      get :patients
    end
  end

  # Health check
  get "up" => "rails/health#show", as: :rails_health_check

  # ── API v1 (React Native / Mobile) ───────────────────────────────
  namespace :api do
    namespace :v1 do
      # JWT auth endpoints (devise-jwt dispatches on these paths)
      devise_for :users,
        path:        "auth",
        path_names:  { sign_in: "sign_in", sign_out: "sign_out" },
        controllers: {
          sessions:      "api/v1/auth/sessions",
          registrations: "api/v1/auth/registrations"
        },
        defaults: { format: :json }

      # Profile
      get  "profile",         to: "profile#show"
      patch "profile",        to: "profile#update"

      # Doctor resources
      resources :appointments, only: %i[index show create update destroy]
      resources :doctors,      only: %i[index show update]
      resources :patients,     only: %i[index show]
      resources :departments,  only: %i[index show]
      resources :attendances,  only: %i[index show create update destroy]

      # Dashboard stats
      get "dashboard", to: "dashboard#index"
    end
  end
end
