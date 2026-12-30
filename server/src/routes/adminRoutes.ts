import { Router } from "express";
import * as yup from "yup";
import * as doctorController from "../controllers/doctorController.js";
import * as specialtyController from "../controllers/specialtyController.js";
import { authenticate } from "../middleware/authenticate.js";
import { authorize } from "../middleware/authorize.js";
import { validateBody, validateId, validateQuery } from "../middleware/validate.js";
import { pageFields, statusSchema } from "../schemas/commonSchema.js";
import { createDoctorSchema, updateDoctorSchema } from "../schemas/doctorSchema.js";
import { createSpecialtySchema, updateSpecialtySchema } from "../schemas/specialtySchema.js";

// Các đường dẫn bắt đầu bằng /api/v1/admin
export const adminRoutes = Router();

// Dòng này phải nằm trên cùng: mọi API trong file đều phải là admin.
// API nào của admin cũng để ở đây thì không lo quên kiểm tra quyền
adminRoutes.use(authenticate, authorize("ADMIN"));

// ----- Bác sĩ (UC21) -----
adminRoutes.get("/doctors", validateQuery(yup.object(pageFields)), doctorController.getAllDoctors);
adminRoutes.post("/doctors", validateBody(createDoctorSchema), doctorController.createDoctor);
adminRoutes.get("/doctors/:id", validateId, doctorController.getDoctorForAdmin);
adminRoutes.patch(
  "/doctors/:id",
  validateId,
  validateBody(updateDoctorSchema),
  doctorController.updateDoctor,
);
adminRoutes.patch(
  "/doctors/:id/status",
  validateId,
  validateBody(statusSchema),
  doctorController.setDoctorStatus,
);
adminRoutes.delete("/doctors/:id", validateId, doctorController.deleteDoctor);

// ----- Chuyên khoa (UC22) -----
adminRoutes.get("/specialties", specialtyController.getAllSpecialties);
adminRoutes.post(
  "/specialties",
  validateBody(createSpecialtySchema),
  specialtyController.createSpecialty,
);
adminRoutes.patch(
  "/specialties/:id",
  validateId,
  validateBody(updateSpecialtySchema),
  specialtyController.updateSpecialty,
);
adminRoutes.patch(
  "/specialties/:id/status",
  validateId,
  validateBody(statusSchema),
  specialtyController.setSpecialtyStatus,
);
adminRoutes.delete("/specialties/:id", validateId, specialtyController.deleteSpecialty);
