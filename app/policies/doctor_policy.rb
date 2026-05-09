class DoctorPolicy < ApplicationPolicy
  # Admin, receptionist, and patients can view doctor list
  def index?
    user.present?
  end

  def show?
    user.present?
  end

  # Only admin can create doctors
  def create?
    user.admin?
  end

  # Admin can edit any doctor; doctor can edit their own profile
  def update?
    user.admin? || (user.doctor? && user.doctor == record)
  end

  # Only admin can delete
  def destroy?
    user.admin?
  end

  class Scope < ApplicationPolicy::Scope
    def resolve
      scope.all
    end
  end
end