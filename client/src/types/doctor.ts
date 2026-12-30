interface DoctorBase {
  id: number; // mã bác sĩ, khác với mã tài khoản
  fullName: string;
  specialty: { id: number; name: string };
}

// Một dòng trong danh sách tìm bác sĩ
export interface DoctorSummary extends DoctorBase {
  experience: string | null;
}

// Trang hồ sơ bác sĩ
export interface Doctor extends DoctorSummary {
  bio: string | null;
}

// Một dòng trong danh sách của admin
export interface AdminDoctorSummary extends DoctorBase {
  isActive: boolean; // false là đang ẩn
}

// Chi tiết một bác sĩ, admin xem
export interface AdminDoctor extends Doctor {
  email: string;
  isActive: boolean;
  appointmentCount: number; // tổng số lịch, kể cả lịch cũ
  upcomingCount: number; // số lịch sắp tới
}
