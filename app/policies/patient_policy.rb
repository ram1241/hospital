class PatientPolicy < ApplicationPolicy
  # Admin and receptionist can view patient list; patient can see own record
  def index?
    user.admin? || user.receptionist?
  end

  def show?
    user.admin? || user.receptionist? || user.doctor? ||
      (user.patient? && user.patient == record)
  end

  # Admin and receptionist can register patients
  def create?
    user.admin? || user.receptionist?
  end

  # Admin and receptionist can edit any patient; patient can edit own profile
  def update?
    user.admin? || user.receptionist? ||
      (user.patient? && user.patient == record)
  end

  # Only admin can delete patient records
  def destroy?
    user.admin?
  end

  class Scope < ApplicationPolicy::Scope
    def resolve
      if user.admin? || user.receptionist? || user.doctor?
        scope.all
      elsif user.patient?
        scope.where(user_id: user.id)
      else
        scope.none
      end
    end
  end
end