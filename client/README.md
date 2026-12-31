# Client

Các lệnh dưới đây chạy trong thư mục `client`.

## Chạy web

Lần đầu tải code về thì cài thư viện:

```bash
npm install
```

Mở server trước (xem `server/README.md`), rồi chạy:

```bash
npm run dev
```

Vào http://localhost:5173. Sửa code thì trang tự cập nhật, bấm Ctrl + C để tắt.

Server chạy ở địa chỉ khác `http://localhost:3000` thì chép `.env.example` thành `.env` rồi sửa `VITE_API_URL`.

Trước khi commit chạy thêm hai lệnh này, một lệnh tìm lỗi hay gặp trong code, một lệnh kiểm tra kiểu dữ liệu và build thử:

```bash
npm run lint
npm run build
```

## Thư mục `src`

Trang lấy dữ liệu theo thứ tự: `pages` → `services` → `api/axiosClient.ts` → server.

- `main.tsx`, `App.tsx`: chỗ bắt đầu, bọc giao diện và người đang đăng nhập ra ngoài các trang
- `theme.ts`: màu, chữ, cỡ nút của cả web
- `constants.ts`: thông tin phòng khám, trang chính của từng vai trò
- `routes/`: địa chỉ nào ra trang nào, chặn trang theo vai trò
- `layouts/`: khung trang của bệnh nhân, bác sĩ, admin
- `pages/`: các trang
- `components/`: phần dùng lại ở nhiều trang (ô nhập, đang tải, báo lỗi...)
- `context/`: người đang đăng nhập, dùng `useAuth()` để lấy
- `services/`: mỗi API một hàm
- `api/`: gắn token vào request, tự đổi token khi hết hạn
- `schemas/`: luật kiểm tra form (Yup), giống bên server
- `hooks/`, `utils/`, `types/`: hook, hàm và kiểu dữ liệu dùng chung

## Các trang

| Địa chỉ | Trang | Ai vào được |
|---|---|---|
| `/` | Trang chủ | Ai cũng được |
| `/doctors` | Tìm bác sĩ, lọc theo khoa | Ai cũng được |
| `/doctors/:id` | Hồ sơ bác sĩ | Ai cũng được |
| `/login`, `/register` | Đăng nhập, đăng ký | Chưa đăng nhập |
| `/profile` | Hồ sơ cá nhân | Bệnh nhân |
| `/staff/login` | Đăng nhập nhân viên | Chưa đăng nhập |
| `/doctor` | Lịch khám (đang làm) | Bác sĩ |
| `/admin` | Lịch hẹn (đang làm) | Admin |
| `/admin/doctors` | Quản lý bác sĩ | Admin |
| `/admin/specialties` | Quản lý chuyên khoa | Admin |

Chưa đăng nhập mà mở `/profile` thì qua trang đăng nhập, đăng nhập xong tự quay lại.

## Token

Hai token cất trong `localStorage`. Access token hết hạn thì `axiosClient` tự xin cái mới rồi gửi lại request, người dùng không phải làm gì, đang điền form cũng không mất chữ. Nhiều request cùng hết hạn thì chỉ xin một lần. Mở nhiều tab thì các tab xếp hàng, tab đầu xin xong các tab sau dùng chung token mới.

Mất mạng thì vẫn giữ đăng nhập. Chỉ khi server không nhận refresh token nữa mới phải đăng nhập lại.

Tài khoản đăng nhập ở máy khác thì máy cũ không ra ngay. Khi access token hết hạn, lần tới quay lại cửa sổ web, F5 hoặc bấm nút cần gọi server thì mới ra trang đăng nhập.

Muốn thử: đăng nhập, mở DevTools → Application → Local Storage, sửa `accessToken` thành chữ bất kỳ rồi F5. Trang vẫn vào được và token đổi thành cái mới.

## Viết thêm trang

- Lấy dữ liệu thì dùng `useFetch`, nhớ đủ bốn lúc: đang tải, lỗi, không có gì, có dữ liệu. Xem mẫu ở `HomePage.tsx`.
- Danh sách nhiều trang thì thêm `Pager`. Xem mẫu ở `DoctorListPage.tsx`.
- Trang quản lý có danh sách bên trái, chi tiết bên phải thì dùng `ListDetail`. Xem mẫu ở `AdminDoctorsPage.tsx`.
- Trước khi xóa hay ẩn thì hỏi lại bằng `ConfirmDialog`.
- Form thì dùng `FormField` và một schema trong `schemas/`. Xem mẫu ở `ProfilePage.tsx`.
- Trang mới thì thêm vào `routes/router.tsx`, đặt trong `RequireRole` đúng vai trò.
