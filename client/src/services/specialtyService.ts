import { axiosClient } from "../api/axiosClient";
import type { ApiSuccess } from "../types/api";
import type { Specialty } from "../types/specialty";

// Các chuyên khoa đang hoạt động
export async function getSpecialties() {
  const res = await axiosClient.get<ApiSuccess<Specialty[]>>("/specialties");
  return res.data.data;
}
