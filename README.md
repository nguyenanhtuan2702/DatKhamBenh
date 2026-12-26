# Đặt lịch khám bệnh

Đồ án tốt nghiệp khóa Lập trình Full-stack JavaScript.

Web đặt lịch khám cho phòng khám tư nhỏ. Bệnh nhân tìm bác sĩ theo chuyên khoa, xem giờ trống rồi đặt lịch. Bác sĩ quản lý lịch làm việc của mình, lễ tân/admin quản lý chung.

## Công nghệ

- Client: ReactJS
- Server: Node.js, Express, Prisma
- Database: PostgreSQL
- Docker, deploy lên Render / Vercel

## Chức năng

### Bệnh nhân

- Đăng ký, đăng nhập, sửa hồ sơ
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

## Thư mục

- `client/`: giao diện
- `server/`: API
