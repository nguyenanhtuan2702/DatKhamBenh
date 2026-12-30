// Bác sĩ (UC05, UC06, UC21).
// Họ tên, email, đang hoạt động hay không nằm ở bảng users; chuyên khoa, kinh nghiệm nằm ở bảng doctors.
import { db } from "../prisma/db.js";
import type {
  CreateDoctorInput,
  ListDoctorsInput,
  UpdateDoctorInput,
} from "../schemas/doctorSchema.js";
import { AppError } from "../utils/AppError.js";
import { getProp } from "../utils/getProp.js";
import { createMeta, getOffset, type PageInput } from "../utils/pagination.js";
import { hashPassword } from "../utils/password.js";
import { emailUsedError } from "./authService.js";

// tx: biến dùng trong transaction. Lấy kiểu của nó từ chính hàm db.transaction
type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

// ===== KHÁCH VÀ BỆNH NHÂN XEM =====

// Danh sách bác sĩ đang hoạt động (UC05), có specialtyId thì chỉ lấy khoa đó.
// Tìm từ bảng users vì cần xếp theo họ tên.
export async function getActiveDoctors(input: ListDoctorsInput) {
  const { specialtyId } = input;

  let query = db.orm.public.User.where({ role: "DOCTOR", isActive: true });
  if (specialtyId) {
    query = query.where((user) => user.doctor.some((doctor) => doctor.specialtyId.eq(specialtyId)));
  }

  // Đếm tổng số dòng và lấy một trang, hai câu không phụ thuộc nhau nên chạy cùng lúc
  const [{ total }, users] = await Promise.all([
    query.aggregate((a) => ({ total: a.count() })),
    query
      .select("fullName")
      .include("doctor", (doctor) =>
        doctor
          .select("id", "experience")
          .include("specialty", (specialty) => specialty.select("id", "name")),
      )
      // Trùng tên thì xếp thêm theo id. Không có id thì mỗi lần hỏi thứ tự có thể khác nhau,
      // qua trang sau dễ bị lặp hoặc sót người
      .orderBy([(user) => user.fullName.asc(), (user) => user.id.asc()])
      .limit(input.limit)
      .offset(getOffset(input))
      .all(),
  ]);

  // Gom về một lớp: doctor.fullName thay vì doctor.user.fullName
  const doctors = users.flatMap(({ fullName, doctor }) => (doctor ? [{ ...doctor, fullName }] : []));
  return { doctors, meta: createMeta(total, input) };
}

// Hồ sơ một bác sĩ (UC06). Đã ẩn hay không có thì báo như nhau. Điểm đánh giá thêm ở Bước 10.
export async function getActiveDoctorById(id: number) {
  const doctor = await db.orm.public.Doctor
    .where({ id })
    .select("id", "experience", "bio")
    .include("user", (user) => user.select("fullName", "isActive"))
    .include("specialty", (specialty) => specialty.select("id", "name"))
    .first();
  if (!doctor?.user?.isActive) throw new AppError(404, "Bác sĩ này không còn nhận lịch");

  const { user, ...rest } = doctor;
  return { ...rest, fullName: user.fullName };
}

// ===== ADMIN QUẢN LÝ (UC21) =====

// Mọi bác sĩ, kể cả đang ẩn
export async function getAllDoctors(input: PageInput) {
  const query = db.orm.public.User.where({ role: "DOCTOR" });

  const [{ total }, users] = await Promise.all([
    query.aggregate((a) => ({ total: a.count() })),
    query
      .select("fullName", "isActive")
      .include("doctor", (doctor) =>
        doctor.select("id").include("specialty", (specialty) => specialty.select("id", "name")),
      )
      .orderBy([(user) => user.fullName.asc(), (user) => user.id.asc()])
      .limit(input.limit)
      .offset(getOffset(input))
      .all(),
  ]);

  const doctors = users.flatMap(({ doctor, ...user }) => (doctor ? [{ ...doctor, ...user }] : []));
  return { doctors, meta: createMeta(total, input) };
}

// Chi tiết một bác sĩ, có thêm email và số lịch để biết xóa được hay chỉ ẩn được
export async function getDoctorForAdmin(id: number) {
  const doctor = await db.orm.public.Doctor
    .where({ id })
    .select("id", "experience", "bio")
    .include("user", (user) => user.select("fullName", "email", "isActive"))
    .include("specialty", (specialty) => specialty.select("id", "name"))
    // combine: đếm hai kiểu trong một lần hỏi database
    .include("appointments", (appointments) =>
      appointments.combine({
        total: appointments.count(),
        upcoming: appointments
          .where({ status: "CONFIRMED" })
          .where((item) => item.startAt.gt(new Date()))
          .count(),
      }),
    )
    .first();
  if (!doctor?.user) throw new AppError(404, "Không tìm thấy bác sĩ");

  const { user, appointments, ...rest } = doctor;
  return {
    ...rest,
    ...user,
    appointmentCount: appointments.total,
    upcomingCount: appointments.upcoming,
  };
}

