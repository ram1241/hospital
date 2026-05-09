class Doctor < ApplicationRecord
  belongs_to :user
  belongs_to :department, optional: true

  has_many :appointments, dependent: :destroy
  has_many :attendances,  dependent: :destroy

  validates :first_name, presence: true
  validates :last_name, presence: true
  validates :specialization, presence: true
  validates :license_number, presence: true, uniqueness: true
  validates :phone, presence: true

  scope :ordered, -> { order(:last_name, :first_name) }
  scope :by_department, ->(dept_id) { where(department_id: dept_id) }

  def full_name
    "Dr. #{first_name} #{last_name}"
  end

  def display_name
    "#{full_name} — #{specialization}"
  end
end
