# Đặt lịch khám bệnh

Đồ án tốt nghiệp khóa Lập trình Full-stack JavaScript.

Web đặt lịch khám cho phòng khám tư nhỏ. Bệnh nhân tìm bác sĩ theo chuyên khoa, xem giờ trống rồi đặt lịch. Bác sĩ quản lý lịch làm việc của mình, lễ tân/admin quản lý chung.

## Công nghệ

Chỉ dùng những thứ đã học trong khóa và đề bài yêu cầu. Database là SQL, không dùng NoSQL. Riêng hai thư viện đăng nhập Google (slide mới nhắc tới OAuth2) và tsx là phải tự học thêm.

### Client

- HTML, CSS, TypeScript
- ReactJS, tạo project bằng Vite
- React Router để chuyển trang
- Material UI (MUI) làm giao diện
- React Hook Form + Yup cho form và kiểm tra dữ liệu
- Axios để gọi API
- @react-oauth/google cho nút đăng nhập Google
- React Context + useReducer để giữ state chung (người đang đăng nhập...)

### Server

- Node.js, Express, TypeScript
- RESTful API
- PostgreSQL + Prisma
- Yup để kiểm tra dữ liệu gửi lên
- bcrypt để băm mật khẩu
- JWT (jsonwebtoken, access + refresh token) để đăng nhập và phân quyền
- google-auth-library để kiểm tra đăng nhập Google (OAuth2)
- cors, dotenv
- tsx khi chạy dev: chạy thẳng file TypeScript, sửa code thì tự chạy lại

### Công cụ và triển khai

- Git, GitHub
- Postman để test API
- Docker
- Client deploy lên Vercel, server lên Render, database lên Neon (PostgreSQL). Cách làm ở `docs/Deploy.md`
- Gợi ý chuyên khoa: server gọi API của Gemini hoặc Claude bằng Axios

## Chức năng

### Bệnh nhân

- Đăng ký, đăng nhập (có thể bằng Google), sửa hồ sơ
- Tìm bác sĩ theo chuyên khoa, xem thông tin và đánh giá
- Xem lịch trống theo ngày, đặt lịch
- Xem lịch hẹn của mình, hủy lịch (trước giờ khám ít nhất 2 tiếng)
- Đánh giá bác sĩ sau khi khám
- Mô tả triệu chứng để được gợi ý chuyên khoa (chỉ tham khảo, không phải chẩn đoán)

### Bác sĩ

- Đăng nhập, xem lịch theo tuần/tháng
- Cài khung giờ làm việc, khóa giờ khi nghỉ đột xuất
- Xem bệnh nhân trong ngày, đánh dấu đã khám

### Admin / lễ tân

- Quản lý bác sĩ và chuyên khoa
- Xem, lọc lịch hẹn; xác nhận hoặc hủy giúp bệnh nhân
- Thống kê số lịch hẹn theo ngày, bác sĩ được đặt nhiều nhất

### Làm thêm nếu còn thời gian

- Đặt lịch nhanh không cần tài khoản (họ tên, số điện thoại), xem và hủy bằng số điện thoại kèm mã đặt lịch

## Thư mục

- `client/`: giao diện
- `server/`: API
