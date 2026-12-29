import { Router } from "express";
import { authRoutes } from "./authRoutes.js";
import { patientRoutes } from "./patientRoutes.js";
import { specialtyRoutes } from "./specialtyRoutes.js";

// Gom route của mọi chức năng về một chỗ, app.ts gắn vào /api/v1
export const apiRoutes = Router();

apiRoutes.use("/auth", authRoutes);
apiRoutes.use("/patients", patientRoutes);
apiRoutes.use("/specialties", specialtyRoutes);
