// Khuôn dữ liệu server trả về, giống file server/src/types/api.ts

export interface ApiSuccess<T> {
  success: true;
  data: T;
  message: string;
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
