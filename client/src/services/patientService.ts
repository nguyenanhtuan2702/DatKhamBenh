import { axiosClient } from "../api/axiosClient";
import type { ProfileForm } from "../schemas/patientSchema";
import type { ApiSuccess } from "../types/api";
import type { Patient } from "../types/patient";

// Xem hồ sơ bệnh nhân
export async function getPatient(id: number) {
  const res = await axiosClient.get<ApiSuccess<Patient>>(`/patients/${id}`);
  return res.data.data;
}

// Sửa hồ sơ, server trả về hồ sơ sau khi sửa
export async function updatePatient(id: number, data: ProfileForm) {
  const res = await axiosClient.patch<ApiSuccess<Patient>>(`/patients/${id}`, data);
  return res.data.data;
}
