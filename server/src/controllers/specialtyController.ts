// Controller: nhận request, gọi service, rồi trả kết quả về cho client.
import type { RequestHandler } from "express";
import type { StatusInput } from "../schemas/commonSchema.js";
import type { CreateSpecialtyInput, UpdateSpecialtyInput } from "../schemas/specialtySchema.js";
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

// ===== ADMIN =====

// GET /api/v1/admin/specialties
export const getAllSpecialties: RequestHandler = async (_req, res) => {
  const specialties = await specialtyService.getAllSpecialties();

  const body: ApiSuccess<typeof specialties> = {
    success: true,
    data: specialties,
    message: "Lấy danh sách chuyên khoa thành công",
  };
  res.json(body);
};

// POST /api/v1/admin/specialties
export const createSpecialty: RequestHandler = async (req, res) => {
  const specialty = await specialtyService.createSpecialty(req.body as CreateSpecialtyInput);

  const body: ApiSuccess<typeof specialty> = {
    success: true,
    data: specialty,
    message: "Đã thêm chuyên khoa",
  };
  res.status(201).json(body);
};

// PATCH /api/v1/admin/specialties/:id
export const updateSpecialty: RequestHandler = async (req, res) => {
  await specialtyService.updateSpecialty(res.locals.id, req.body as UpdateSpecialtyInput);

  const body: ApiSuccess<null> = { success: true, data: null, message: "Đã lưu" };
  res.json(body);
};

// PATCH /api/v1/admin/specialties/:id/status
export const setSpecialtyStatus: RequestHandler = async (req, res) => {
  const { isActive } = req.body as StatusInput;
  await specialtyService.setSpecialtyStatus(res.locals.id, isActive);

  const body: ApiSuccess<null> = {
    success: true,
    data: null,
    message: isActive ? "Đã hiện lại" : "Đã ẩn chuyên khoa",
  };
  res.json(body);
};

// DELETE /api/v1/admin/specialties/:id
export const deleteSpecialty: RequestHandler = async (_req, res) => {
  await specialtyService.deleteSpecialty(res.locals.id);

  const body: ApiSuccess<null> = { success: true, data: null, message: "Đã xóa chuyên khoa" };
  res.json(body);
};
