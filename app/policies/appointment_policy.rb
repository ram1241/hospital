class AppointmentPolicy < ApplicationPolicy
  # Admin and receptionist see all; doctor sees their own; patient sees their own
  def index?
    user.present?
  end

  def show?
    user.admin? || user.receptionist? ||
      (user.doctor? && user.doctor == record.doctor) ||
      (user.patient? && user.patient == record.patient)
  end

  # Admin, receptionist, and patients can book appointments
  def create?
    user.admin? || user.receptionist? || user.patient?
  end

  # Admin, receptionist can update; doctor can update status of their own
  def update?
    user.admin? || user.receptionist? ||
      (user.doctor? && user.doctor == record.doctor) ||
      (user.patient? && user.patient == record.patient && record.pending?)
  end

  # Admin and receptionist can cancel/delete
  def destroy?
    user.admin? || user.receptionist? ||
      (user.patient? && user.patient == record.patient && record.pending?)
  end

  class Scope < ApplicationPolicy::Scope
    def resolve
      if user.admin? || user.receptionist?
        scope.all
      elsif user.doctor? && user.doctor
        scope.for_doctor(user.doctor.id)
      elsif user.patient? && user.patient
        scope.for_patient(user.patient.id)
      else
        scope.none
      end
    end
  end
end