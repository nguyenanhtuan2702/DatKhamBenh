export interface Specialty {
  id: number;
  name: string;
  description: string | null;
}

// Admin thấy thêm hai ô này
export interface AdminSpecialty extends Specialty {
  isActive: boolean; // false là đang ẩn
  doctorCount: number;
}
