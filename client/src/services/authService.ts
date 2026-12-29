// Các API tài khoản. Trang và component gọi qua đây, không gọi thẳng axiosClient.
import { axiosClient } from "../api/axiosClient";
import type { RegisterForm } from "../schemas/authSchema";
import type { ApiSuccess } from "../types/api";
import type { Tokens, User } from "../types/auth";

type LoginResult = Tokens & { user: User };

export async function register(data: RegisterForm) {
  await axiosClient.post("/auth/register", data, { skipAuth: true });
}

// Bệnh nhân và nhân viên đăng nhập ở hai API khác nhau
async function login(url: string, email: string, password: string) {
  const res = await axiosClient.post<ApiSuccess<LoginResult>>(
    url,
    { email, password },
    { skipAuth: true },
  );
  return res.data.data;
}
export const loginPatient = (email: string, password: string) =>
  login("/auth/login", email, password);
export const loginStaff = (email: string, password: string) =>
  login("/auth/staff/login", email, password);

// Xóa refresh token ở server. Không cần access token nên hết hạn rồi vẫn đăng xuất được
export async function logout(refreshToken: string) {
  await axiosClient.post("/auth/logout", { refreshToken }, { skipAuth: true });
}

// Hỏi server mình là ai, dùng khi mới mở trang
export async function getMe() {
  const res = await axiosClient.get<ApiSuccess<User>>("/auth/me");
  return res.data.data;
}
