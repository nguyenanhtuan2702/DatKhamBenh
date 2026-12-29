import { createContext, useContext } from "react";
import type { User } from "../types/auth";

export interface AuthState {
  // loading: mới mở trang, đang hỏi server mình là ai
  // ready:   biết rồi, xem user có hay không
  // error:   không hỏi được (mất mạng, server chưa chạy)
  status: "loading" | "ready" | "error";
  user: User | null; // null là chưa đăng nhập
  expired: boolean; // vừa bị hết phiên, trang đăng nhập dựa vào đây để báo cho người dùng
}

interface AuthContextValue extends AuthState {
  loginPatient: (email: string, password: string) => Promise<void>;
  loginStaff: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  changeName: (fullName: string) => void; // sửa hồ sơ xong thì đổi tên trên menu
  reloadSession: () => void; // bấm "Thử lại" khi status là error
}

export const AuthContext = createContext<AuthContextValue | null>(null);

// Component nào cần biết ai đang đăng nhập thì gọi: const { user } = useAuth();
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth phải dùng bên trong AuthProvider");
  return value;
}
