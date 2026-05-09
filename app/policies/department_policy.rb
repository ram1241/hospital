class DepartmentPolicy < ApplicationPolicy
  # Anyone logged in can view departments
  def index?
    user.present?
  end

  def show?
    user.present?
  end

  # Only admin can create/edit/delete departments
  def create?
    user.admin?
  end

  def update?
    user.admin?
  end

  def destroy?
    user.admin?
  end

  class Scope < ApplicationPolicy::Scope
    def resolve
      scope.all
    end
  end
end