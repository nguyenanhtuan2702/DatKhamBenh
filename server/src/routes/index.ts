import { Router } from "express";
import { adminRoutes } from "./adminRoutes.js";
import { authRoutes } from "./authRoutes.js";
import { doctorRoutes } from "./doctorRoutes.js";
import { patientRoutes } from "./patientRoutes.js";
import { specialtyRoutes } from "./specialtyRoutes.js";

// Gom route của mọi chức năng về một chỗ, app.ts gắn vào /api/v1
export const apiRoutes = Router();

apiRoutes.use("/auth", authRoutes);
apiRoutes.use("/doctors", doctorRoutes);
apiRoutes.use("/patients", patientRoutes);
apiRoutes.use("/specialties", specialtyRoutes);
apiRoutes.use("/admin", adminRoutes);
