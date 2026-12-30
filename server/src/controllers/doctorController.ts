import type { RequestHandler } from "express";
import type { StatusInput } from "../schemas/commonSchema.js";
import type { CreateDoctorInput, UpdateDoctorInput } from "../schemas/doctorSchema.js";
import * as doctorService from "../services/doctorService.js";
import type { ApiSuccess } from "../types/api.js";

// res.locals.query, res.locals.id: middleware validateQuery, validateId đã kiểm tra và đổi kiểu

// GET /api/v1/doctors?specialtyId=2&page=1&limit=10
export const getDoctors: RequestHandler = async (_req, res) => {
  const { doctors, meta } = await doctorService.getActiveDoctors(res.locals.query);

  const body: ApiSuccess<typeof doctors> = {
    success: true,
    data: doctors,
    message: "Lấy danh sách bác sĩ thành công",
    meta,
  };
  res.json(body);
};

// GET /api/v1/doctors/:id
export const getDoctor: RequestHandler = async (_req, res) => {
  const doctor = await doctorService.getActiveDoctorById(res.locals.id);

  const body: ApiSuccess<typeof doctor> = {
    success: true,
    data: doctor,
    message: "Lấy hồ sơ bác sĩ thành công",
  };
  res.json(body);
};

// ===== ADMIN =====

// GET /api/v1/admin/doctors?page=1&limit=10
export const getAllDoctors: RequestHandler = async (_req, res) => {
  const { doctors, meta } = await doctorService.getAllDoctors(res.locals.query);

  const body: ApiSuccess<typeof doctors> = {
    success: true,
    data: doctors,
    message: "Lấy danh sách bác sĩ thành công",
    meta,
  };
  res.json(body);
};

// GET /api/v1/admin/doctors/:id
export const getDoctorForAdmin: RequestHandler = async (_req, res) => {
  const doctor = await doctorService.getDoctorForAdmin(res.locals.id);

  const body: ApiSuccess<typeof doctor> = {
    success: true,
    data: doctor,
    message: "Lấy thông tin bác sĩ thành công",
  };
  res.json(body);
};

// POST /api/v1/admin/doctors
export const createDoctor: RequestHandler = async (req, res) => {
  const doctor = await doctorService.createDoctor(req.body as CreateDoctorInput);

  const body: ApiSuccess<typeof doctor> = {
    success: true,
    data: doctor,
    message: "Đã thêm bác sĩ",
  };
  res.status(201).json(body);
};

// PATCH /api/v1/admin/doctors/:id
export const updateDoctor: RequestHandler = async (req, res) => {
  const doctor = await doctorService.updateDoctor(res.locals.id, req.body as UpdateDoctorInput);

  const body: ApiSuccess<typeof doctor> = { success: true, data: doctor, message: "Đã lưu" };
  res.json(body);
};

// PATCH /api/v1/admin/doctors/:id/status
export const setDoctorStatus: RequestHandler = async (req, res) => {
  const { isActive } = req.body as StatusInput;
  const doctor = await doctorService.setDoctorStatus(res.locals.id, isActive);

  const body: ApiSuccess<typeof doctor> = {
    success: true,
    data: doctor,
    message: isActive ? "Bác sĩ đã nhận lịch lại" : "Đã ẩn bác sĩ",
  };
  res.json(body);
};

// DELETE /api/v1/admin/doctors/:id
export const deleteDoctor: RequestHandler = async (_req, res) => {
  await doctorService.deleteDoctor(res.locals.id);

  const body: ApiSuccess<null> = { success: true, data: null, message: "Đã xóa bác sĩ" };
  res.json(body);
};
