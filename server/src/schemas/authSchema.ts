import * as yup from "yup";
import { textSchema } from "./commonSchema.js";
import { patientFields } from "./patientSchema.js";

// Email dùng chung cho đăng ký và đăng nhập.
// Đổi về chữ thường, vì database coi BN@x.com và bn@x.com là hai email khác nhau
const email = textSchema
  .transform((value: unknown) => (typeof value === "string" ? value.toLowerCase() : value))
  .required("Bạn chưa nhập email")
  .max(150, "Email dài tối đa 150 ký tự")
  // Có chữ trước @, sau @ có dấu chấm, không có khoảng trắng
  .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
    message: "Email chưa đúng, ví dụ: ten@gmail.com",
    excludeEmptyString: true,
  });

// Email và mật khẩu khi tạo tài khoản mới: bệnh nhân tự đăng ký, hoặc admin thêm bác sĩ
export const newAccountFields = {
  email,
  password: yup
    .string()
    .required("Bạn chưa nhập mật khẩu")
    .min(8, "Mật khẩu cần ít nhất 8 ký tự")
    // bcrypt chỉ đọc 72 byte đầu. Chữ có dấu tốn 2-3 byte nên phải đếm byte, không đếm ký tự
    .test("toi-da-72-byte", "Mật khẩu quá dài", (value) => Buffer.byteLength(value ?? "") <= 72),
};

// POST /auth/register
// Không có ô vai trò: ai gửi kèm role: "ADMIN" thì cũng bị bỏ đi (xem middleware validate)
export const registerSchema = yup.object({ ...newAccountFields, ...patientFields });

// POST /auth/login và /auth/staff/login
// Không kiểm tra độ dài mật khẩu, sai thì báo chung là không đúng
export const loginSchema = yup.object({
  email,
  password: yup.string().required("Bạn chưa nhập mật khẩu"),
});

// POST /auth/refresh và /auth/logout
export const refreshTokenSchema = yup.object({
  refreshToken: yup.string().required("Thiếu refresh token"),
});

export type RegisterInput = yup.InferType<typeof registerSchema>;
export type LoginInput = yup.InferType<typeof loginSchema>;
export type RefreshTokenInput = yup.InferType<typeof refreshTokenSchema>;
