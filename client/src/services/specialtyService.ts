import { axiosClient } from "../api/axiosClient";
import type { ApiSuccess } from "../types/api";
import type { SpecialtyFormValues } from "../schemas/doctorSchema";
import type { AdminSpecialty, Specialty } from "../types/specialty";

// Các chuyên khoa đang hoạt động
export async function getSpecialties() {
  const res = await axiosClient.get<ApiSuccess<Specialty[]>>("/specialties");
  return res.data.data;
}

// ===== ADMIN =====

// Mọi chuyên khoa, kể cả đang ẩn
export async function getAllSpecialties() {
  const res = await axiosClient.get<ApiSuccess<AdminSpecialty[]>>("/admin/specialties");
  return res.data.data;
}

// Trả về mã chuyên khoa mới
export async function createSpecialty(data: SpecialtyFormValues) {
  const res = await axiosClient.post<ApiSuccess<{ id: number }>>("/admin/specialties", data);
  return res.data.data.id;
}

export async function updateSpecialty(id: number, data: SpecialtyFormValues) {
  await axiosClient.patch(`/admin/specialties/${id}`, data);
}

// Ẩn (false) hoặc hiện lại (true)
export async function setSpecialtyStatus(id: number, isActive: boolean) {
  await axiosClient.patch(`/admin/specialties/${id}/status`, { isActive });
}

export async function deleteSpecialty(id: number) {
  await axiosClient.delete(`/admin/specialties/${id}`);
}
