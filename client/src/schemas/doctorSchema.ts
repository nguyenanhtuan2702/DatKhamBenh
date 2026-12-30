// Luật kiểm tra form bác sĩ và chuyên khoa của admin, giống bên server
import * as yup from "yup";
import { newAccountFields } from "./authSchema";
import { patientFields } from "./patientSchema";

const doctorFields = {
  fullName: patientFields.fullName,
  // Chưa chọn thì ô chọn có giá trị 0
  specialtyId: yup.number().required().min(1, "Bạn chưa chọn chuyên khoa"),
  experience: yup
    .string()
    .trim()
    .required("Bạn chưa nhập kinh nghiệm")
    .max(255, "Kinh nghiệm dài tối đa 255 ký tự"),
  bio: yup.string().trim().default("").max(1000, "Giới thiệu dài tối đa 1000 ký tự"),
};

// Thêm bác sĩ: cần thêm email và mật khẩu để tạo tài khoản
export const createDoctorSchema = yup.object({ ...doctorFields, ...newAccountFields });

// Sửa bác sĩ: hai ô đó không hiện nên không kiểm tra
export const updateDoctorSchema = yup.object({
  ...doctorFields,
  email: yup.string().defined(),
  password: yup.string().defined(),
});

export const specialtySchema = yup.object({
  name: yup.string().trim().required("Bạn chưa nhập tên").max(100, "Tên dài tối đa 100 ký tự"),
  description: yup.string().trim().default("").max(500, "Mô tả dài tối đa 500 ký tự"),
});

export type DoctorFormValues = yup.InferType<typeof createDoctorSchema>;
export type SpecialtyFormValues = yup.InferType<typeof specialtySchema>;
