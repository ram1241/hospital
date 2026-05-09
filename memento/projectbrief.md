# Hospital Management System — Project Brief

## Project Name
Hospital_app

## Overview
A full-featured Hospital Management System built with Ruby on Rails 8. The system manages patients, doctors, departments, and appointments for a hospital/clinic environment.

## Core Requirements

### Functional Requirements
1. **Authentication** — Devise-based login/signup with role-based access
2. **User Roles** — admin, doctor, receptionist, patient
3. **Patient Management** — Register, view, edit, deactivate patients
4. **Doctor Management** — Register doctors with specializations and department assignments
5. **Department Management** — Manage hospital departments
6. **Appointment System** — Book, schedule, update, cancel appointments
7. **Dashboard** — Role-specific dashboards with statistics

### Non-Functional Requirements
- Secure: Pundit authorization enforces role-based access control
- Paginated lists using Pagy
- Clean, responsive UI using plain CSS (no external UI framework unless added later)
- RESTful routes following Rails conventions

## Tech Stack
- Ruby on Rails 8.0.5
- SQLite3 (development & test)
- Devise 4.9 (authentication)
- Pundit 2.3 (authorization)
- Pagy 9.0 (pagination)
- Hotwire (Turbo + Stimulus)
- Propshaft asset pipeline
- Importmap for JavaScript

## Scope
- No billing/invoicing in v1
- No medical records/EMR in v1
- No real-time chat in v1
- Focus on core workflow: register → assign → book → manage