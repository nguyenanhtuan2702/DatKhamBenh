import type { RequestHandler } from "express";
import type { UpdatePatientInput } from "../schemas/patientSchema.js";
import * as patientService from "../services/patientService.js";
import type { ApiSuccess } from "../types/api.js";

// res.locals.id: mã trên đường dẫn, middleware validateId đã đổi sang số

// GET /api/v1/patients/:id
export const getPatient: RequestHandler = async (_req, res) => {
  const patient = await patientService.getPatientById(res.locals.id);

  const body: ApiSuccess<typeof patient> = {
    success: true,
    data: patient,
    message: "Lấy hồ sơ thành công",
  };
  res.json(body);
};

// PATCH /api/v1/patients/:id
export const updatePatient: RequestHandler = async (req, res) => {
  const patient = await patientService.updatePatient(
    res.locals.id,
    req.body as UpdatePatientInput,
  );

  const body: ApiSuccess<typeof patient> = {
    success: true,
    data: patient,
    message: "Đã lưu hồ sơ",
  };
  res.json(body);
};
