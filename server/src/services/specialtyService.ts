// Service: chỗ duy nhất được gọi database. Không biết gì về req, res.
import { db } from "../prisma/db.js";
import type { CreateSpecialtyInput, UpdateSpecialtyInput } from "../schemas/specialtySchema.js";
import { AppError } from "../utils/AppError.js";
import { getProp } from "../utils/getProp.js";

// Lấy các chuyên khoa đang hoạt động, xếp theo tên.
// Chuyên khoa bị admin ẩn (isActive = false) thì không lấy.
export async function getActiveSpecialties() {
  return await db.orm.public.Specialty
    .where({ isActive: true })
    .select("id", "name", "description") // chỉ lấy 3 cột này
    .orderBy((s) => s.name.asc()) // asc: từ A tới Z
    .all();
}

// ===== ADMIN QUẢN LÝ (UC22) =====

// Mọi chuyên khoa, kể cả đang ẩn, kèm số bác sĩ. Phòng khám chỉ có vài khoa nên không phân trang.
export async function getAllSpecialties() {
  const specialties = await db.orm.public.Specialty
    .select("id", "name", "description", "isActive")
    .include("doctors", (doctors) => doctors.count())
    .orderBy((s) => s.name.asc())
    .all();
  return specialties.map(({ doctors, ...specialty }) => ({ ...specialty, doctorCount: doctors }));
}

function nameUsedError() {
  const message = "Tên này đã có rồi";
  return new AppError(409, message, [{ field: "name", message }]);
}

// Tên đã có chưa, không phân biệt chữ hoa chữ thường. exceptId: khoa đang sửa thì không tính nó.
// Database chỉ chặn được tên giống y hệt, "nhi" với "Nhi" vẫn lọt nên phải tự kiểm tra.
async function checkName(name: string, exceptId?: number) {
  const specialties = await db.orm.public.Specialty.select("id", "name").all();
  const isUsed = specialties.some(
    (item) => item.id !== exceptId && item.name.toLowerCase() === name.toLowerCase(),
  );
  if (isUsed) throw nameUsedError();
}

// Chạy một câu ghi vào database, trùng tên thì đổi thành câu báo dễ hiểu.
// Cần vì hai người lưu cùng lúc thì cả hai đều qua được checkName.
async function catchNameUsed<T>(write: () => PromiseLike<T>): Promise<T> {
  try {
    return await write();
  } catch (error) {
    if (getProp(error, "sqlState") === "23505") throw nameUsedError();
    throw error;
  }
}

// Thêm chuyên khoa
export async function createSpecialty(input: CreateSpecialtyInput) {
  await checkName(input.name);
  const specialty = await catchNameUsed(() =>
    db.orm.public.Specialty.create({ name: input.name, description: input.description || null }),
  );
  return { id: specialty.id };
}

// Sửa tên, mô tả. Ô nào không gửi lên thì giữ nguyên.
export async function updateSpecialty(id: number, input: UpdateSpecialtyInput) {
  const { name, description } = input;
  if (name !== undefined) await checkName(name, id);

  const specialty = await catchNameUsed(() =>
    db.orm.public.Specialty.where({ id }).updateFirst({
      // Dấu ... với điều kiện: có gửi ô này lên thì mới đưa vào
      ...(name !== undefined && { name }),
      ...(description !== undefined && { description: description || null }),
    }),
  );
  if (!specialty) throw new AppError(404, "Không tìm thấy chuyên khoa");
}

// Ẩn hoặc hiện lại. Ẩn khoa thì bệnh nhân không lọc theo khoa đó được, bác sĩ trong khoa vẫn còn.
export async function setSpecialtyStatus(id: number, isActive: boolean) {
  const specialty = await db.orm.public.Specialty.where({ id }).updateFirst({ isActive });
  if (!specialty) throw new AppError(404, "Không tìm thấy chuyên khoa");
}

// Xóa hẳn, chỉ được khi khoa chưa có bác sĩ.
export async function deleteSpecialty(id: number) {
  const { total } = await db.orm.public.Doctor
    .where({ specialtyId: id })
    .aggregate((a) => ({ total: a.count() }));
  if (total > 0) throw new AppError(409, `Khoa này đang có ${total} bác sĩ nên chỉ ẩn được, không xóa được`);

  // Vừa đếm xong mà có người thêm bác sĩ vào khoa thì khóa ngoại (onDelete: Restrict) chặn lại
  const specialty = await db.orm.public.Specialty.where({ id }).deleteFirst();
  if (!specialty) throw new AppError(404, "Không tìm thấy chuyên khoa");
}
