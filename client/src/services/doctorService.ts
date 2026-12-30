import { axiosClient } from "../api/axiosClient";
import type { DoctorFormValues } from "../schemas/doctorSchema";
import type { ApiSuccess, Page, PaginationMeta } from "../types/api";
import type { AdminDoctor, AdminDoctorSummary, Doctor, DoctorSummary } from "../types/doctor";

// API phân trang nào cũng trả về data và meta, gom lại thành một object cho dễ dùng
async function getPage<T>(url: string, params: object): Promise<Page<T>> {
  const res = await axiosClient.get<ApiSuccess<T[]> & { meta: PaginationMeta }>(url, { params });
  return { items: res.data.data, meta: res.data.meta };
}

// Bác sĩ đang hoạt động. Không có specialtyId thì lấy mọi khoa (Axios tự bỏ ô undefined)
export const getDoctors = (params: { page: number; specialtyId?: number }) =>
  getPage<DoctorSummary>("/doctors", params);

export async function getDoctor(id: string) {
  const res = await axiosClient.get<ApiSuccess<Doctor>>(`/doctors/${encodeURIComponent(id)}`);
  return res.data.data;
}

// ===== ADMIN =====

// Mọi bác sĩ, kể cả đang ẩn
export const getAllDoctors = (page: number) =>
  getPage<AdminDoctorSummary>("/admin/doctors", { page });

export async function getDoctorForAdmin(id: number) {
  const res = await axiosClient.get<ApiSuccess<AdminDoctor>>(`/admin/doctors/${id}`);
  return res.data.data;
}

// Thêm bác sĩ kèm tài khoản đăng nhập, trả về mã bác sĩ mới
export async function createDoctor(data: DoctorFormValues) {
  const res = await axiosClient.post<ApiSuccess<{ id: number }>>("/admin/doctors", data);
  return res.data.data.id;
}

// Sửa thông tin. Email và mật khẩu không sửa ở đây nên không gửi
export async function updateDoctor(id: number, data: DoctorFormValues) {
  const { fullName, specialtyId, experience, bio } = data;
  await axiosClient.patch(`/admin/doctors/${id}`, { fullName, specialtyId, experience, bio });
}

// Ẩn (false) hoặc hiện lại (true)
export async function setDoctorStatus(id: number, isActive: boolean) {
  await axiosClient.patch(`/admin/doctors/${id}/status`, { isActive });
}

export async function deleteDoctor(id: number) {
  await axiosClient.delete(`/admin/doctors/${id}`);
}
