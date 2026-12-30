// Khuôn dữ liệu server trả về, giống file server/src/types/api.ts

export interface ApiSuccess<T> {
  success: true;
  data: T;
  message: string;
  meta?: PaginationMeta;
}

// Lỗi của một ô nhập, ví dụ { field: "email", message: "Email này đã được dùng" }
export interface FieldError {
  field: string;
  message: string;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: FieldError[];
}

// Thông tin phân trang, chỉ có ở danh sách dài
export interface PaginationMeta {
  total: number; // tổng số dòng
  page: number; // đang ở trang mấy
  limit: number; // mỗi trang bao nhiêu dòng
  totalPages: number; // tổng số trang
}

// Một trang của danh sách
export interface Page<T> {
  items: T[];
  meta: PaginationMeta;
}
