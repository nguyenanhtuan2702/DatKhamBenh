import * as yup from "yup";
import { hasAnyValue, textSchema } from "./commonSchema.js";

const specialtyFields = {
  name: textSchema
    .required("Bạn chưa nhập tên")
    .max(100, "Tên dài tối đa 100 ký tự"),
  description: textSchema.max(500, "Mô tả dài tối đa 500 ký tự"), // để trống được
};

// POST /admin/specialties
export const createSpecialtySchema = yup.object(specialtyFields);

// PATCH /admin/specialties/:id
export const updateSpecialtySchema = yup
  .object(specialtyFields)
  .partial()
  .test("co-du-lieu", "Bạn chưa gửi thông tin nào để sửa", hasAnyValue);

export type CreateSpecialtyInput = yup.InferType<typeof createSpecialtySchema>;
export type UpdateSpecialtyInput = yup.InferType<typeof updateSpecialtySchema>;
