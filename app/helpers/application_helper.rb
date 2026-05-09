module ApplicationHelper
  include Pagy::Frontend

  def flash_class(level)
    case level.to_sym
    when :notice then "flash-notice"
    when :alert  then "flash-alert"
    when :error  then "flash-error"
    else "flash-info"
    end
  end

  def status_badge(status)
    css_classes = {
      "pending"   => "badge badge-warning",
      "confirmed" => "badge badge-info",
      "completed" => "badge badge-success",
      "cancelled" => "badge badge-danger"
    }
    css = css_classes[status.to_s] || "badge badge-secondary"
    content_tag(:span, status.to_s.humanize, class: css)
  end

  def role_badge(role)
    css_classes = {
      "admin"        => "badge badge-danger",
      "doctor"       => "badge badge-info",
      "receptionist" => "badge badge-warning",
      "patient"      => "badge badge-success"
    }
    css = css_classes[role.to_s] || "badge badge-secondary"
    content_tag(:span, role.to_s.humanize, class: css)
  end

  def attendance_status_badge(status)
    css_classes = {
      "present"  => "badge badge-success",
      "absent"   => "badge badge-danger",
      "leave"    => "badge badge-warning",
      "half_day" => "badge badge-info"
    }
    icons = {
      "present"  => "✅",
      "absent"   => "❌",
      "leave"    => "🟡",
      "half_day" => "🔶"
    }
    css  = css_classes[status.to_s] || "badge badge-secondary"
    icon = icons[status.to_s] || ""
    content_tag(:span, "#{icon} #{status.to_s.humanize}", class: css)
  end

  def nav_link(name, path, icon: nil)
    active = current_page?(path) ? "active" : ""
    content_tag(:li, class: "nav-item #{active}") do
      link_to path, class: "nav-link" do
        icon_html = icon ? content_tag(:span, icon, class: "nav-icon") : "".html_safe
        icon_html + content_tag(:span, name)
      end
    end
  end

  # Returns the role-based sidebar nav items for the current user
  def sidebar_nav_items(current_user)
    items = [ { label: "Dashboard", path: dashboard_path, icon: "📊", ctrl: nil } ]

    if current_user.admin?
      items << { label: "Patients",    path: patients_path,    icon: "👥",     ctrl: "patients" }
      items << { label: "Doctors",     path: doctors_path,     icon: "👨‍⚕️",  ctrl: "doctors" }
      items << { label: "Departments", path: departments_path, icon: "🏢",     ctrl: "departments" }
      items << { label: "Appointments",path: appointments_path,icon: "📅",     ctrl: "appointments" }
      items << { label: "Attendance",  path: attendances_path, icon: "📋",     ctrl: "attendances" }
      items << { label: "Reports",     path: reports_path,     icon: "📈",     ctrl: "reports" }
      items << { label: "Users",       path: users_path,       icon: "👤",     ctrl: "users" }
    elsif current_user.receptionist?
      items << { label: "Patients",    path: patients_path,    icon: "👥",     ctrl: "patients" }
      items << { label: "Doctors",     path: doctors_path,     icon: "👨‍⚕️",  ctrl: "doctors" }
      items << { label: "Appointments",path: appointments_path,icon: "📅",     ctrl: "appointments" }
      items << { label: "Reports",     path: reports_path,     icon: "📈",     ctrl: "reports" }
    elsif current_user.doctor?
      items << { label: "My Schedule", path: appointments_path,icon: "📅",     ctrl: "appointments" }
      items << { label: "Patients",    path: patients_path,    icon: "👥",     ctrl: "patients" }
      items << { label: "Attendance",  path: attendances_path, icon: "📋",     ctrl: "attendances" }
      if current_user.doctor
        items << { label: "My Profile", path: doctor_path(current_user.doctor), icon: "👤", ctrl: nil }
      end
    elsif current_user.patient?
      items << { label: "Appointments",path: appointments_path,icon: "📅",     ctrl: "appointments" }
      items << { label: "Doctors",     path: doctors_path,     icon: "👨‍⚕️",  ctrl: "doctors" }
    end

    items
  end
end
