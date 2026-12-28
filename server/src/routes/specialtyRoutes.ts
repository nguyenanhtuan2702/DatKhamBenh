import { Router } from "express";
import { getSpecialties } from "../controllers/specialtyController.js";

// Các đường dẫn bắt đầu bằng /api/v1/specialties
export const specialtyRoutes = Router();

specialtyRoutes.get("/", getSpecialties);
