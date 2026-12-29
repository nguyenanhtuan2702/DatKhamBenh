import { Router } from "express";
import * as authController from "../controllers/authController.js";
import { authenticate } from "../middleware/authenticate.js";
import { validateBody } from "../middleware/validate.js";
import { loginSchema, refreshTokenSchema, registerSchema } from "../schemas/authSchema.js";

// Các đường dẫn bắt đầu bằng /api/v1/auth
export const authRoutes = Router();

authRoutes.post("/register", validateBody(registerSchema), authController.register);
authRoutes.post("/login", validateBody(loginSchema), authController.loginPatient);
authRoutes.post("/staff/login", validateBody(loginSchema), authController.loginStaff);
authRoutes.post("/refresh", validateBody(refreshTokenSchema), authController.refresh);
authRoutes.post("/logout", validateBody(refreshTokenSchema), authController.logout);
authRoutes.get("/me", authenticate, authController.getMe);
