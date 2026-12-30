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
- `middleware/`: các bước chạy chung: kiểm tra dữ liệu, đăng nhập, quyền, bắt lỗi
- `schemas/`: luật kiểm tra dữ liệu gửi lên (Yup)
- `types/`: kiểu dữ liệu dùng chung
- `utils/`: hàm, class dùng chung
- `prisma/`: contract và kết nối database

## API tài khoản

Đường dẫn bắt đầu bằng `/api/v1`. Body gửi dạng JSON.

| API | Body | Ai gọi được |
|---|---|---|
| `POST /auth/register` | `email`, `password`, `fullName`, `phone`, `dateOfBirth` | Ai cũng được |
| `POST /auth/login` | `email`, `password` | Bệnh nhân |
| `POST /auth/staff/login` | `email`, `password` | Bác sĩ, admin |
| `POST /auth/refresh` | `refreshToken` | Ai có refresh token |
| `POST /auth/logout` | `refreshToken` | Ai có refresh token |
| `GET /auth/me` | | Đã đăng nhập |
| `GET /patients/:id` | | Bệnh nhân, chỉ hồ sơ của mình |
| `PATCH /patients/:id` | `fullName`, `phone`, `dateOfBirth`, gửi ô nào sửa ô đó | Bệnh nhân, chỉ hồ sơ của mình |

Ngày sinh viết dạng `1996-05-12`. `:id` ở `/patients` là `patientId`, có trong kết quả đăng nhập.

Ba API cuối phải kèm access token. Trong Postman: đăng nhập, chép `accessToken`, qua API cần gọi mở thẻ Authorization, chọn Bearer Token rồi dán vào.

Access token sống 15 phút, refresh token sống 7 ngày và chỉ dùng được một lần. Mỗi tài khoản chỉ giữ một refresh token, nên đăng nhập ở máy khác thì máy cũ phải đăng nhập lại sau tối đa 15 phút.

## API bác sĩ và chuyên khoa

Ai cũng gọi được, chỉ trả về bác sĩ và khoa đang hoạt động:

| API | Dùng để |
|---|---|
| `GET /specialties` | Danh sách chuyên khoa |
| `GET /doctors?specialtyId=2&page=1&limit=10` | Danh sách bác sĩ, ba ô sau dấu `?` không bắt buộc |
| `GET /doctors/:id` | Hồ sơ một bác sĩ |

Chỉ admin gọi được, thấy cả bác sĩ và khoa đang ẩn:

| API | Body |
|---|---|
| `GET /admin/doctors?page=1&limit=10` | |
| `GET /admin/doctors/:id` | |
| `POST /admin/doctors` | `fullName`, `specialtyId`, `experience`, `bio`, `email`, `password` |
| `PATCH /admin/doctors/:id` | `fullName`, `specialtyId`, `experience`, `bio`, gửi ô nào sửa ô đó |
| `PATCH /admin/doctors/:id/status` | `isActive`: `false` là ẩn, `true` là hiện lại |
| `DELETE /admin/doctors/:id` | |
| `GET /admin/specialties` | |
| `POST /admin/specialties` | `name`, `description` |
| `PATCH /admin/specialties/:id` | `name`, `description`, gửi ô nào sửa ô đó |
| `PATCH /admin/specialties/:id/status` | `isActive` |
| `DELETE /admin/specialties/:id` | |

`bio` và `description` để trống được. `:id` ở `/doctors` là mã bác sĩ, không phải mã tài khoản.

- Bác sĩ còn lịch sắp tới thì không ẩn được. Đã từng có lịch thì không xóa được, chỉ ẩn được.
- Chuyên khoa đang có bác sĩ thì không xóa được, chỉ ẩn được. Ẩn khoa thì bác sĩ trong khoa vẫn còn.
- Danh sách có phân trang thì kết quả kèm `meta`: tổng số dòng, đang ở trang mấy, có mấy trang. Mỗi trang tối đa 50 dòng.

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
2. Chép `.env.example` thành `.env` trong thư mục `server` (file `.env` không đưa lên git), rồi sửa lại mật khẩu database:

   ```
   DATABASE_URL="postgresql://postgres:MAT_KHAU@localhost:5432/clinic_booking"
   ```

   Mật khẩu có `@` thì viết `%40`, có `#` thì viết `%23`.

   Điền thêm `JWT_ACCESS_SECRET` và `JWT_REFRESH_SECRET`, mỗi dòng một chuỗi ngẫu nhiên khác nhau. Chạy lệnh này hai lần để lấy hai chuỗi:

   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
3. Cài package, tạo bảng rồi thêm dữ liệu mẫu:

   ```bash
   npm install
   npx prisma db migrate
   npm run seed
   ```
