import type { RequestHandler } from "express";
import { AppError } from "../utils/AppError.js";
import { getProp } from "../utils/getProp.js";
import { verifyAccessToken } from "../utils/token.js";

// Kiểm tra đã đăng nhập chưa. Đúng thì gắn người dùng vào req.user cho các bước sau dùng.
// Client gửi token trong header, dạng: Authorization: Bearer eyJhbGci...
export const authenticate: RequestHandler = (req, _res, next) => {
  // Cắt theo khoảng trắng: phần đầu là chữ Bearer, phần sau là token
  const [type, token] = req.headers.authorization?.split(" ") ?? [];
  if (type !== "Bearer" || !token) throw new AppError(401, "Bạn chưa đăng nhập");

  try {
    req.user = verifyAccessToken(token);
  } catch (error) {
    // Báo riêng hết hạn cho dễ tìm lỗi. Cả hai đều là 401 nên client xử lý như nhau:
    // dùng refresh token xin token mới
    const isExpired = getProp(error, "name") === "TokenExpiredError";
    throw new AppError(401, isExpired ? "Token đã hết hạn" : "Token không hợp lệ");
  }
  next();
};
