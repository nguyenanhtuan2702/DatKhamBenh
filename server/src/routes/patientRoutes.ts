import { Router } from "express";
import { getPatient, updatePatient } from "../controllers/patientController.js";
import { authenticate } from "../middleware/authenticate.js";
import { authorize, authorizeOwner } from "../middleware/authorize.js";
import { validateBody, validateId } from "../middleware/validate.js";
import { updatePatientSchema } from "../schemas/patientSchema.js";
import { getOwnerId } from "../services/patientService.js";

// Các đường dẫn bắt đầu bằng /api/v1/patients
export const patientRoutes = Router();

// Mọi route trong file này đều phải đăng nhập và phải là bệnh nhân
patientRoutes.use(authenticate, authorize("PATIENT"));

// Bệnh nhân chỉ xem và sửa được hồ sơ của chính mình
const isOwner = authorizeOwner((_req, res) => getOwnerId(res.locals.id));

patientRoutes.get("/:id", validateId, isOwner, getPatient);
patientRoutes.patch("/:id", validateId, isOwner, validateBody(updatePatientSchema), updatePatient);
