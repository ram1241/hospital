class ReportPolicy < ApplicationPolicy
  # record is the symbol :report

  def index?
    user.admin? || user.receptionist?
  end

  def appointments?
    user.admin? || user.receptionist?
  end

  def doctors?
    user.admin? || user.receptionist?
  end

  def attendance?
    user.admin? || user.receptionist?
  end

  def patients?
    user.admin? || user.receptionist?
  end
end