// Kiểm tra chuyên khoa vừa chọn: phải có thật và không bị ẩn
async function checkSpecialty(tx: Tx, specialtyId: number) {
  const specialty = await tx.orm.public.Specialty.where({ id: specialtyId }).first();
  if (!specialty?.isActive) {
    const message = "Chuyên khoa này không có hoặc đang ẩn";
    throw new AppError(400, message, [{ field: "specialtyId", message }]);
  }
}

// Thêm bác sĩ, tạo luôn tài khoản đăng nhập. Trả về mã bác sĩ mới.
export async function createDoctor(input: CreateDoctorInput) {
  const existing = await db.orm.public.User.where({ email: input.email }).first();
  if (existing) throw emailUsedError();

  // Băm mật khẩu mất khoảng 1/4 giây, làm xong rồi mới mở transaction cho nhanh
  const passwordHash = await hashPassword(input.password);

  try {
    return await db.transaction(async (tx) => {
      await checkSpecialty(tx, input.specialtyId);
      const user = await tx.orm.public.User.create({
        email: input.email,
        fullName: input.fullName,
        passwordHash,
        role: "DOCTOR",
      });
      const doctor = await tx.orm.public.Doctor.create({
        userId: user.id,
        specialtyId: input.specialtyId,
        experience: input.experience,
        bio: input.bio || null, // chuỗi rỗng thì lưu là null
      });
      return { id: doctor.id };
    });
  } catch (error) {
    // Hai người cùng thêm một email cùng lúc thì database chặn người thứ hai
    if (getProp(error, "sqlState") === "23505") throw emailUsedError();
    throw error;
  }
}

// Sửa thông tin. Ô nào không gửi lên thì giữ nguyên.
export async function updateDoctor(id: number, input: UpdateDoctorInput) {
  const { fullName, specialtyId, experience, bio } = input;

  await db.transaction(async (tx) => {
    const { User, Doctor } = tx.orm.public;
    const doctor = await Doctor.where({ id }).first();
    if (!doctor) throw new AppError(404, "Không tìm thấy bác sĩ");

    if (fullName !== undefined) {
      await User.where({ id: doctor.userId }).updateFirst({ fullName });
    }
    // Khoa giữ nguyên thì không kiểm tra: khoa của bác sĩ đang ẩn vẫn sửa được các ô khác
    if (specialtyId !== undefined && specialtyId !== doctor.specialtyId) {
      await checkSpecialty(tx, specialtyId);
      await Doctor.where({ id }).updateFirst({ specialtyId });
    }
    if (experience !== undefined) await Doctor.where({ id }).updateFirst({ experience });
    if (bio !== undefined) await Doctor.where({ id }).updateFirst({ bio: bio || null });
  });

  return await getDoctorForAdmin(id);
}

// Khóa dòng bác sĩ rồi mới kiểm tra lịch. Lúc đặt lịch (Bước 7) cũng khóa dòng này,
// nên không có chuyện vừa kiểm tra xong là không còn lịch thì có người đặt chen vào.
async function lockDoctor(tx: Tx, id: number) {
  const doctor = await tx.orm.public.Doctor.where({ id }).forUpdate().first();
  if (!doctor) throw new AppError(404, "Không tìm thấy bác sĩ");
  return doctor;
}

// Ẩn hoặc hiện lại. Ẩn thì bệnh nhân không tìm thấy và bác sĩ không đăng nhập được nữa.
export async function setDoctorStatus(id: number, isActive: boolean) {
  await db.transaction(async (tx) => {
    const { userId } = await lockDoctor(tx, id);

    if (isActive) {
      await tx.orm.public.User.where({ id: userId }).updateFirst({ isActive: true });
      return;
    }

    const { upcoming } = await tx.orm.public.Appointment
      .where({ doctorId: id, status: "CONFIRMED" })
      .where((item) => item.startAt.gt(new Date()))
      .aggregate((a) => ({ upcoming: a.count() }));
    if (upcoming > 0) {
      throw new AppError(
        409,
        `Còn ${upcoming} lịch sắp tới. Phải hủy hết các lịch này thì mới ẩn được.`,
      );
    }
    // Xóa luôn refresh token để bác sĩ đang đăng nhập cũng bị ra
    await tx.orm.public.User
      .where({ id: userId })
      .updateFirst({ isActive: false, refreshTokenHash: null });
  });

  return await getDoctorForAdmin(id);
}

// Xóa hẳn, chỉ được khi bác sĩ chưa có lịch nào.
export async function deleteDoctor(id: number): Promise<void> {
  await db.transaction(async (tx) => {
    const { userId } = await lockDoctor(tx, id);

    const { total } = await tx.orm.public.Appointment
      .where({ doctorId: id })
      .aggregate((a) => ({ total: a.count() }));
    if (total > 0) throw new AppError(409, "Bác sĩ này đã có lịch hẹn nên chỉ ẩn được, không xóa được");

    // Xóa ở users, dòng ở doctors bị xóa theo. Xóa ở doctors thì tài khoản còn lại sẽ giữ email
    await tx.orm.public.User.where({ id: userId }).deleteFirst();
  });
}
