class Attendance < ApplicationRecord
  belongs_to :doctor

  enum :status, {
    present: 0,
    absent:  1,
    leave:   2,
    half_day: 3
  }, default: :present

  validates :doctor_id, presence: true
  validates :date, presence: true
  validates :status, presence: true
  validates :doctor_id, uniqueness: { scope: :date, message: "already has attendance for this date" }
  validate  :date_cannot_be_in_future

  scope :ordered,       -> { order(date: :desc) }
  scope :for_doctor,    ->(id) { where(doctor_id: id) }
  scope :for_month,     ->(year, month) { where(date: Date.new(year, month, 1)..Date.new(year, month, -1)) }
  scope :today,         -> { where(date: Date.current) }
  scope :this_month,    -> { for_month(Date.current.year, Date.current.month) }

  STATUS_ICONS = {
    "present"  => "✅",
    "absent"   => "❌",
    "leave"    => "🟡",
    "half_day" => "🔶"
  }.freeze

  def status_icon
    STATUS_ICONS[status] || "—"
  end

  def duration
    return nil unless check_in && check_out
    total_minutes = ((check_out - check_in) / 60).to_i
    hours   = total_minutes / 60
    minutes = total_minutes % 60
    "#{hours}h #{minutes}m"
  end

  private

  def date_cannot_be_in_future
    errors.add(:date, "cannot be in the future") if date && date > Date.current
  end
end