// Controller: nhận request, gọi service, rồi trả kết quả về cho client.
import type { RequestHandler } from "express";
import * as specialtyService from "../services/specialtyService.js";
import type { ApiSuccess } from "../types/api.js";

// GET /api/v1/specialties
// Không cần try/catch: service bị lỗi thì Express 5 tự chuyển sang errorHandler
export const getSpecialties: RequestHandler = async (_req, res) => {
  const specialties = await specialtyService.getActiveSpecialties();

  const body: ApiSuccess<typeof specialties> = {
    success: true,
    data: specialties,
    message: "Lấy danh sách chuyên khoa thành công",
  };
  res.json(body); // không ghi status thì mặc định là 200
};
