// Hồ sơ bệnh nhân. Số điện thoại và ngày sinh trống được, vì đăng nhập Google không có hai thứ này
export interface Patient {
  id: number;
  email: string;
  fullName: string;
  phone: string | null;
  dateOfBirth: string | null; // dạng "1996-05-12"
}
