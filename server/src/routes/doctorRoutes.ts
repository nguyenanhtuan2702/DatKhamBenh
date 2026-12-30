import { Router } from "express";
import { getDoctor, getDoctors } from "../controllers/doctorController.js";
import { validateId, validateQuery } from "../middleware/validate.js";
import { listDoctorsSchema } from "../schemas/doctorSchema.js";

// Các đường dẫn bắt đầu bằng /api/v1/doctors, không cần đăng nhập
export const doctorRoutes = Router();

doctorRoutes.get("/", validateQuery(listDoctorsSchema), getDoctors);
doctorRoutes.get("/:id", validateId, getDoctor);
