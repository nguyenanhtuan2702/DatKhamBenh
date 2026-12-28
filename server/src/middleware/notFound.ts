import type { RequestHandler } from "express";
import { AppError } from "../utils/AppError.js";

// Đặt sau tất cả route. Request chạy tới đây nghĩa là không route nào khớp.
export const notFound: RequestHandler = (req) => {
  throw new AppError(404, `Không có API ${req.method} ${req.path}`);
};
