class UsersController < ApplicationController
  before_action :set_user, only: %i[show edit update]

  def index
    authorize User
    scope = User.order(:email)
    scope = scope.where(role: params[:role]) if params[:role].present?
    scope = scope.where("email LIKE ?", "%#{params[:email]}%") if params[:email].present?
    @pagy, @users = pagy(scope)
  end

  def show
    authorize @user
  end

  def edit
    authorize @user
  end

  def update
    authorize @user
    if @user.update(user_params)
      redirect_to user_path(@user), notice: "User updated successfully."
    else
      render :edit, status: :unprocessable_entity
    end
  end

  private

  def set_user
    @user = User.find(params[:id])
  end

  def user_params
    params.require(:user).permit(:email, :role)
  end
end