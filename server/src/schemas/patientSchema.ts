import * as yup from "yup";
import { getTodayInVietnam, isRealDate } from "../utils/date.js";
import { textSchema } from "./commonSchema.js";

// Ba ô của hồ sơ bệnh nhân. Đăng ký và sửa hồ sơ dùng chung nên để riêng ra.
// Câu báo lỗi giống các trang trong docs/prototype.
export const patientFields = {
  fullName: textSchema
    .required("Bạn chưa nhập họ tên")
    .max(100, "Họ tên dài tối đa 100 ký tự"),

  phone: yup
    .string()
    // Người dùng hay gõ "0905 550 123" hoặc "0905.550.123", bỏ dấu đi rồi mới kiểm tra và lưu
    .transform((value: unknown) => (typeof value === "string" ? value.replace(/[\s.]/g, "") : value))
    .required("Bạn chưa nhập số điện thoại")
    // excludeEmptyString: ô trống thì chỉ báo "chưa nhập", không báo thêm câu này
    .matches(/^0\d{9}$/, {
      message: "Số điện thoại gồm 10 số, bắt đầu bằng 0",
      excludeEmptyString: true,
    }),

  // Dạng "1996-05-12". Để là chuỗi luôn, đổi sang Date dễ bị lệch một ngày do múi giờ
  dateOfBirth: yup
    .string()
    .required("Bạn chưa chọn ngày sinh")
    .test("ngay-sinh", "Ngày sinh chưa đúng", (value) => {
      if (!value) return true; // ô trống thì required ở trên đã báo rồi
      // Chuỗi năm-tháng-ngày so sánh lớn nhỏ trực tiếp được
      return isRealDate(value) && value >= "1900-01-01" && value <= getTodayInVietnam();
    }),
};

// PATCH /patients/:id
// partial(): gửi ô nào thì sửa ô đó, nhưng đã gửi thì không được để trống
export const updatePatientSchema = yup
  .object(patientFields)
  .partial()
  .test("co-du-lieu", "Bạn chưa gửi thông tin nào để sửa", (value) =>
    Object.values(value).some((item) => item !== undefined),
  );

// Lấy kiểu TypeScript thẳng từ luật ở trên, khỏi phải viết lại lần nữa
export type UpdatePatientInput = yup.InferType<typeof updatePatientSchema>;
