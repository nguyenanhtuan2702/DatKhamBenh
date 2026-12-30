import * as yup from "yup";

// Câu báo chung khi gửi sai kiểu, ví dụ ô họ tên mà gửi lên một mảng.
// Không đặt thì Yup báo bằng tiếng Anh.
yup.setLocale({
  mixed: {
    required: "Không được để trống",
    notNull: "Không được để trống",
    notType: "Dữ liệu không đúng kiểu",
  },
});

// Ô nhập chữ, tự bỏ khoảng trắng hai đầu.
// Không dùng trim() có sẵn của Yup, vì gửi lên một mảng thì trim() làm server báo lỗi 500.
// Ở đây không phải chuỗi thì để nguyên, Yup sẽ báo "Dữ liệu không đúng kiểu".
export const textSchema = yup
  .string()
  .transform((value: unknown) => (typeof value === "string" ? value.trim() : value));

// :id trên đường dẫn: số nguyên từ 1 tới số lớn nhất mà cột Int của PostgreSQL chứa được
export const idSchema = yup
  .number()
  .typeError("Mã không hợp lệ")
  .integer("Mã không hợp lệ")
  .min(1, "Mã không hợp lệ")
  .max(2147483647, "Mã không hợp lệ")
  .required("Thiếu mã");

// Hai ô phân trang ?page=1&limit=10, không gửi thì lấy trang đầu, 10 dòng.
// Dùng: yup.object({ ...pageFields, specialtyId: ... })
export const pageFields = {
  page: yup
    .number()
    .typeError("Số trang không hợp lệ")
    .integer("Số trang không hợp lệ")
    .min(1, "Số trang không hợp lệ")
    .max(100000, "Số trang không hợp lệ")
    .default(1),
  limit: yup
    .number()
    .typeError("Số dòng mỗi trang không hợp lệ")
    .integer("Số dòng mỗi trang không hợp lệ")
    .min(1, "Số dòng mỗi trang không hợp lệ")
    .max(50, "Mỗi trang tối đa 50 dòng") // không cho lấy hết một lần, database nhiều dòng sẽ chậm
    .default(10),
};

// Ẩn hoặc hiện lại: { "isActive": false }
export const statusSchema = yup.object({
  isActive: yup.boolean().required("Thiếu trạng thái"),
});

// Dùng cho PATCH: phải gửi ít nhất một ô, không thì báo lỗi
export const hasAnyValue = (value: object) => Object.values(value).some((v) => v !== undefined);

export type StatusInput = yup.InferType<typeof statusSchema>;
