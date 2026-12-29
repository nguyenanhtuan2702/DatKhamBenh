import bcrypt from "bcrypt";

// Số vòng băm: càng cao càng khó dò mật khẩu, nhưng chạy càng lâu. 12 là mức slide dùng
const SALT_ROUNDS = 12;

// Băm mật khẩu trước khi lưu. Băm rồi thì không đổi ngược lại được,
// nên database có bị lộ cũng không ai đọc được mật khẩu thật.
export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

// So mật khẩu người dùng nhập với bản băm trong database, đúng thì trả về true.
// Không giải mã bản băm được, bcrypt băm lại mật khẩu vừa nhập rồi so hai bản băm.
export function checkPassword(password: string, passwordHash: string): Promise<boolean> {
  return bcrypt.compare(password, passwordHash);
}
