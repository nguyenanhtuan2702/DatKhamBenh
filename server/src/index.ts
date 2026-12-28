// File chạy đầu tiên: mở cổng cho server.
import "dotenv/config"; // để dòng đầu, các file khác mới đọc được biến trong .env
import { app } from "./app.js";

const port = Number(process.env.PORT) || 3000; // không có PORT thì dùng 3000

// Express 5 đưa lỗi lúc mở cổng vào hàm này, ví dụ cổng đã có chương trình khác dùng
app.listen(port, (error) => {
  if (error) {
    console.error(`Không mở được cổng ${port}:`, error.message);
    process.exit(1); // dừng chương trình, số khác 0 nghĩa là có lỗi
  }
  console.log(`Server đang chạy ở http://localhost:${port}`);
});
