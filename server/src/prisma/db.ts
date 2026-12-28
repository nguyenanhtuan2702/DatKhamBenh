// Tạo kết nối tới database. Cả server dùng chung một biến db này.

// Đọc file .env rồi đưa các biến vào process.env
import "dotenv/config";
// postgres: hàm tạo kết nối tới PostgreSQL
import postgres from "@prisma/orm-postgres/runtime";
// contractFromJson: đọc contract.json để Prisma biết có bảng nào, cột nào
import { contractFromJson } from "@prisma/orm-postgres/static";
// Contract chỉ là kiểu dữ liệu, giúp VS Code gợi ý tên bảng, tên cột
import type { Contract } from "./contract.d.js";
import contractJson from "./contract.json" with { type: "json" };

const url = process.env.DATABASE_URL;

// Thiếu địa chỉ database thì dừng luôn, báo rõ để biết đường sửa
if (!url) {
  throw new Error("Thiếu DATABASE_URL trong file .env, xem mẫu ở .env.example");
}

// Lúc này chưa kết nối ngay, tới câu truy vấn đầu tiên mới kết nối
export const db = postgres({
  contract: contractFromJson<Contract>(contractJson),
  url,
});
