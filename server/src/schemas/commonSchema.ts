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
