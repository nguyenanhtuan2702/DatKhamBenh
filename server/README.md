# Server

Các lệnh dưới đây chạy trong thư mục `server`.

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
2. Tạo file `.env` trong thư mục `server` (file này không đưa lên git):

   ```
   DATABASE_URL="postgresql://postgres:MAT_KHAU@localhost:5432/clinic_booking"
   ```

   Mật khẩu có `@` thì viết `%40`, có `#` thì viết `%23`.
3. Cài package rồi tạo bảng:

   ```bash
   npm install
   npx prisma db migrate
   ```
