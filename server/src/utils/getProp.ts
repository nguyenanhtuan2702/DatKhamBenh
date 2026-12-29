// Lấy một thuộc tính của thứ chưa biết là gì, ví dụ mã lỗi của database.
// Lỗi bắt được có thể là bất cứ thứ gì nên phải kiểm tra trước, không có thì trả về undefined.
export function getProp(value: unknown, key: string): unknown {
  if (typeof value === "object" && value !== null && key in value) {
    return (value as Record<string, unknown>)[key];
  }
  return undefined;
}
