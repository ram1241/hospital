# Tech Context

## Technologies Used

### Backend
- **Ruby** — version specified in `.ruby-version`
- **Rails 8.0.5** — Full-stack MVC framework
- **SQLite3** — Database (development + test); production uses multiple SQLite files for cache/queue/cable
- **Devise 4.9** — Authentication (login, signup, password reset, session management)
- **Pundit 2.3** — Authorization (policy objects per model)
- **Pagy 9.0** — Pagination for index pages
- **BCrypt 3.1.7** — Password hashing (used by Devise)
- **Solid Cache / Solid Queue / Solid Cable** — DB-backed Rails 8 adapters

### Frontend
- **Propshaft** — Asset pipeline
- **Importmap** — JavaScript module management (no Node/bundler)
- **Turbo (Hotwire)** — SPA-like navigation without full page reloads
- **Stimulus (Hotwire)** — Lightweight JS controllers
- **Plain CSS** — Styles in `app/assets/stylesheets/`

### Dev/Test
- **Puma** — Web server
- **Brakeman** — Security static analysis
- **Rubocop-rails-omakase** — Ruby style linting
- **Capybara + Selenium** — System/integration testing

## Development Setup
```bash
bundle install
bin/rails db:create db:migrate db:seed
bin/rails server
```

## Technical Constraints
- No Node.js / Webpack — using importmap only
- No PostgreSQL — SQLite for simplicity
- No background jobs in v1 (Solid Queue installed but not actively used)
- No file uploads in v1 (Active Storage not configured)

## Key Files
| File | Purpose |
|------|---------|
| `config/routes.rb` | All route definitions |
| `config/database.yml` | SQLite database config |
| `app/policies/` | Pundit policy files |
| `app/controllers/application_controller.rb` | Base controller |
| `db/schema.rb` | Generated schema (source of truth for DB) |
| `db/seeds.rb` | Seed data (admin user, sample departments) |

## Dependencies (Gemfile highlights)
```ruby
gem "rails", "~> 8.0.5"
gem "devise", "~> 4.9"
gem "pundit", "~> 2.3"
gem "pagy", "~> 9.0"
gem "sqlite3", ">= 2.1"