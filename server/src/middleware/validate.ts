// Kiểm tra dữ liệu gửi lên bằng Yup, sai thì trả 400 và không chạy tới controller.
import type { RequestHandler } from "express";
import { type Schema, ValidationError } from "yup";
import { idSchema } from "../schemas/commonSchema.js";
import type { FieldError } from "../types/api.js";
import { AppError } from "../utils/AppError.js";

// Chạy luật kiểm tra, đúng thì trả về dữ liệu đã làm sạch (cắt khoảng trắng, đổi chữ thường...).
async function check<T>(schema: Schema<T>, data: unknown): Promise<T> {
  try {
    return await schema.validate(data, {
      abortEarly: false, // kiểm tra hết mọi ô rồi mới báo, không dừng ở ô sai đầu tiên
      stripUnknown: true, // ô nào không có trong luật thì bỏ, ví dụ gửi kèm role: "ADMIN"
    });
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error; // không phải lỗi nhập liệu thì để errorHandler lo

    // Sai nhiều ô thì error.inner có nhiều lỗi, sai chung cả body thì chỉ có một mình error
    const details = error.inner.length > 0 ? error.inner : [error];
    const errors: FieldError[] = [];
    for (const { path, message } of details) {
      if (!path) continue; // lỗi chung, không thuộc ô nào
      // Mỗi ô chỉ báo một câu cho dễ đọc
      if (!errors.some((item) => item.field === path)) errors.push({ field: path, message });
    }

    if (errors.length > 0) throw new AppError(400, "Dữ liệu gửi lên chưa đúng", errors);
    throw new AppError(400, details[0]?.message ?? "Dữ liệu gửi lên chưa đúng");
  }
}

// Kiểm tra body. Dùng: router.post("/register", validateBody(registerSchema), register)
// Hàm này trả về một middleware, nhờ vậy mỗi route đưa vào luật riêng của mình.
export function validateBody(schema: Schema): RequestHandler {
  return async (req, _res, next) => {
    // Không gửi body thì req.body là undefined, coi như body rỗng để báo thiếu từng ô
    req.body = await check(schema, req.body ?? {});
    next();
  };
}

// Kiểm tra phần ?page=1&limit=10 trên đường dẫn.
// Express 5 không cho gán lại req.query nên để kết quả vào res.locals.query
export function validateQuery(schema: Schema): RequestHandler {
  return async (req, res, next) => {
    res.locals.query = await check(schema, req.query);
    next();
  };
}

// Kiểm tra :id trên đường dẫn, đổi từ chuỗi sang số rồi để vào res.locals.id
export const validateId: RequestHandler = async (req, res, next) => {
  res.locals.id = await check(idSchema, req.params.id);
  next();
};
