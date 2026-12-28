// Cấu hình Express. Request đi qua các dòng app.use theo thứ tự từ trên xuống.
import cors from "cors";
import express from "express";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import { apiRoutes } from "./routes/index.js";

export const app = express();

// Trình duyệt chặn trang web gọi API khác địa chỉ, cors cho phép riêng trang của mình.
// Dấu ??: không có FE_URL thì dùng địa chỉ mặc định của Vite
app.use(cors({ origin: process.env.FE_URL ?? "http://localhost:5173" }));

// Đọc body dạng JSON rồi đưa vào req.body
app.use(express.json());

app.use("/api/v1", apiRoutes);

// Hai dòng này phải nằm cuối: không route nào khớp thì báo 404, rồi mới tới bắt lỗi chung
app.use(notFound);
app.use(errorHandler);
