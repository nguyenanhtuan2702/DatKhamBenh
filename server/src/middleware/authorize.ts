// Kiểm tra quyền. Cả hai hàm đều phải đặt sau authenticate, vì cần req.user.
import type { Request, RequestHandler, Response } from "express";
import type { Role } from "../types/auth.js";
import { AppError } from "../utils/AppError.js";

// Chỉ cho các vai trò này đi tiếp.
// Dùng: router.post("/doctors", authenticate, authorize("ADMIN"), createDoctor)
// Dấu ...: đưa vào bao nhiêu vai trò cũng được, ví dụ authorize("DOCTOR", "ADMIN")
export function authorize(...allowedRoles: Role[]): RequestHandler {
  return (req, _res, next) => {
    if (!req.user) throw new AppError(401, "Bạn chưa đăng nhập");
    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError(403, "Bạn không có quyền làm việc này");
    }
    next();
  };
}

// Chỉ cho chủ của dữ liệu đi tiếp. Hai bệnh nhân có cùng vai trò, authorize không phân biệt được,
// nên phải xem thêm dữ liệu này có đúng của người đang gọi không.
// getOwnerId: hàm tìm xem dữ liệu thuộc về ai, trả về id ở bảng users, không có thì null.
//
// Slide cho admin bỏ qua bước này. Ở đây thì không, vì admin không được sửa hồ sơ bệnh nhân.
// Việc nào admin làm hộ được (hủy lịch...) thì có API riêng của admin.
export function authorizeOwner(
  getOwnerId: (req: Request, res: Response) => Promise<number | null>,
): RequestHandler {
  return async (req, res, next) => {
    if (!req.user) throw new AppError(401, "Bạn chưa đăng nhập");

    const ownerId = await getOwnerId(req, res);
    if (ownerId === null) throw new AppError(404, "Không tìm thấy dữ liệu");
    if (ownerId !== req.user.id) throw new AppError(403, "Đây không phải dữ liệu của bạn");
    next();
  };
}
