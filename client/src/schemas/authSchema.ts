import * as yup from "yup";
import { patientFields } from "./patientSchema";

const email = yup
  .string()
  .trim()
  .lowercase()
  .required("Bạn chưa nhập email")
  .max(150, "Email dài tối đa 150 ký tự")
  .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email chưa đúng, ví dụ: ten@gmail.com");

export const loginSchema = yup.object({
  email,
  password: yup.string().required("Bạn chưa nhập mật khẩu"),
});

// Email và mật khẩu của tài khoản mới: bệnh nhân đăng ký, hoặc admin thêm bác sĩ
export const newAccountFields = {
  email,
  password: yup
    .string()
    .required("Bạn chưa nhập mật khẩu")
    .min(8, "Mật khẩu cần ít nhất 8 ký tự")
    // Server băm bằng bcrypt, chỉ đọc được 72 byte đầu
    .test("toi-da-72-byte", "Mật khẩu quá dài", (v) => new TextEncoder().encode(v).length <= 72),
};

export const registerSchema = yup.object({ ...patientFields, ...newAccountFields });

export type LoginForm = yup.InferType<typeof loginSchema>;
export type RegisterForm = yup.InferType<typeof registerSchema>;
