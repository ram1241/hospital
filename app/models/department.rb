class Department < ApplicationRecord
  has_many :doctors, dependent: :nullify

  validates :name, presence: true, uniqueness: { case_sensitive: false }
  validates :description, length: { maximum: 500 }

  scope :ordered, -> { order(:name) }

  def doctor_count
    doctors.count
  end
end
