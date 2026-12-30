import { Navigate, Outlet, useLocation } from "react-router";
import { HOME_BY_ROLE } from "../constants";
import { useAuth } from "../context/AuthContext";
import type { Role } from "../types/auth";
import { SessionWait } from "./SessionWait";

// Trang này vai trò đó có vào được không. Tránh trường hợp bác sĩ đăng xuất, admin đăng nhập
// trên cùng máy rồi bị đưa về trang của bác sĩ
function canOpen(path: string, role: Role): boolean {
  // Phải so cả dấu /, vì /doctors là trang tìm bác sĩ của bệnh nhân, không phải trang của bác sĩ
  const isInside = (home: string) => path === home || path.startsWith(`${home}/`);
  if (role !== "PATIENT") return isInside(HOME_BY_ROLE[role]);
  return !isInside("/doctor") && !isInside("/admin");
}

// Bọc các trang đăng nhập, đăng ký. Đăng nhập rồi thì không cho ở lại nữa.
// Nhờ vậy trang đăng nhập không phải tự chuyển trang: đăng nhập xong thì user có giá trị,
// component này vẽ lại và chuyển đi luôn.
export function GuestOnly() {
  const { status, user } = useAuth();
  const location = useLocation();

  if (status !== "ready") return <SessionWait />;

  if (user) {
    const from: string | undefined = location.state?.from; // do RequireRole hoặc đầu trang gửi qua
    return <Navigate to={from && canOpen(from, user.role) ? from : HOME_BY_ROLE[user.role]} replace />;
  }

  return <Outlet />;
}
