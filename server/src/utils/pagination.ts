// Phân trang, dùng chung cho mọi danh sách.
// Luật kiểm tra ?page=1&limit=10 nằm ở pageFields trong schemas/commonSchema.ts.
import type { PaginationMeta } from "../types/api.js";

export interface PageInput {
  page: number; // trang mấy, bắt đầu từ 1
  limit: number; // mỗi trang bao nhiêu dòng
}

// Phải bỏ qua bao nhiêu dòng. Ví dụ trang 3, mỗi trang 10 dòng thì bỏ 20 dòng của trang 1 và 2
export function getOffset({ page, limit }: PageInput): number {
  return (page - 1) * limit;
}

// Thông tin phân trang trả về cho client
export function createMeta(total: number, { page, limit }: PageInput): PaginationMeta {
  // Math.ceil: làm tròn lên, 21 dòng chia 10 thì cần 3 trang
  return { total, page, limit, totalPages: Math.ceil(total / limit) };
}
