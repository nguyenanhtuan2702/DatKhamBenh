// Ba vai trò, giống bên server
export type Role = "PATIENT" | "DOCTOR" | "ADMIN";

// Người đang đăng nhập, lấy từ GET /auth/me hoặc kết quả đăng nhập
export interface User {
  id: number; // mã tài khoản
  email: string;
  fullName: string;
  role: Role;
  patientId: number | null; // mã hồ sơ bệnh nhân, chỉ bệnh nhân mới có
  doctorId: number | null; // mã bác sĩ, chỉ bác sĩ mới có
}

export interface Tokens {
  accessToken: string;
  refreshToken: string;
}
