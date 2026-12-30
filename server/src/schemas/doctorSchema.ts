import * as yup from "yup";
import { newAccountFields } from "./authSchema.js";
import { hasAnyValue, idSchema, pageFields, textSchema } from "./commonSchema.js";
import { patientFields } from "./patientSchema.js";

// GET /doctors?specialtyId=2&page=1&limit=10
export const listDoctorsSchema = yup.object({
  ...pageFields,
  specialtyId: idSchema.notRequired(), // không gửi thì lấy mọi khoa
});

// Các ô admin nhập cho bác sĩ
const doctorFields = {
  fullName: patientFields.fullName, // luật họ tên giống bên bệnh nhân
  specialtyId: idSchema.required("Bạn chưa chọn chuyên khoa"),
  experience: textSchema
    .required("Bạn chưa nhập kinh nghiệm")
    .max(255, "Kinh nghiệm dài tối đa 255 ký tự"),
  bio: textSchema.max(1000, "Giới thiệu dài tối đa 1000 ký tự"), // để trống được
};

// POST /admin/doctors: thêm bác sĩ là tạo luôn tài khoản đăng nhập
export const createDoctorSchema = yup.object({ ...doctorFields, ...newAccountFields });

// PATCH /admin/doctors/:id: gửi ô nào sửa ô đó. Email và mật khẩu không sửa ở đây
export const updateDoctorSchema = yup
  .object(doctorFields)
  .partial()
  .test("co-du-lieu", "Bạn chưa gửi thông tin nào để sửa", hasAnyValue);

export type ListDoctorsInput = yup.InferType<typeof listDoctorsSchema>;
export type CreateDoctorInput = yup.InferType<typeof createDoctorSchema>;
export type UpdateDoctorInput = yup.InferType<typeof updateDoctorSchema>;
