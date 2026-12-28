import type { FieldError } from "../types/api.js";

// Lỗi do mình chủ động báo, có kèm mã HTTP.
// Ví dụ: throw new AppError(404, "Không tìm thấy bác sĩ");
// Ném ra ở đâu cũng được, middleware errorHandler sẽ bắt và trả về cho client.
export class AppError extends Error {
  // Ghi "public" ngay trong ngoặc là cách viết tắt của TypeScript:
  // vừa nhận tham số, vừa tự gán this.statusCode = statusCode
  constructor(
    public statusCode: number,
    message: string,
    public errors?: FieldError[], // lỗi từng ô nhập, không có thì bỏ qua
  ) {
    super(message); // gọi constructor của Error để lưu message
  }
}
