// Kiểu dữ liệu cho phần đăng nhập và phân quyền.

// Ba vai trò, phải giống enum Role trong contract.prisma
export type Role = "PATIENT" | "DOCTOR" | "ADMIN";

// Người đang gọi API, lấy ra từ access token
export interface AuthUser {
  id: number; // id ở bảng users, không phải id ở bảng patients hay doctors
  role: Role;
}

// Express không biết req có thuộc tính user, nên phải khai báo thêm ở đây.
// Dấu ?: route nào không bắt đăng nhập thì req.user không có
declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}
