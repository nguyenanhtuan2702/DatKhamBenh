// Đăng ký, đăng nhập, làm mới token, đăng xuất.
import { db } from "../prisma/db.js";
import type { LoginInput, RegisterInput } from "../schemas/authSchema.js";
import type { Role } from "../types/auth.js";
import { AppError } from "../utils/AppError.js";
import { getProp } from "../utils/getProp.js";
import { checkPassword, hashPassword } from "../utils/password.js";
import { createTokens, hashToken, verifyRefreshToken } from "../utils/token.js";

// Lỗi email trùng, dùng khi đăng ký và khi admin thêm bác sĩ
export function emailUsedError() {
  return new AppError(409, "Email này đã được dùng", [
    { field: "email", message: "Email này đã được dùng" },
  ]);
}

// Đăng ký tài khoản bệnh nhân (UC01).
// Vai trò ghi cứng là PATIENT, không lấy từ dữ liệu gửi lên.
export async function register(input: RegisterInput) {
  const existing = await db.orm.public.User.where({ email: input.email }).first();
  if (existing) throw emailUsedError();

  const passwordHash = await hashPassword(input.password);

  try {
    // Tạo tài khoản và hồ sơ trong một transaction: lỗi giữa chừng thì không còn lại gì,
    // tránh trường hợp có tài khoản mà không có hồ sơ
    return await db.transaction(async (tx) => {
      const user = await tx.orm.public.User.create({
        email: input.email,
        fullName: input.fullName,
        passwordHash,
        role: "PATIENT",
      });
      await tx.orm.public.Patient.create({
        userId: user.id,
        phone: input.phone,
        dateOfBirth: input.dateOfBirth,
      });
      // Chỉ trả về mấy cột này, không trả cả user vì trong đó có passwordHash
      return { id: user.id, email: user.email, fullName: user.fullName };
    });
  } catch (error) {
    // Hai người đăng ký cùng email cùng lúc: cả hai đều qua được bước kiểm tra ở trên,
    // nhưng cột email có @unique nên database chặn người thứ hai
    if (getProp(error, "sqlState") === "23505") throw emailUsedError();
    throw error;
  }
}

// Đăng nhập (UC02). allowedRoles: trang này cho những vai trò nào vào.
export async function login(input: LoginInput, allowedRoles: Role[]) {
  const user = await db.orm.public.User.where({ email: input.email }).first();

  // Không có email, sai trang, tài khoản Google không có mật khẩu, hay sai mật khẩu
  // đều báo chung một câu, để không ai dò được email nào là của nhân viên
  const isCorrect =
    user !== null &&
    allowedRoles.includes(user.role) &&
    user.passwordHash !== null &&
    (await checkPassword(input.password, user.passwordHash));
  if (!isCorrect) throw new AppError(401, "Email hoặc mật khẩu không đúng");

  // Đúng mật khẩu rồi mới báo bị ngừng, người lạ gõ đại một email thì không biết được
  if (!user.isActive) throw new AppError(403, "Tài khoản này đã ngừng hoạt động");

  const tokens = createTokens({ id: user.id, role: user.role });

  // Mỗi tài khoản chỉ lưu một refresh token. Đăng nhập ở máy khác thì token ở máy cũ
  // không làm mới được nữa, máy cũ sẽ phải đăng nhập lại
  await db.orm.public.User
    .where({ id: user.id })
    .updateFirst({ refreshTokenHash: hashToken(tokens.refreshToken) });

  return { ...tokens, user: await getCurrentUser(user.id) };
}

// Đổi refresh token cũ lấy cặp token mới (UC-S02, nhánh A2a).
// Token cũ dùng xong là bỏ, nên có ai lấy trộm được token cũ cũng không dùng được nữa.
export async function refreshTokens(refreshToken: string) {
  const invalidError = new AppError(401, "Phiên đăng nhập đã hết hạn, bạn đăng nhập lại nhé");

  let userId: number;
  try {
    userId = verifyRefreshToken(refreshToken);
  } catch {
    throw invalidError; // token bị sửa, hết hạn, hoặc không phải refresh token
  }

  return await db.transaction(async (tx) => {
    const { User } = tx.orm.public;

    // forUpdate: khóa dòng này lại. Hai request gửi cùng một token cùng lúc thì
    // request sau phải chờ, tới lượt nó thì thấy token đã đổi nên bị từ chối
    const user = await User.where({ id: userId }).forUpdate().first();

    // Khác bản băm trong database nghĩa là đã đăng xuất, hoặc token này đã đổi rồi
    if (!user || !user.isActive || user.refreshTokenHash !== hashToken(refreshToken)) {
      throw invalidError;
    }

    const tokens = createTokens({ id: user.id, role: user.role });
    await User.where({ id: user.id }).updateFirst({
      refreshTokenHash: hashToken(tokens.refreshToken),
    });
    return tokens;
  });
}

// Đăng xuất (UC03): xóa refresh token trong database.
// Tìm theo chính token gửi lên, nên access token hết hạn rồi vẫn đăng xuất được.
// Không tìm thấy thì coi như đã đăng xuất từ trước, không báo lỗi.
// Access token đang cầm vẫn dùng được tới khi hết 15 phút, đây là điểm yếu chung của JWT.
export async function logout(refreshToken: string): Promise<void> {
  await db.orm.public.User
    .where({ refreshTokenHash: hashToken(refreshToken) })
    .updateAndCount({ refreshTokenHash: null });
}

// Thông tin người đang đăng nhập, client dùng để biết hiện menu nào.
// patientId, doctorId: mã ở bảng patients, doctors. Không phải vai trò đó thì là null.
export async function getCurrentUser(userId: number) {
  const user = await db.orm.public.User
    .where({ id: userId })
    .select("id", "email", "fullName", "role", "isActive")
    .include("patient", (patient) => patient.select("id"))
    .include("doctor", (doctor) => doctor.select("id"))
    .first();

  // Token còn hạn nhưng tài khoản đã bị xóa hoặc bị ngừng
  if (!user || !user.isActive) throw new AppError(401, "Tài khoản không còn hoạt động");

  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    patientId: user.patient?.id ?? null,
    doctorId: user.doctor?.id ?? null,
  };
}
