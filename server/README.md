# Server

Các lệnh dưới đây chạy trong thư mục `server`.

## Chạy server

```bash
npm run dev
```

Mở http://localhost:3000/api/v1/specialties, thấy `"success": true` là được. Sửa code thì server tự chạy lại, bấm Ctrl + C để tắt.

`npm run dev` không báo lỗi sai kiểu dữ liệu, nên trước khi commit chạy thêm:

```bash
npm run typecheck
```

## Thư mục `src`

Một request đi theo thứ tự: `routes` → `controllers` → `services` → database.

- `index.ts`: mở cổng cho server
- `app.ts`: cấu hình Express
- `routes/`: đường dẫn nào gọi hàm nào
- `controllers/`: nhận request, gọi service, trả kết quả
- `services/`: xử lý chính, chỉ chỗ này được gọi database
- `middleware/`: các bước chạy chung, ví dụ bắt lỗi
- `schemas/`: luật kiểm tra dữ liệu gửi lên (Yup)
- `types/`: kiểu dữ liệu dùng chung
- `utils/`: hàm, class dùng chung
- `prisma/`: contract và kết nối database

## Dữ liệu mẫu

```bash
npm run seed
```

Tạo 5 chuyên khoa, 1 admin, 6 bác sĩ và giờ làm. Chạy lại nhiều lần được, cái nào có rồi thì bỏ qua.

Email các tài khoản mẫu và mật khẩu mặc định nằm trong `src/prisma/seed.ts`. Muốn đổi mật khẩu thì đặt `SEED_PASSWORD` trong `.env` trước khi chạy lần đầu. Database trên mạng thì bắt buộc phải đặt.

## Sửa database

File cần sửa là `src/prisma/contract.prisma`. Sửa xong chạy theo thứ tự:

```bash
npx prisma contract emit
npx prisma migration plan --name ten_thay_doi
npx prisma db migrate
```

1. `contract emit`: đọc contract rồi sinh lại `contract.json` và `contract.d.ts`. Sai cú pháp thì báo lỗi ở bước này.
2. `migration plan`: tạo file migration trong `migrations/`, có in ra câu SQL sẽ chạy. Đổi `ten_thay_doi` thành tên ngắn, ví dụ `them_cot_gioi_tinh`.
3. `db migrate`: chạy migration vào database.

Xem SQL ở bước 2 trước khi chạy bước 3, thấy có `DROP` là sắp mất dữ liệu.

Kiểm tra database đã cập nhật chưa:

```bash
npx prisma migration status
```

## Cài trên máy khác

1. Tạo database `clinic_booking` trong pgAdmin.
2. Chép `.env.example` thành `.env` trong thư mục `server` (file `.env` không đưa lên git), rồi sửa lại mật khẩu:

   ```
   DATABASE_URL="postgresql://postgres:MAT_KHAU@localhost:5432/clinic_booking"
   ```

   Mật khẩu có `@` thì viết `%40`, có `#` thì viết `%23`.
3. Cài package, tạo bảng rồi thêm dữ liệu mẫu:

   ```bash
   npm install
   npx prisma db migrate
   npm run seed
   ```
