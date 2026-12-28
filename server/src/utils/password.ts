import bcrypt from "bcrypt";

// Số vòng băm: càng cao càng khó dò mật khẩu, nhưng chạy càng lâu. 12 là mức slide dùng
const SALT_ROUNDS = 12;

// Băm mật khẩu trước khi lưu. Băm rồi thì không đổi ngược lại được,
// nên database có bị lộ cũng không ai đọc được mật khẩu thật.
export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}
