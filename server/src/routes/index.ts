import { Router } from "express";
import { specialtyRoutes } from "./specialtyRoutes.js";

// Gom route của mọi chức năng về một chỗ, app.ts gắn vào /api/v1
export const apiRoutes = Router();

apiRoutes.use("/specialties", specialtyRoutes);
