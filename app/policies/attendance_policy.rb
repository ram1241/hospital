class AttendancePolicy < ApplicationPolicy
  # Admin sees all; doctor sees their own
  def index?
    user.admin? || user.doctor?
  end

  def show?
    user.admin? || (user.doctor? && user.doctor == record.doctor)
  end

  # Doctor can mark their own attendance; admin can mark for any
  def create?
    user.admin? || user.doctor?
  end

  def update?
    user.admin? || (user.doctor? && user.doctor == record.doctor)
  end

  def destroy?
    user.admin?
  end

  class Scope < ApplicationPolicy::Scope
    def resolve
      if user.admin?
        scope.all
      elsif user.doctor? && user.doctor
        scope.for_doctor(user.doctor.id)
      else
        scope.none
      end
    end
  end
end