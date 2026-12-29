import { Navigate, Outlet, useLocation } from "react-router";
import { ScreenMessage } from "../components/ScreenMessage";
import { HOME_BY_ROLE } from "../constants";
import { useAuth } from "../context/AuthContext";
import type { Role } from "../types/auth";
import { SessionWait } from "./SessionWait";

// Chặn trang theo vai trò. Đặt làm route cha, đúng vai trò mới hiện được route con (Outlet).
// Chỉ để người dùng không vào nhầm chỗ. Bảo vệ thật nằm ở server, vì code trên trình duyệt ai cũng sửa được.
export function RequireRole({ role }: { role: Role }) {
  const { status, user } = useAuth();
  const location = useLocation();

  // Chưa biết là ai thì chờ, đừng vội đẩy qua trang đăng nhập
  if (status !== "ready") return <SessionWait />;

  if (!user) {
    // from: nhớ trang đang mở, đăng nhập xong thì quay lại (xem GuestOnly)
    const from = location.pathname + location.search;
    // replace: thay luôn trang này trong lịch sử, bấm nút Back không bị đẩy qua đẩy lại
    return <Navigate to={role === "PATIENT" ? "/login" : "/staff/login"} state={{ from }} replace />;
  }

  if (user.role !== role) {
    return (
      <ScreenMessage
        title="Bạn không vào được trang này"
        text="Trang này dành cho vai trò khác với tài khoản bạn đang đăng nhập."
        linkText="Về trang chính"
        to={HOME_BY_ROLE[user.role]}
      />
    );
  }

  return <Outlet />;
}
