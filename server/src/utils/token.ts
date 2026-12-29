// Tạo và kiểm tra token đăng nhập (JWT).
//   Access token:  sống 15 phút, gửi kèm mỗi lần gọi API.
//   Refresh token: sống 7 ngày, chỉ dùng để xin access token mới.
// Trong token chỉ có id và vai trò. Ai cầm token cũng đọc được nội dung,
// nên không để mật khẩu hay số điện thoại vào đây.
import "dotenv/config";
import { createHash, randomUUID } from "node:crypto"; // có sẵn trong Node
import jwt from "jsonwebtoken";
import type { AuthUser, Role } from "../types/auth.js";
import { getProp } from "./getProp.js";

const ACCESS_EXPIRES_IN = "15m";
const REFRESH_EXPIRES_IN = "7d";

// Khóa bí mật để ký token. Không có khóa thì không ai làm giả token được.
// Thiếu trong .env thì dừng server luôn, báo rõ để biết đường sửa.
function getSecret(name: "JWT_ACCESS_SECRET" | "JWT_REFRESH_SECRET"): string {
  const secret = process.env[name];
  if (!secret) throw new Error(`Thiếu ${name} trong file .env, xem mẫu ở .env.example`);
  return secret;
}

// Hai khóa khác nhau, để không ai lấy refresh token dùng thay access token
const ACCESS_SECRET = getSecret("JWT_ACCESS_SECRET");
const REFRESH_SECRET = getSecret("JWT_REFRESH_SECRET");

// Tạo một cặp token cho người vừa đăng nhập hoặc vừa làm mới
export function createTokens(user: AuthUser) {
  const accessToken = jwt.sign({ id: user.id, role: user.role }, ACCESS_SECRET, {
    expiresIn: ACCESS_EXPIRES_IN,
  });
  const refreshToken = jwt.sign({ id: user.id }, REFRESH_SECRET, {
    expiresIn: REFRESH_EXPIRES_IN,
    // Mã ngẫu nhiên cho mỗi token. Không có thì hai token tạo trong cùng một giây
    // sẽ giống hệt nhau, đổi token mới mà thành ra vẫn là token cũ
    jwtid: randomUUID(),
  });
  return { accessToken, refreshToken };
}

// Kiểm tra access token, đúng thì trả về người dùng.
// Token sai, bị sửa hoặc hết hạn thì jwt.verify ném lỗi, chỗ gọi hàm này tự bắt.
export function verifyAccessToken(token: string): AuthUser {
  const payload = jwt.verify(token, ACCESS_SECRET, { algorithms: ["HS256"] });
  // Token do server ký nên chắc chắn có id và role, "as" để báo cho TypeScript biết
  return { id: getProp(payload, "id") as number, role: getProp(payload, "role") as Role };
}

// Kiểm tra refresh token, đúng thì trả về id người dùng. Sai thì cũng ném lỗi như trên.
export function verifyRefreshToken(token: string): number {
  const payload = jwt.verify(token, REFRESH_SECRET, { algorithms: ["HS256"] });
  return getProp(payload, "id") as number;
}

// Băm refresh token trước khi lưu, database có lộ cũng không ai lấy token ra dùng được.
// Dùng SHA-256 chứ không dùng bcrypt, vì bcrypt chỉ đọc 72 byte đầu mà token dài hơn nhiều.
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
