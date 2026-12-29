// Lấy ngày hôm nay theo giờ Việt Nam, dạng "2027-01-05".
// Phải ghi rõ múi giờ, vì server trên mạng thường chạy giờ UTC, chậm hơn mình 7 tiếng.
// "sv-SE" là kiểu viết ngày của Thụy Điển, trùng đúng dạng năm-tháng-ngày mình cần.
export function getTodayInVietnam(): string {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" });
}

// Ngày có thật không. Ví dụ "2027-02-30" đúng dạng nhưng không có trên lịch.
// JavaScript tự đổi ngày 30/2 thành 2/3, nên đổi ra rồi so lại với chuỗi ban đầu là biết.
export function isRealDate(value: string): boolean {
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
