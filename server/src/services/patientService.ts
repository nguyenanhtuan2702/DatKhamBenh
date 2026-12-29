// Hồ sơ bệnh nhân (UC04).
import { db } from "../prisma/db.js";
import type { UpdatePatientInput } from "../schemas/patientSchema.js";
import { AppError } from "../utils/AppError.js";

// Hồ sơ này của tài khoản nào, trả về id ở bảng users. Không có hồ sơ thì trả về null.
// Middleware authorizeOwner dùng hàm này để biết có phải hồ sơ của người đang gọi không.
export async function getOwnerId(patientId: number): Promise<number | null> {
  const patient = await db.orm.public.Patient.where({ id: patientId }).select("userId").first();
  return patient?.userId ?? null;
}

// Xem hồ sơ. Họ tên và email nằm ở bảng users nên phải lấy kèm qua include.
export async function getPatientById(id: number) {
  const patient = await db.orm.public.Patient
    .where({ id })
    .select("id", "phone", "dateOfBirth")
    .include("user", (user) => user.select("email", "fullName"))
    .first();
  // Dấu ?.: không có hồ sơ, hoặc hồ sơ không có tài khoản, thì đều coi như không tìm thấy
  if (!patient?.user) throw new AppError(404, "Không tìm thấy hồ sơ");

  // Gom về một lớp cho client dễ dùng: patient.fullName thay vì patient.user.fullName
  return {
    id: patient.id,
    email: patient.user.email,
    fullName: patient.user.fullName,
    phone: patient.phone,
    dateOfBirth: patient.dateOfBirth,
  };
}

// Sửa hồ sơ. Ô nào không gửi lên thì giữ nguyên.
export async function updatePatient(id: number, input: UpdatePatientInput) {
  const { fullName, phone, dateOfBirth } = input;

  // Họ tên ở bảng users, hai ô kia ở bảng patients: sửa hai bảng nên cần transaction
  await db.transaction(async (tx) => {
    const { User, Patient } = tx.orm.public;

    const patient = await Patient.where({ id }).first();
    if (!patient) throw new AppError(404, "Không tìm thấy hồ sơ");

    if (fullName !== undefined) {
      await User.where({ id: patient.userId }).updateFirst({ fullName });
    }
    if (phone !== undefined) await Patient.where({ id }).updateFirst({ phone });
    if (dateOfBirth !== undefined) await Patient.where({ id }).updateFirst({ dateOfBirth });
  });

  return await getPatientById(id);
}
