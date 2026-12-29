// Luật kiểm tra form hồ sơ, giống file cùng tên bên server.
// Kiểm tra ở đây để báo lỗi ngay, còn server vẫn kiểm tra lại vì có thể bị gọi thẳng, không qua trang này.
import * as yup from "yup";
import { getToday } from "../utils/format";

// Đăng ký và sửa hồ sơ đều có ba ô này
export const patientFields = {
  fullName: yup
    .string()
    .trim()
    .required("Bạn chưa nhập họ tên")
    .max(100, "Họ tên dài tối đa 100 ký tự"),

  phone: yup
    .string()
    .transform((value: string) => value.replace(/[\s.]/g, "")) // "0905 550 123" thành "0905550123"
    .required("Bạn chưa nhập số điện thoại")
    .matches(/^0\d{9}$/, "Số điện thoại gồm 10 số, bắt đầu bằng 0"),

  // Ô chọn ngày của trình duyệt trả về chuỗi "1996-05-12", ngày không có thật thì trả về chuỗi rỗng
  dateOfBirth: yup
    .string()
    .required("Bạn chưa chọn ngày sinh")
    .test(
      "ngay-sinh",
      "Ngày sinh chưa đúng",
      (value) => value >= "1900-01-01" && value <= getToday(),
    ),
};

export const profileSchema = yup.object(patientFields);
export type ProfileForm = yup.InferType<typeof profileSchema>;
