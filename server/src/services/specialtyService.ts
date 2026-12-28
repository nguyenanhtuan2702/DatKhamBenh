// Service: chỗ duy nhất được gọi database. Không biết gì về req, res.
import { db } from "../prisma/db.js";

// Lấy các chuyên khoa đang hoạt động, xếp theo tên.
// Chuyên khoa bị admin ẩn (isActive = false) thì không lấy.
export async function getActiveSpecialties() {
  return await db.orm.public.Specialty
    .where({ isActive: true })
    .select("id", "name", "description") // chỉ lấy 3 cột này
    .orderBy((s) => s.name.asc()) // asc: từ A tới Z
    .all();
}
