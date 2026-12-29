import type { Role } from "./types/auth";

// Thông tin phòng khám (bịa), hiện ở đầu trang và chân trang
export const CLINIC = {
  phone: "028 5550 1234",
  phoneLink: "tel:02855501234",
  address: "123 Đường Mẫu, TP. Hồ Chí Minh",
  openTime: "Thứ 2 đến thứ 7, 8:00 – 17:00",
};

// Mỗi vai trò có một trang chính, đăng nhập xong thì vào đó
export const HOME_BY_ROLE: Record<Role, string> = {
  PATIENT: "/",
  DOCTOR: "/doctor",
  ADMIN: "/admin",
};
