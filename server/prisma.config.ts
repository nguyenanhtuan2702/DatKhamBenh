// File cấu hình của Prisma 8: nói cho Prisma biết file contract ở đâu
// và database nằm ở địa chỉ nào.

// Đọc file .env rồi đưa các biến vào process.env
import "dotenv/config";
// definePrismaConfig: hàm khai báo cấu hình chung của Prisma
import { definePrismaConfig } from "prisma/config";
// defineConfig của gói PostgreSQL, đặt tên lại thành ormConfig cho khỏi nhầm.
// Import từ gói này nghĩa là dùng PostgreSQL
import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";

// export default: đưa cấu hình ra ngoài để lệnh "npx prisma ..." đọc được
export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/prisma/contract.prisma", // đường dẫn file contract
    db: {
      // địa chỉ database. Dấu ! bảo TypeScript là biến này chắc chắn có
      connection: process.env["DATABASE_URL"]!,
    },
  }),
});
