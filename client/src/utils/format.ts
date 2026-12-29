// Hôm nay theo giờ Việt Nam, dạng "2027-01-05" (giống hàm bên server)
export function getToday(): string {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" });
}

// "0905550123" thành "0905 550 123" cho dễ đọc
export function formatPhone(phone: string): string {
  return phone.replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3");
}
