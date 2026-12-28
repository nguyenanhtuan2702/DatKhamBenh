// Khuôn dữ liệu trả về, API nào cũng theo khuôn này để client dễ xử lý.

// Thông tin phân trang, chỉ có ở API trả về danh sách dài
export interface PaginationMeta {
  total: number; // tổng số dòng
  page: number; // đang ở trang mấy
  limit: number; // mỗi trang bao nhiêu dòng
  totalPages: number; // tổng số trang
}

// Khi thành công. T là kiểu của data, mỗi API một kiểu khác nhau,
// ví dụ ApiSuccess<Specialty[]> là trả về danh sách chuyên khoa
export interface ApiSuccess<T> {
  success: true;
  data: T;
  message: string;
  meta?: PaginationMeta;
}

// Lỗi của một ô nhập, ví dụ { field: "email", message: "Email không hợp lệ" }
export interface FieldError {
  field: string;
  message: string;
}

// Khi có lỗi
export interface ApiError {
  success: false;
  message: string;
  errors?: FieldError[];
}
