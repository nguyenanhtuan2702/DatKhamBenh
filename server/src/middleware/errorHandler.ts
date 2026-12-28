import type { ErrorRequestHandler } from "express";
import type { ApiError } from "../types/api.js";
import { AppError } from "../utils/AppError.js";

// Lấy giá trị một thuộc tính của lỗi. Lỗi có thể là bất cứ thứ gì
// nên phải kiểm tra trước, không có thì trả về undefined
function getProp(err: unknown, key: string): unknown {
  if (typeof err === "object" && err !== null && key in err) {
    return (err as Record<string, unknown>)[key];
  }
  return undefined;
}

// Đổi các lỗi hay gặp thành AppError để có mã HTTP và câu báo dễ hiểu.
// Lỗi lạ thì trả về null.
function toAppError(err: unknown): AppError | null {
  if (err instanceof AppError) return err;

  // Lỗi từ PostgreSQL có sqlState là mã lỗi
  const sqlState = getProp(err, "sqlState");
  if (sqlState === "23505") {
    return new AppError(409, "Dữ liệu bị trùng"); // vi phạm @unique
  }
  if (sqlState === "23503") {
    return new AppError(409, "Dữ liệu liên quan không tồn tại hoặc đang được dùng"); // sai khóa ngoại
  }

  // Lỗi từ express.json(): body gửi lên sai cú pháp hoặc quá lớn
  const type = getProp(err, "type");
  if (type === "entity.parse.failed") return new AppError(400, "Dữ liệu JSON sai cú pháp");
  if (type === "entity.too.large") return new AppError(413, "Dữ liệu gửi lên quá lớn");

  return null;
}

// Nơi xử lý lỗi chung của cả server, phải đặt cuối cùng trong app.ts.
// Express nhận ra đây là middleware bắt lỗi nhờ có đủ 4 tham số,
// nên không dùng next cũng phải để đó (dấu _ nghĩa là không dùng tới).
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  let appError = toAppError(err);

  if (!appError) {
    // Lỗi lạ: in ra terminal để mình sửa, còn client chỉ thấy câu chung
    // để không lộ chi tiết bên trong server
    console.error(err);
    appError = new AppError(500, "Server bị lỗi, vui lòng thử lại sau");
  }

  const body: ApiError = { success: false, message: appError.message };
  if (appError.errors) body.errors = appError.errors;

  res.status(appError.statusCode).json(body);
};
