import { isAxiosError } from "axios";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import type { ApiError } from "../types/api";

// Mã lỗi HTTP, ví dụ 401. Không phải lỗi từ server thì trả về undefined
export function getErrorStatus(error: unknown): number | undefined {
  return isAxiosError(error) ? error.response?.status : undefined;
}

// Đổi lỗi thành một câu để hiện lên trang
export function getErrorMessage(error: unknown): string {
  if (isAxiosError<ApiError>(error)) {
    // Có response nghĩa là server có trả lời, dùng câu báo của server
    if (error.response) return error.response.data?.message ?? "Server bị lỗi, bạn thử lại sau nhé";
    return "Không kết nối được tới phòng khám. Bạn kiểm tra mạng rồi thử lại nhé.";
  }
  return "Có lỗi xảy ra, bạn thử lại nhé";
}

// Server báo lỗi từng ô thì đưa câu báo về đúng ô đó trong form.
// Trả về true nếu có ít nhất một ô được báo, false thì trang tự hiện lỗi chung.
export function showFieldErrors<T extends FieldValues>(error: unknown, form: UseFormReturn<T>) {
  if (!isAxiosError<ApiError>(error)) return false;

  // Chỉ nhận những ô có trong form, ô lạ mà gắn vào thì không hiện ở đâu cả
  const fields = Object.keys(form.getValues());
  const errors = (error.response?.data?.errors ?? []).filter((e) => fields.includes(e.field));

  errors.forEach(({ field, message }, index) => {
    // Đưa con trỏ tới ô sai đầu tiên
    form.setError(field as Path<T>, { message }, { shouldFocus: index === 0 });
  });
  return errors.length > 0;
}
