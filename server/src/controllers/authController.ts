import type { RequestHandler } from "express";
import type { LoginInput, RefreshTokenInput, RegisterInput } from "../schemas/authSchema.js";
import * as authService from "../services/authService.js";
import type { ApiSuccess } from "../types/api.js";
import { AppError } from "../utils/AppError.js";

// req.body ở các hàm dưới đã qua validateBody nên chắc chắn đúng kiểu, dùng "as" được

// POST /api/v1/auth/register
export const register: RequestHandler = async (req, res) => {
  const user = await authService.register(req.body as RegisterInput);

  const body: ApiSuccess<typeof user> = {
    success: true,
    data: user,
    message: "Đăng ký thành công",
  };
  res.status(201).json(body); // 201: đã tạo mới
};

// POST /api/v1/auth/login: trang của bệnh nhân
export const loginPatient: RequestHandler = async (req, res) => {
  const result = await authService.login(req.body as LoginInput, ["PATIENT"]);

  const body: ApiSuccess<typeof result> = {
    success: true,
    data: result,
    message: "Đăng nhập thành công",
  };
  res.json(body);
};

// POST /api/v1/auth/staff/login: trang của bác sĩ và admin
export const loginStaff: RequestHandler = async (req, res) => {
  const result = await authService.login(req.body as LoginInput, ["DOCTOR", "ADMIN"]);

  const body: ApiSuccess<typeof result> = {
    success: true,
    data: result,
    message: "Đăng nhập thành công",
  };
  res.json(body);
};

// POST /api/v1/auth/refresh
export const refresh: RequestHandler = async (req, res) => {
  const { refreshToken } = req.body as RefreshTokenInput;
  const tokens = await authService.refreshTokens(refreshToken);

  const body: ApiSuccess<typeof tokens> = {
    success: true,
    data: tokens,
    message: "Làm mới token thành công",
  };
  res.json(body);
};

// POST /api/v1/auth/logout
export const logout: RequestHandler = async (req, res) => {
  const { refreshToken } = req.body as RefreshTokenInput;
  await authService.logout(refreshToken);

  const body: ApiSuccess<null> = { success: true, data: null, message: "Đăng xuất thành công" };
  res.json(body);
};

// GET /api/v1/auth/me
export const getMe: RequestHandler = async (req, res) => {
  // Route đã có authenticate nên lúc nào cũng có req.user, kiểm tra để TypeScript yên tâm
  if (!req.user) throw new AppError(401, "Bạn chưa đăng nhập");
  const user = await authService.getCurrentUser(req.user.id);

  const body: ApiSuccess<typeof user> = {
    success: true,
    data: user,
    message: "Lấy thông tin người dùng thành công",
  };
  res.json(body);
};
