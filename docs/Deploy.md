# Đưa web lên mạng

Thầy yêu cầu web phải mở được bằng link, không chạy local. File này ghi các bước đưa web lên mạng bằng gói miễn phí.

Đang chuẩn bị, chưa làm. Làm xong thì điền link vào đây:

- Link web (nộp cho thầy): ........
- Link server: ........

## Ba phần nằm ở đâu

```
Người dùng → Vercel (giao diện) → Render (server) → Neon (database)
```

| Phần | Thư mục | Chạy ở | Gói miễn phí |
|---|---|---|---|
| Giao diện (FE) | `client` | Vercel | Dùng cho dự án cá nhân, không kinh doanh |
| Server (BE) | `server` | Render, chạy bằng Docker | 15 phút không ai vào thì ngủ, mở lại chờ khoảng 1 phút |
| Database | | Neon (PostgreSQL) | 1 GB, không hết hạn |

Database không để ở Render vì database miễn phí ở đó hết hạn sau 30 ngày. Các con số trên xem lúc cuối tháng 12/2026, trước khi làm nên xem lại trang giá.

Thầy chỉ cần link giao diện, nhưng giao diện lấy dữ liệu từ server. Thiếu server hay database thì trang vẫn mở được mà không có bác sĩ, không đăng nhập được. Nên phải đưa đủ cả ba.

## Phải làm theo thứ tự này

Database trước, server sau, giao diện cuối cùng. Phần sau cần địa chỉ của phần trước.

### 1. Chuẩn bị code

- [ ] `server/Dockerfile`: cách đóng gói server, Render đọc file này để chạy
- [ ] `server/.dockerignore`: không đưa `node_modules` và `.env` vào gói
- [ ] `client/vercel.json`: địa chỉ nào cũng trả về `index.html`, không có thì F5 ở `/doctors` bị lỗi 404
- [ ] Chạy thử bằng Docker trên máy mình
- [ ] Commit và push, vì Render và Vercel lấy code từ GitHub

### 2. Database trên Neon

1. Vào https://neon.com, đăng ký bằng GitHub.
2. Tạo project tên `clinic-booking`, chọn vùng gần Việt Nam (Singapore).
3. Bấm Connect, tắt Connection pooling, chép địa chỉ `postgresql://...`.
4. Trong thư mục `server` tạo file `.env.online`, điền hai dòng:

   ```
   DATABASE_URL="địa chỉ vừa chép"
   SEED_PASSWORD="mật khẩu tự đặt cho tài khoản mẫu"
   ```

   File này không lên GitHub (`.gitignore` đã chặn `.env.*`). Để riêng một file thì `.env` cũ vẫn trỏ vào database trên máy, không lo nhầm.

5. Tạo bảng rồi thêm dữ liệu mẫu, chạy trong thư mục `server`:

   ```bash
   node --env-file=.env.online node_modules/prisma/dist/prisma.js db migrate
   npx tsx --env-file=.env.online src/prisma/seed.ts
   ```

   `--env-file`: đọc biến từ file này thay cho `.env`.

Mật khẩu mẫu trong `seed.ts` nằm công khai trên GitHub, nên trên mạng phải đặt mật khẩu khác. Quên đặt thì lệnh seed tự báo lỗi.

### 3. Server trên Render

1. Vào https://render.com, đăng ký bằng GitHub.
2. Tạo Web Service, chọn repo `DatKhamBenh`.
3. Điền:

   | Ô | Giá trị |
   |---|---|
   | Root Directory | `server` |
   | Language | Docker |
   | Region | Singapore |
   | Instance Type | Free |

4. Thêm các biến môi trường:

   | Biến | Giá trị |
   |---|---|
   | `DATABASE_URL` | Địa chỉ Neon ở bước 2 |
   | `JWT_ACCESS_SECRET` | Chuỗi ngẫu nhiên mới, không dùng lại chuỗi trên máy |
   | `JWT_REFRESH_SECRET` | Một chuỗi ngẫu nhiên khác |
   | `FE_URL` | Tạm để `http://localhost:5173`, sửa lại ở bước 5 |

   Lệnh tạo chuỗi ngẫu nhiên nằm trong `server/.env.example`. Không cần đặt `PORT`, Render tự đặt.

5. Chạy xong thì mở `https://ten-server.onrender.com/api/v1/specialties`, thấy `"success": true` là được.

### 4. Giao diện trên Vercel

1. Vào https://vercel.com, đăng ký bằng GitHub.
2. Thêm project mới, chọn repo `DatKhamBenh`.
3. Root Directory chọn `client`, Framework Preset là Vite.
4. Thêm biến `VITE_API_URL` = `https://ten-server.onrender.com/api/v1`.
5. Bấm Deploy, xong thì có link dạng `https://ten-web.vercel.app`.

Vite chép giá trị `VITE_API_URL` vào web lúc build. Sau này đổi biến thì phải Redeploy mới có tác dụng.

### 5. Cho giao diện gọi được server

Quay lại Render, sửa `FE_URL` thành link Vercel. Chép đúng từng chữ, **không có dấu `/` ở cuối**, sai một chút là trình duyệt chặn.

### 6. Thử trên bản thật

- [ ] Trang chủ có danh sách chuyên khoa
- [ ] Mở `/doctors`, bấm F5, không bị 404
- [ ] Đăng ký, đăng nhập, sửa hồ sơ bệnh nhân
- [ ] Đăng nhập admin ở `/staff/login`, thêm rồi xóa một bác sĩ
- [ ] Mở bằng điện thoại dùng 4G, không chung wifi với máy tính
- [ ] Đăng nhập admin bằng mật khẩu mẫu có sẵn trong code thì phải bị từ chối

## Sau này sửa code thì sao

Push lên `main` là Vercel và Render tự cập nhật, chờ vài phút. Viết code thì vẫn chạy trên máy như cũ để thử trước.

Sửa cấu trúc database thì phải tự chạy lại lệnh `db migrate` ở bước 2 cho Neon, **trước khi push**.

## Lỗi hay gặp

| Thấy gì | Do đâu |
|---|---|
| Lần đầu mở rất lâu mới có dữ liệu | Server đang ngủ, chờ khoảng 1 phút |
| Trang hiện nhưng báo không kết nối được | Sai `VITE_API_URL`, hoặc sai `FE_URL` |
| F5 ở trang con bị 404 | Thiếu `client/vercel.json`, hoặc chọn sai Root Directory |
| Server không chạy, báo thiếu `DATABASE_URL` | Chưa điền biến trên Render |
| API báo lỗi 500 | Xem mục Logs trên Render. Hay gặp là quên chạy `db migrate` |

## Hôm nộp và hôm bảo vệ

Nộp cho thầy:

- GitHub FE: https://github.com/nguyenanhtuan2702/DatKhamBenh/tree/main/client
- GitHub BE: https://github.com/nguyenanhtuan2702/DatKhamBenh/tree/main/server
- Link deploy FE: ........

FE và BE đang nằm chung một repo, hai thư mục. Cần hỏi thầy như vậy được chưa, hay phải tách thành hai repo.

Mở web trước khoảng 5 phút cho server thức dậy. Mật khẩu tài khoản admin gửi riêng cho thầy, không ghi lên GitHub.
