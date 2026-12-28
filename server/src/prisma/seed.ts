// Tạo dữ liệu mẫu: chuyên khoa, tài khoản admin, bác sĩ và giờ làm.
// Chạy bằng lệnh: npm run seed
// Chạy lại nhiều lần được: cái nào có rồi thì bỏ qua, không ghi đè.
import { hashPassword } from "../utils/password.js";
import { db } from "./db.js";

// ===== DỮ LIỆU MẪU (tên người đều là bịa) =====

const specialties = [
  { name: "Nội tổng quát", description: "Khám sức khỏe chung, sốt, ho, đau bụng, mệt mỏi, huyết áp" },
  { name: "Nhi", description: "Khám và điều trị bệnh cho trẻ em" },
  { name: "Da liễu", description: "Mụn, dị ứng, nổi mẩn, nấm da, rụng tóc" },
  { name: "Thần kinh", description: "Đau đầu, chóng mặt, tê tay chân, mất ngủ" },
  { name: "Tâm lý", description: "Căng thẳng, lo âu, buồn bã kéo dài, khó ngủ do áp lực" },
];

const admin = { email: "admin@clinic.test", fullName: "Lễ tân phòng khám" };

// Các thứ trong tuần: 0 = Chủ nhật, 1 = thứ 2, ..., 6 = thứ 7
const MON_TO_FRI = [1, 2, 3, 4, 5];

// Một ngày chia 2 khung để nghỉ trưa
const MORNING = { startTime: "08:00:00", endTime: "12:00:00" };
const AFTERNOON = { startTime: "13:00:00", endTime: "17:00:00" };

// days: làm những thứ nào, frames: mỗi ngày làm khung nào, slotMinutes: mỗi ca bao nhiêu phút
const doctors = [
  {
    email: "bs.minh@clinic.test",
    fullName: "Trần Quang Minh",
    specialty: "Nội tổng quát",
    experience: "15 năm khám nội tổng quát",
    bio: "Chuyên theo dõi huyết áp, tiểu đường và khám sức khỏe định kỳ.",
    days: MON_TO_FRI,
    frames: [MORNING, AFTERNOON],
    slotMinutes: 30,
  },
  {
    email: "bs.lan@clinic.test",
    fullName: "Phạm Ngọc Lan",
    specialty: "Nội tổng quát",
    experience: "8 năm khám nội tổng quát",
    bio: "Khám các bệnh hô hấp, tiêu hóa thường gặp.",
    days: [2, 4, 6],
    frames: [MORNING],
    slotMinutes: 20,
  },
  {
    email: "bs.hanh@clinic.test",
    fullName: "Lê Thị Hạnh",
    specialty: "Nhi",
    experience: "12 năm khám nhi",
    bio: "Khám bệnh hô hấp, tiêu hóa và tư vấn dinh dưỡng cho bé.",
    days: [1, 2, 3, 4, 5, 6],
    frames: [MORNING],
    slotMinutes: 30,
  },
  {
    email: "bs.khoa@clinic.test",
    fullName: "Võ Đăng Khoa",
    specialty: "Da liễu",
    experience: "10 năm khám da liễu",
    bio: "Điều trị mụn, viêm da và dị ứng.",
    days: MON_TO_FRI,
    frames: [AFTERNOON],
    slotMinutes: 20,
  },
  {
    email: "bs.son@clinic.test",
    fullName: "Đỗ Thanh Sơn",
    specialty: "Thần kinh",
    experience: "18 năm khám thần kinh",
    bio: "Khám đau đầu, rối loạn giấc ngủ, đau dây thần kinh.",
    days: [1, 3, 5],
    frames: [MORNING, AFTERNOON],
    slotMinutes: 30,
  },
  {
    email: "bs.vy@clinic.test",
    fullName: "Hoàng Khánh Vy",
    specialty: "Tâm lý",
    experience: "7 năm tư vấn tâm lý",
    bio: "Tư vấn căng thẳng, lo âu và áp lực công việc, học tập.",
    days: [2, 4],
    frames: [MORNING, AFTERNOON],
    slotMinutes: 60, // tư vấn tâm lý cần nhiều thời gian hơn
  },
];

// ===== CÁC HÀM =====

// Lấy mật khẩu ban đầu cho các tài khoản mẫu.
// Chạy trên máy mình thì có sẵn mật khẩu để thử cho tiện. Database trên mạng thì bắt buộc
// tự đặt SEED_PASSWORD, vì code nằm trên GitHub, ai đọc cũng biết mật khẩu mặc định.
function getSeedPassword(): string {
  const password = process.env.SEED_PASSWORD;
  if (password) return password;

  // hostname là tên máy chứa database, lấy ra từ địa chỉ kết nối
  const { hostname } = new URL(process.env.DATABASE_URL ?? "");
  if (hostname !== "localhost" && hostname !== "127.0.0.1") {
    throw new Error("Database không nằm trên máy này, phải đặt SEED_PASSWORD trước khi seed");
  }
  return "MatKhau123";
}

async function seed() {
  const password = getSeedPassword();

  // Transaction: làm hết hoặc không làm gì. Đang chạy mà lỗi giữa chừng
  // thì database trở lại như cũ, không bị dữ liệu dở dang.
  await db.transaction(async (tx) => {
    const { User, Specialty, Doctor, WorkingSchedule } = tx.orm.public;

    // 1. Chuyên khoa
    for (const data of specialties) {
      const existing = await Specialty.where({ name: data.name }).first();
      if (existing) continue; // có rồi thì qua cái tiếp theo
      await Specialty.create(data);
      console.log("+ Chuyên khoa:", data.name);
    }

    // 2. Admin
    const existingAdmin = await User.where({ email: admin.email }).first();
    if (!existingAdmin) {
      await User.create({ ...admin, role: "ADMIN", passwordHash: await hashPassword(password) });
      console.log("+ Admin:", admin.email);
    }

    // 3. Bác sĩ: mỗi người gồm tài khoản, hồ sơ và giờ làm
    for (const data of doctors) {
      const existingUser = await User.where({ email: data.email }).first();
      if (existingUser) continue;

      const specialty = await Specialty.where({ name: data.specialty }).first();
      if (!specialty) throw new Error(`Không có chuyên khoa ${data.specialty}`);

      const user = await User.create({
        email: data.email,
        fullName: data.fullName,
        role: "DOCTOR",
        passwordHash: await hashPassword(password),
      });

      const doctor = await Doctor.create({
        userId: user.id,
        specialtyId: specialty.id,
        experience: data.experience,
        bio: data.bio,
      });

      // Mỗi thứ, mỗi khung là một dòng. Ví dụ 5 ngày x 2 khung = 10 dòng
      for (const dayOfWeek of data.days) {
        for (const frame of data.frames) {
          await WorkingSchedule.create({
            doctorId: doctor.id,
            dayOfWeek,
            startTime: frame.startTime,
            endTime: frame.endTime,
            slotMinutes: data.slotMinutes,
          });
        }
      }
      console.log("+ Bác sĩ:", data.fullName, `(${data.email})`);
    }
  });
}

// ===== CHẠY =====

try {
  await seed();
  console.log("Seed xong.");
} catch (error) {
  console.error("Seed bị lỗi, database không thay đổi gì:", error);
  process.exitCode = 1; // báo cho terminal biết là chạy hỏng
} finally {
  // finally: lỗi hay không cũng chạy. Đóng kết nối thì chương trình mới tự thoát
  await db.close();
}
