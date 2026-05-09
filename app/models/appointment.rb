class Appointment < ApplicationRecord
  belongs_to :patient
  belongs_to :doctor

  enum :status, {
    pending: 0,
    confirmed: 1,
    completed: 2,
    cancelled: 3
  }, default: :pending

  validates :appointment_date, presence: true
  validates :reason, presence: true
  validates :status, presence: true
  validate :appointment_date_cannot_be_in_the_past, on: :create

  scope :ordered, -> { order(appointment_date: :asc) }
  scope :upcoming, -> { where("appointment_date >= ?", Time.current).ordered }
  scope :today, -> { where(appointment_date: Time.current.beginning_of_day..Time.current.end_of_day) }
  scope :for_doctor, ->(doctor_id) { where(doctor_id: doctor_id) }
  scope :for_patient, ->(patient_id) { where(patient_id: patient_id) }

  STATUS_COLORS = {
    "pending"   => "badge-warning",
    "confirmed" => "badge-info",
    "completed" => "badge-success",
    "cancelled" => "badge-danger"
  }.freeze

  def status_badge_class
    STATUS_COLORS[status] || "badge-secondary"
  end

  def formatted_date
    appointment_date&.strftime("%d %b %Y, %I:%M %p")
  end

  private

  def appointment_date_cannot_be_in_the_past
    if appointment_date.present? && appointment_date < Time.current
      errors.add(:appointment_date, "cannot be in the past")
    end
  end
end
