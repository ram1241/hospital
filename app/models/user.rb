class User < ApplicationRecord
  # Include default devise modules. Others available are:
  # :confirmable, :lockable, :timeoutable, :trackable and :omniauthable
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable,
         :jwt_authenticatable, jwt_revocation_strategy: self

  include Devise::JWT::RevocationStrategies::JTIMatcher

  before_validation :ensure_jti

  enum :role, { admin: 0, doctor: 1, receptionist: 2, patient: 3 }, default: :patient

  has_one :doctor, dependent: :destroy
  has_one :patient, dependent: :destroy

  validates :role, presence: true

  def full_name
    if doctor?
      doctor&.full_name || email
    elsif patient?
      patient&.full_name || email
    else
      email.split("@").first.titleize
    end
  end

  def display_role
    role.humanize
  end

  private

  def ensure_jti
    self.jti = SecureRandom.uuid if jti.blank?
  end
end
