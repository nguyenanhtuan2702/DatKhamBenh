# Hệ thống đặt lịch khám bệnh
## ĐẶC TẢ CÁC USE CASE

| Thuộc tính | Giá trị |
|---|---|
| Tên hệ thống | Hệ thống đặt lịch khám bệnh |
| Loại tài liệu | Đặc tả Use Case |
| Phiên bản | 1.4 |
| Ngày lập | 26/12/2026 |
| Dựa trên | Overview.md, đề tài 1 |

## Lịch sử sửa đổi

| Ngày | Phiên bản | Mô tả |
|---|---|---|
| 26/12/2026 | 1.0 | Viết bản đầu tiên theo Overview. |
| 27/12/2026 | 1.1 | Thêm đăng nhập Google và đặt lịch nhanh; sửa UC13, UC21 và cách chống trùng giờ. |
| 27/12/2026 | 1.2 | Email không phân biệt hoa thường; ghi rõ cách xóa bác sĩ; lịch đã hủy phải nhả ca. |
| 28/12/2026 | 1.3 | Tách trang đăng nhập của nhân viên khỏi trang của bệnh nhân (UC02, UC03, BR-23). |
| 28/12/2026 | 1.4 | Thêm mở lại giờ đã khóa (UC14), xem giờ làm của bác sĩ (UC21), hiện lại bác sĩ và chuyên khoa đã ẩn (UC21, UC22); bác sĩ xem hồ sơ của mình ở UC06. |

## Mục lục

- [1. Giới thiệu](#1-giới-thiệu)
- [2. Mô tả tổng quan](#2-mô-tả-tổng-quan)
- [3. Yêu cầu cụ thể](#3-yêu-cầu-cụ-thể)
  - [3.1. Đặc tả từng Use Case](#31-đặc-tả-từng-use-case)
  - [3.2. Yêu cầu đặc biệt theo Use Case](#32-yêu-cầu-đặc-biệt-theo-use-case)
  - [3.3. Yêu cầu bổ sung toàn hệ thống](#33-yêu-cầu-bổ-sung-toàn-hệ-thống)
  - [3.4. Ràng buộc nghiệp vụ](#34-ràng-buộc-nghiệp-vụ)
- [4. Thông tin hỗ trợ](#4-thông-tin-hỗ-trợ)
- [5. Glossary](#5-glossary)

---

# 1. Giới thiệu

## 1.1. Mục đích

Tài liệu này ghi ai làm được gì trên web, cần điều kiện gì, các bước đi ra sao và khi có lỗi thì xử lý thế nào. Mình dựa vào đây để làm giao diện, API, database PostgreSQL và để test.

## 1.2. Phạm vi

Web đặt lịch khám cho phòng khám tư nhỏ. Bệnh nhân tìm bác sĩ theo chuyên khoa, xem giờ trống, đặt và hủy lịch, đánh giá sau khi khám. Bác sĩ cài giờ làm, khóa giờ nghỉ, xem bệnh nhân và cập nhật lịch. Admin/lễ tân quản lý bác sĩ, chuyên khoa, lịch hẹn và xem thống kê.

**Trong phạm vi:**
- Đăng ký, đăng nhập, đăng xuất, sửa hồ sơ bệnh nhân. Bệnh nhân có thêm đăng nhập bằng Google.
- Tìm bác sĩ theo chuyên khoa, xem hồ sơ và đánh giá, xem giờ trống theo ngày.
- Đặt lịch, xem lịch của mình, hủy lịch, đánh giá bác sĩ.
- AI gợi ý chuyên khoa từ triệu chứng viết bằng tiếng Việt.
- Bác sĩ cài giờ làm, khóa giờ, xem lịch, đánh dấu khám xong hoặc khác hẹn.
- Admin/lễ tân quản lý bác sĩ, chuyên khoa, lịch hẹn, thống kê.

**Làm thêm nếu còn thời gian:** đặt lịch nhanh không cần tài khoản (UC24, UC25).

**Ngoài phạm vi:**
- Thanh toán online, hoàn tiền (tiền khám lại thu tại quầy).
- Kê đơn thuốc, bệnh án điện tử, kết quả xét nghiệm.
- Khám online qua video.
- Kho thuốc, thiết bị, bảo hiểm y tế.
- Nhiều chi nhánh.
- Gửi SMS, email, Zalo, thông báo đẩy.
- Chấm công, tính lương, xếp hàng lấy số tại quầy.
- Đăng nhập bằng OTP, xác thực hai lớp, nhật ký thao tác.
- Vai trò dược sĩ, thu ngân.

**Người chưa đăng nhập** được tìm bác sĩ, xem hồ sơ và xem giờ trống. Muốn đặt lịch thì đăng nhập, hoặc đặt nhanh nếu phần làm thêm đã có.

## 1.3. Thuật ngữ

Xem [Mục 5 – Glossary](#5-glossary).

## 1.4. Tài liệu tham chiếu

1. Đề tài 1 – Hệ Thống Đặt Lịch Khám Bệnh, đồ án tốt nghiệp Lập trình Full-stack JavaScript.
2. [Overview.md](Overview.md) – phân tích nghiệp vụ.

## 1.5. Tổng quan tài liệu

Mục 2 nói về ranh giới hệ thống, các tác nhân và danh sách Use Case. Mục 3 tả từng Use Case theo cùng một mẫu, rồi đến yêu cầu chung và quy tắc nghiệp vụ. Mục 4 để truy vết với Overview, mục 5 giải thích từ.

---

# 2. Mô tả tổng quan

## 2.1. Mô hình Use Case

### 2.1.1. Ranh giới hệ thống và sơ đồ tổng quát

Bên trong hệ thống là web và API đặt lịch cùng database. Dịch vụ AI và Google nằm ngoài.

```mermaid
flowchart LR
  Guest[Khách] --> U01[UC01 Đăng ký]
  Guest --> U05[UC05 Tìm bác sĩ]
  Guest --> U06[UC06 Xem hồ sơ bác sĩ]
  Guest --> U08[UC08 Xem giờ trống]
  Guest --> U24[UC24 Đặt lịch nhanh]
  Guest --> U25[UC25 Tra cứu, hủy bằng mã]
  Patient[Bệnh nhân] --> U02[UC02 Đăng nhập]
  U02 --> Google[Google]
  Patient --> U04[UC04 Hồ sơ cá nhân]
  Patient --> U05
  Patient --> U06
  Patient --> U07[UC07 AI gợi ý chuyên khoa]
  Patient --> U08
  Patient --> U09[UC09 Đặt lịch]
  Patient --> U10[UC10 Lịch hẹn của tôi]
  Patient --> U11[UC11 Hủy lịch]
  Patient --> U12[UC12 Đánh giá bác sĩ]
  Doctor[Bác sĩ] --> U13[UC13 Cài giờ làm]
  Doctor --> U14[UC14 Khóa giờ nghỉ]
  Doctor --> U15[UC15 Lịch và bệnh nhân trong ngày]
  Doctor --> U16[UC16 Đánh dấu khám xong]
  Doctor --> U17[UC17 Đánh dấu khác hẹn]
  Admin[Admin/Lễ tân] --> U18[UC18 Xem, lọc lịch hẹn]
  Admin --> U19[UC19 Xác nhận hộ]
  Admin --> U20[UC20 Hủy lịch hộ]
  Admin --> U21[UC21 Quản lý bác sĩ]
  Admin --> U22[UC22 Quản lý chuyên khoa]
  Admin --> U23[UC23 Thống kê]
  U07 --> AI[Dịch vụ AI]
  U09 -. include .-> S01[UC-S01 Kiểm tra ca còn trống]
  U24 -. include .-> S01
  U07 -. extend .-> U05
  U17 -. extend .-> U16
```

Mọi Use Case cần đăng nhập đều include UC-S02 (kiểm tra đăng nhập và quyền), sơ đồ không vẽ cho đỡ rối. UC02 Đăng nhập và UC03 Đăng xuất là của cả bệnh nhân, bác sĩ, admin/lễ tân, nhưng nhân viên có trang đăng nhập riêng.

### 2.1.2. Tác nhân

| Tác nhân | Mô tả |
|---|---|
| **Khách** | Người chưa đăng nhập. Tìm bác sĩ, xem hồ sơ, xem giờ trống, đăng ký tài khoản, đặt nhanh (làm thêm). |
| **Bệnh nhân** | Đã đăng nhập. Đặt, xem, hủy lịch, đánh giá, dùng gợi ý AI. |
| **Bác sĩ** | Đăng nhập bằng tài khoản admin tạo. Quản lý giờ làm và lịch khám của mình. |
| **Admin/Lễ tân** | Chung một vai trò. Quản lý bác sĩ, chuyên khoa, lịch hẹn, xem thống kê. |

### 2.1.3. Hệ thống bên ngoài

| Hệ thống | Dùng để làm gì | Use Case |
|---|---|---|
| Dịch vụ AI (ví dụ Gemini hoặc Claude) | Đọc mô tả triệu chứng, trả về chuyên khoa phù hợp. | UC07 |
| Google (OAuth2) | Xác nhận người đăng nhập đúng là chủ email. | UC02 |

### 2.1.4. Danh sách Use Case

| Mã | Tên Use Case | Tác nhân | Ưu tiên |
|---|---|---|---|
| UC01 | Đăng ký | Khách | Must |
| UC02 | Đăng nhập | Bệnh nhân, Bác sĩ, Admin/Lễ tân | Must |
| UC03 | Đăng xuất | Bệnh nhân, Bác sĩ, Admin/Lễ tân | Must |
| UC04 | Quản lý hồ sơ cá nhân | Bệnh nhân | Must |
| UC05 | Tìm bác sĩ theo chuyên khoa | Khách, Bệnh nhân | Must |
| UC06 | Xem hồ sơ bác sĩ | Khách, Bệnh nhân | Must |
| UC07 | Gợi ý chuyên khoa bằng AI | Bệnh nhân | Should |
| UC08 | Xem giờ trống | Khách, Bệnh nhân | Must |
| UC09 | Đặt lịch khám | Bệnh nhân | Must |
| UC10 | Xem lịch hẹn của tôi | Bệnh nhân | Must |
| UC11 | Hủy lịch hẹn | Bệnh nhân | Must |
| UC12 | Đánh giá bác sĩ | Bệnh nhân | Must |
| UC13 | Cài giờ làm việc | Bác sĩ | Must |
| UC14 | Khóa giờ nghỉ | Bác sĩ | Must |
| UC15 | Xem lịch và bệnh nhân trong ngày | Bác sĩ | Must |
| UC16 | Đánh dấu đã khám xong | Bác sĩ | Must |
| UC17 | Đánh dấu khác hẹn | Bác sĩ | Should |
| UC18 | Xem và lọc lịch hẹn | Admin/Lễ tân | Must |
| UC19 | Xác nhận lịch hộ | Admin/Lễ tân | Must |
| UC20 | Hủy lịch hộ | Admin/Lễ tân | Must |
| UC21 | Quản lý bác sĩ | Admin/Lễ tân | Must |
| UC22 | Quản lý chuyên khoa | Admin/Lễ tân | Must |
| UC23 | Xem thống kê | Admin/Lễ tân | Should |
| UC24 | Đặt lịch nhanh | Khách | Could |
| UC25 | Tra cứu và hủy lịch đặt nhanh | Khách | Could |

Ngoài 25 Use Case này còn hai Use Case dùng chung là UC-S01 và UC-S02.

### 2.1.5. Bảng phân quyền

| Mã | Use Case | Khách | Bệnh nhân | Bác sĩ | Admin/Lễ tân |
|---|---|:---:|:---:|:---:|:---:|
| UC01 | Đăng ký | X |  |  |  |
| UC02–UC03 | Đăng nhập, đăng xuất |  | X | X | X |
| UC04 | Hồ sơ cá nhân |  | X |  |  |
| UC05, UC06, UC08 | Tìm bác sĩ, xem hồ sơ, xem giờ trống | X | X |  |  |
| UC07, UC09–UC12 | AI, đặt lịch, lịch của tôi, hủy, đánh giá |  | X |  |  |
| UC13–UC17 | Giờ làm, lịch khám |  |  | X |  |
| UC18–UC23 | Quản trị và thống kê |  |  |  | X |
| UC24–UC25 | Đặt nhanh, tra cứu và hủy bằng mã | X |  |  |  |

Admin/lễ tân chỉ xem họ tên và thông tin liên hệ của bệnh nhân, không sửa hồ sơ, không sửa lịch làm việc thay bác sĩ, không xóa đánh giá.

### 2.1.6. Mức ưu tiên MoSCoW

| Mức | Ý nghĩa |
|---|---|
| Must | Làm trước, thiếu thì không chạy được luồng chính. |
| Should | Làm sau nhóm Must. Vẫn nằm trong đồ án nên không bỏ. |
| Could | Làm nếu còn thời gian, ví dụ đặt lịch nhanh (UC24, UC25). |

## 2.2. Giả định và phụ thuộc

1. Người dùng có Internet và trình duyệt.
2. Phòng khám chỉ có một cơ sở, khám theo ca trong giờ làm việc.
3. Mỗi bác sĩ thuộc một chuyên khoa.
4. Dịch vụ AI có thể lỗi hoặc hết hạn mức. Khi đó các chức năng khác vẫn chạy.
5. Tiền khám thu tại phòng khám, web không xử lý thanh toán.

---

# 3. Yêu cầu cụ thể

## 3.1. Đặc tả từng Use Case

### 3.1.1. Quy ước đặc tả

- **Luồng chính:** đường đi bình thường, đánh số theo thứ tự.
- **Luồng phụ (A):** rẽ nhánh ở bước tương ứng, gồm lỗi, hủy và thao tác không hợp lệ. Ví dụ A3a là nhánh đầu tiên ở bước 3.
- Lịch hẹn có 4 trạng thái: **đã xác nhận**, **đã hủy**, **khác hẹn**, **đã khám xong**.

### UC01 – Đăng ký

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC01 – Đăng ký |
| Mô tả | Khách tạo tài khoản bệnh nhân. |
| Tác nhân | Khách |
| Sự kiện kích hoạt | Khách chọn **Đăng ký**. |
| Use Case liên quan | UC02 |
| Tiền điều kiện | Khách chưa đăng nhập. |
| Hậu điều kiện | Có tài khoản bệnh nhân mới, mật khẩu đã băm. |
| Luồng sự kiện chính | 1. Khách mở trang đăng ký. 2. Hệ thống hiện form. 3. Khách nhập email, mật khẩu, họ tên, số điện thoại, ngày sinh. 4. Hệ thống kiểm tra dữ liệu và email trùng. 5. Hệ thống băm mật khẩu, tạo tài khoản với vai trò bệnh nhân. 6. Báo thành công và chuyển sang đăng nhập. |
| Luồng sự kiện phụ | **A4a – Thiếu hoặc sai định dạng:** báo lỗi ngay ô đó. **A2a – Chọn đăng nhập bằng Google:** chuyển sang UC02. **A4b – Email đã có:** báo email đã được dùng. **A5a – Lỗi lưu:** không tạo tài khoản dở dang, báo thử lại. |

### UC02 – Đăng nhập

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC02 – Đăng nhập |
| Mô tả | Đăng nhập bằng email, mật khẩu để dùng chức năng đúng vai trò. Bệnh nhân đăng nhập từ trang chủ, có thêm Google. Bác sĩ, admin/lễ tân đăng nhập ở trang riêng `/staff/login`. |
| Tác nhân | Bệnh nhân, Bác sĩ, Admin/Lễ tân |
| Sự kiện kích hoạt | Bệnh nhân chọn **Đăng nhập** hoặc bấm vào chức năng cần đăng nhập. Nhân viên mở thẳng `/staff/login`. |
| Use Case liên quan | UC01, UC03, UC-S02 |
| Tiền điều kiện | Đã có tài khoản còn hoạt động. Đăng nhập Google lần đầu thì chưa cần. |
| Hậu điều kiện | Có phiên đăng nhập, vào đúng khu vực theo vai trò. |
| Luồng sự kiện chính | 1. Mở trang đăng nhập. 2. Nhập email, mật khẩu. 3. Hệ thống kiểm tra thông tin, trạng thái tài khoản và vai trò có đúng trang không. 4. Tạo access token và refresh token. 5. Bệnh nhân về trang chủ, bác sĩ vào `/doctor`, admin/lễ tân vào `/admin`. |
| Luồng sự kiện phụ | **A2a – Bệnh nhân chọn Google:** Google trả token, backend kiểm tra, lần đầu thì tạo tài khoản bệnh nhân, rồi làm tiếp bước 4. **A2b – Hủy hoặc Google báo lỗi:** quay lại trang đăng nhập. **A2c – Email đã đăng ký bằng mật khẩu (kể cả bác sĩ, admin):** không gộp tài khoản, báo đăng nhập bằng mật khẩu. **A3a – Sai email hoặc mật khẩu:** báo chung là thông tin không đúng. **A3b – Tài khoản đã bị ngừng:** từ chối đăng nhập. **A3c – Đăng nhập sai trang (nhân viên vào trang bệnh nhân hoặc ngược lại):** từ chối, báo giống A3a để không lộ email nào là của nhân viên. **A5a – Đang đặt lịch dở:** đăng nhập xong quay lại bước đặt lịch. |

### UC03 – Đăng xuất

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC03 – Đăng xuất |
| Mô tả | Kết thúc phiên đăng nhập. |
| Tác nhân | Bệnh nhân, Bác sĩ, Admin/Lễ tân |
| Sự kiện kích hoạt | Chọn **Đăng xuất**. |
| Use Case liên quan | UC02 |
| Tiền điều kiện | Đang đăng nhập. |
| Hậu điều kiện | Refresh token bị thu hồi, trình duyệt không còn đăng nhập. |
| Luồng sự kiện chính | 1. Chọn Đăng xuất. 2. Hệ thống thu hồi refresh token và xóa thông tin đăng nhập. 3. Bệnh nhân về trang chủ, nhân viên về `/staff/login`. |
| Luồng sự kiện phụ | **A2a – Phiên đã hết hạn:** xóa dữ liệu trên trình duyệt rồi về trang đăng nhập của mình. |

### UC04 – Quản lý hồ sơ cá nhân

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC04 – Quản lý hồ sơ cá nhân |
| Mô tả | Bệnh nhân xem và sửa họ tên, số điện thoại, ngày sinh. |
| Tác nhân | Bệnh nhân |
| Sự kiện kích hoạt | Mở trang Hồ sơ. |
| Use Case liên quan | UC09, UC-S02 |
| Tiền điều kiện | Đã đăng nhập. |
| Hậu điều kiện | Thông tin mới được lưu. |
| Luồng sự kiện chính | 1. Mở Hồ sơ. 2. Hệ thống hiện thông tin hiện tại. 3. Bệnh nhân sửa. 4. Bấm lưu. 5. Hệ thống kiểm tra và lưu, báo thành công. |
| Luồng sự kiện phụ | **A3a – Bấm hủy:** giữ thông tin cũ. **A5a – Dữ liệu sai:** báo lỗi ở ô đó, giữ nội dung đã nhập. **A5b – Lỗi lưu:** không báo thành công, cho thử lại. |

### UC05 – Tìm bác sĩ theo chuyên khoa

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC05 – Tìm bác sĩ theo chuyên khoa |
| Mô tả | Chọn chuyên khoa để xem các bác sĩ thuộc khoa đó. |
| Tác nhân | Khách, Bệnh nhân |
| Sự kiện kích hoạt | Mở trang tìm bác sĩ. |
| Use Case liên quan | UC06, UC07 |
| Tiền điều kiện | Không cần đăng nhập. |
| Hậu điều kiện | Hiện danh sách bác sĩ đang hoạt động. |
| Luồng sự kiện chính | 1. Mở danh sách chuyên khoa. 2. Chọn một khoa, ví dụ Nội, Nhi, Da liễu. 3. Hệ thống tải bác sĩ thuộc khoa đó. 4. Hiện danh sách. 5. Bấm vào một bác sĩ để qua UC06. |
| Luồng sự kiện phụ | **A1a – Chưa biết khoa nào:** dùng UC07 (cần đăng nhập). **A3a – Khoa chưa có bác sĩ:** báo chưa có bác sĩ. **A3b – Lỗi tải:** báo lỗi, cho thử lại. |

### UC06 – Xem hồ sơ bác sĩ

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC06 – Xem hồ sơ bác sĩ |
| Mô tả | Xem chuyên khoa, kinh nghiệm và đánh giá của bác sĩ. Bác sĩ muốn xem hồ sơ của mình cũng vào đây, cần sửa thì nhờ lễ tân (UC21). |
| Tác nhân | Khách, Bệnh nhân |
| Sự kiện kích hoạt | Bấm vào một bác sĩ. |
| Use Case liên quan | UC05, UC08, UC12 |
| Tiền điều kiện | Bác sĩ đang hoạt động. |
| Hậu điều kiện | Hiện hồ sơ bác sĩ. |
| Luồng sự kiện chính | 1. Chọn bác sĩ. 2. Hệ thống tải hồ sơ và đánh giá. 3. Hiện họ tên, chuyên khoa, kinh nghiệm, điểm trung bình, bình luận. 4. Bấm **Xem lịch** để qua UC08. |
| Luồng sự kiện phụ | **A2a – Bác sĩ đã ngừng hoạt động:** báo không còn nhận lịch. **A3a – Chưa có đánh giá:** ghi "Chưa có đánh giá". |

### UC07 – Gợi ý chuyên khoa bằng AI

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC07 – Gợi ý chuyên khoa bằng AI |
| Mô tả | Bệnh nhân gõ triệu chứng bằng tiếng Việt, AI gợi ý chuyên khoa nên khám. |
| Tác nhân | Bệnh nhân; Dịch vụ AI |
| Sự kiện kích hoạt | Mở phần gợi ý chuyên khoa. |
| Use Case liên quan | UC05, UC-S02 |
| Tiền điều kiện | Đã đăng nhập; phòng khám có ít nhất một chuyên khoa. |
| Hậu điều kiện | Hiện chuyên khoa gợi ý kèm cảnh báo. Không lưu triệu chứng. |
| Luồng sự kiện chính | 1. Bệnh nhân gõ triệu chứng, ví dụ "tôi hay đau đầu và mất ngủ". 2. Bấm gửi. 3. Backend gửi triệu chứng và danh sách chuyên khoa cho AI. 4. AI trả về một hoặc vài khoa. 5. Hệ thống chỉ giữ các khoa đang có. 6. Hiện kết quả kèm dòng **đây không phải chẩn đoán y khoa**. 7. Bấm vào một khoa để qua UC05. |
| Luồng sự kiện phụ | **A2a – Chưa gõ gì:** yêu cầu nhập triệu chứng. **A3a – AI lỗi hoặc quá lâu:** báo lỗi, cho tự chọn khoa. **A5a – Không khoa nào phù hợp:** báo chưa đủ thông tin để gợi ý. |

### UC08 – Xem giờ trống

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC08 – Xem giờ trống |
| Mô tả | Xem các ca còn trống của một bác sĩ theo ngày. |
| Tác nhân | Khách, Bệnh nhân |
| Sự kiện kích hoạt | Bấm **Xem lịch** ở hồ sơ bác sĩ. |
| Use Case liên quan | UC06, UC09, UC13, UC14 |
| Tiền điều kiện | Bác sĩ đang hoạt động và đã cài giờ làm. |
| Hậu điều kiện | Hiện các ca còn trống. |
| Luồng sự kiện chính | 1. Hệ thống hiện lịch. 2. Chọn ngày. 3. Hệ thống lấy giờ làm, bỏ ca chồng lên giờ khóa hoặc lịch đã đặt, và ca đã qua. 4. Hiện các ca còn lại. 5. Chọn một ca để qua UC09, hoặc UC24 nếu đặt nhanh. |
| Luồng sự kiện phụ | **A2a – Ngày đã qua:** không chọn được. **A4a – Hết ca hoặc bác sĩ không làm ngày đó:** báo không còn giờ trống, chọn ngày khác. |

### UC09 – Đặt lịch khám

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC09 – Đặt lịch khám |
| Mô tả | Bệnh nhân đặt một ca còn trống. |
| Tác nhân | Bệnh nhân |
| Sự kiện kích hoạt | Chọn một ca trống. |
| Use Case liên quan | UC08, UC10, include UC-S01, UC-S02 |
| Tiền điều kiện | Đã đăng nhập; hồ sơ đủ họ tên, số điện thoại, ngày sinh. |
| Hậu điều kiện | Có lịch hẹn **đã xác nhận**, ca đó bị khóa. |
| Luồng sự kiện chính | 1. Chọn ca. 2. Hệ thống hiện bác sĩ, ngày, giờ, thông tin bệnh nhân. 3. Bệnh nhân bấm xác nhận. 4. Hệ thống kiểm tra lại ca (UC-S01). 5. Tạo lịch và khóa ca trong cùng một transaction. 6. Báo đặt thành công, lịch hiện ở UC10. |
| Luồng sự kiện phụ | **A1a – Chưa đăng nhập:** đăng nhập (UC02) rồi quay lại, hoặc đặt nhanh (UC24). **A2a – Hồ sơ thiếu:** bổ sung ở UC04. **A4a – Ca vừa bị người khác đặt hoặc bị khóa:** không tạo lịch, mời chọn ca khác. **A5a – Lỗi lưu:** không báo thành công, dữ liệu giữ như cũ. |

### UC10 – Xem lịch hẹn của tôi

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC10 – Xem lịch hẹn của tôi |
| Mô tả | Bệnh nhân xem lịch sắp tới, lịch đã qua và trạng thái. |
| Tác nhân | Bệnh nhân |
| Sự kiện kích hoạt | Mở **Lịch hẹn của tôi**. |
| Use Case liên quan | UC11, UC12, UC-S02 |
| Tiền điều kiện | Đã đăng nhập. |
| Hậu điều kiện | Chỉ hiện lịch của chính người đó. |
| Luồng sự kiện chính | 1. Mở trang. 2. Hệ thống lấy lịch của bệnh nhân. 3. Chia thành sắp tới và đã qua. 4. Bấm vào một lịch để xem chi tiết. |
| Luồng sự kiện phụ | **A2a – Chưa có lịch:** hiện nút tìm bác sĩ. **A4a – Lịch khác hẹn:** hiện thêm lý do và ghi chú cần đóng tiền khám lại nếu có. |

### UC11 – Hủy lịch hẹn

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC11 – Hủy lịch hẹn |
| Mô tả | Bệnh nhân hủy lịch trước giờ khám ít nhất 2 tiếng. |
| Tác nhân | Bệnh nhân |
| Sự kiện kích hoạt | Bấm **Hủy** ở một lịch. |
| Use Case liên quan | UC10, UC-S02 |
| Tiền điều kiện | Lịch của mình, đang **đã xác nhận**. |
| Hậu điều kiện | Lịch **đã hủy**, ca mở lại nếu vẫn trong giờ làm và không bị khóa. |
| Luồng sự kiện chính | 1. Chọn lịch. 2. Bấm Hủy. 3. Hệ thống kiểm tra còn đủ 2 tiếng. 4. Bệnh nhân xác nhận. 5. Cập nhật lịch và mở lại ca. |
| Luồng sự kiện phụ | **A3a – Còn dưới 2 tiếng:** không cho hủy, báo lý do. **A3b – Lịch đã hủy, khác hẹn hoặc đã khám xong:** không cho hủy. **A4a – Đổi ý:** đóng hộp thoại, giữ nguyên lịch. |

### UC12 – Đánh giá bác sĩ

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC12 – Đánh giá bác sĩ |
| Mô tả | Bệnh nhân chấm điểm và bình luận sau khi khám. |
| Tác nhân | Bệnh nhân |
| Sự kiện kích hoạt | Bấm **Đánh giá** ở lịch đã khám xong. |
| Use Case liên quan | UC10, UC06, UC-S02 |
| Tiền điều kiện | Lịch của mình, **đã khám xong**, chưa đánh giá. |
| Hậu điều kiện | Đánh giá được lưu và hiện ở hồ sơ bác sĩ. |
| Luồng sự kiện chính | 1. Chọn lịch. 2. Chọn 1–5 sao. 3. Viết bình luận (không bắt buộc). 4. Gửi. 5. Hệ thống lưu. |
| Luồng sự kiện phụ | **A1a – Lịch chưa khám xong hoặc đã đánh giá:** không hiện nút. **A4a – Chưa chọn sao:** yêu cầu chọn. Gửi rồi thì không sửa, không xóa. |

### UC13 – Cài giờ làm việc

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC13 – Cài giờ làm việc |
| Mô tả | Bác sĩ cài ngày làm, giờ làm và độ dài mỗi ca. |
| Tác nhân | Bác sĩ |
| Sự kiện kích hoạt | Mở phần lịch làm việc. |
| Use Case liên quan | UC08, UC14, UC-S02 |
| Tiền điều kiện | Đã đăng nhập bằng tài khoản bác sĩ. |
| Hậu điều kiện | Lịch tuần được lưu, ca trống tính theo lịch mới. |
| Luồng sự kiện chính | 1. Mở lịch làm việc. 2. Chọn ngày trong tuần, ví dụ thứ 2 đến thứ 6. 3. Chọn giờ bắt đầu, kết thúc, ví dụ 8h–17h, hoặc tách sáng, chiều để nghỉ trưa. 4. Chọn độ dài ca, mặc định 30 phút. 5. Lưu. 6. Hệ thống kiểm tra và áp dụng. |
| Luồng sự kiện phụ | **A6a – Giờ kết thúc nhỏ hơn giờ bắt đầu:** báo lỗi. **A6b – Khung giờ không chia hết cho độ dài ca:** báo lỗi. **A6c – Có lịch sắp tới không khớp cả giờ bắt đầu lẫn giờ kết thúc với một ca trong lịch mới:** không cho lưu, hiện các lịch bị ảnh hưởng. **A6d – Khung giờ chồng lên khung khác cùng ngày:** báo lỗi. |

### UC14 – Khóa giờ nghỉ

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC14 – Khóa giờ nghỉ |
| Mô tả | Bác sĩ khóa khung giờ khi nghỉ đột xuất, xem và mở lại giờ đã khóa. |
| Tác nhân | Bác sĩ |
| Sự kiện kích hoạt | Chọn **Khóa giờ**. |
| Use Case liên quan | UC08, UC13, UC20, UC-S02 |
| Tiền điều kiện | Đã đăng nhập; khung giờ chưa qua. |
| Hậu điều kiện | Giờ bị khóa không còn đặt được. Giờ mở lại thì đặt được như cũ. |
| Luồng sự kiện chính | 1. Mở lịch, hệ thống hiện các giờ đang khóa. 2. Chọn ngày và khung giờ. 3. Bấm khóa. 4. Hệ thống kiểm tra có lịch đã đặt không. 5. Lưu giờ khóa. |
| Luồng sự kiện phụ | **A4a – Đã có người đặt:** không cho khóa. Bác sĩ nhờ lễ tân gọi bệnh nhân và hủy hộ (UC20) rồi khóa lại. **A2a – Giờ đã qua:** không chọn được. **A1a – Mở lại giờ đã khóa:** chọn giờ trong danh sách đang khóa rồi bấm mở lại. |

### UC15 – Xem lịch và bệnh nhân trong ngày

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC15 – Xem lịch và bệnh nhân trong ngày |
| Mô tả | Bác sĩ xem lịch theo tuần, tháng và danh sách bệnh nhân từng ngày. |
| Tác nhân | Bác sĩ |
| Sự kiện kích hoạt | Đăng nhập hoặc mở trang lịch. |
| Use Case liên quan | UC16, UC17, UC-S02 |
| Tiền điều kiện | Đã đăng nhập. |
| Hậu điều kiện | Chỉ hiện lịch của bác sĩ đó. |
| Luồng sự kiện chính | 1. Mở trang lịch. 2. Chọn xem tuần, tháng hoặc ngày. 3. Hệ thống tải lịch. 4. Hiện bệnh nhân, giờ khám, trạng thái. 5. Bấm vào một lịch để xem thông tin liên hệ. |
| Luồng sự kiện phụ | **A3a – Ngày không có ai:** báo chưa có lịch. **A3b – Lỗi tải:** cho thử lại. |

### UC16 – Đánh dấu đã khám xong

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC16 – Đánh dấu đã khám xong |
| Mô tả | Bác sĩ cập nhật lịch sau khi khám. |
| Tác nhân | Bác sĩ |
| Sự kiện kích hoạt | Bấm **Đã khám xong**. |
| Use Case liên quan | UC15, UC17, UC12, UC-S02 |
| Tiền điều kiện | Lịch của mình; đang **đã xác nhận** và hôm nay đúng ngày hẹn, hoặc đang **khác hẹn**. |
| Hậu điều kiện | Lịch **đã khám xong**, bệnh nhân được đánh giá. |
| Luồng sự kiện chính | 1. Mở lịch của bệnh nhân. 2. Bấm Đã khám xong. 3. Hệ thống kiểm tra trạng thái và ngày. 4. Cập nhật trạng thái. |
| Luồng sự kiện phụ | **A3a – Khám khác ngày mà lịch còn "đã xác nhận":** yêu cầu làm UC17 trước. **A3b – Lịch đã hủy hoặc đã xong:** không cho đổi. **A4a – Lịch khác hẹn:** giữ lý do và ghi dấu cần thu tiền khám lại. Nếu khám sớm hơn ngày hẹn thì mở lại ca ở ngày cũ. |

### UC17 – Đánh dấu khác hẹn

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC17 – Đánh dấu khác hẹn |
| Mô tả | Bác sĩ ghi nhận bệnh nhân không đến đúng ngày hẹn, gồm cả đến sớm, đến muộn hoặc không đến. |
| Tác nhân | Bác sĩ |
| Sự kiện kích hoạt | Bấm **Khác hẹn**. |
| Use Case liên quan | UC15, UC16 (mở rộng), UC-S02 |
| Tiền điều kiện | Lịch của mình, đang **đã xác nhận**; bệnh nhân đến khám khác ngày, hoặc đã qua ngày hẹn mà không đến. |
| Hậu điều kiện | Lịch **khác hẹn**, có lý do. |
| Luồng sự kiện chính | 1. Mở lịch. 2. Bấm Khác hẹn. 3. Nhập lý do. 4. Lưu. 5. Nếu bệnh nhân đang ở phòng khám thì khám rồi làm UC16. |
| Luồng sự kiện phụ | **A2a – Đúng ngày hẹn:** không cho chọn, vì đến giờ nào trong ngày cũng tính là đúng hẹn. **A3a – Chưa ghi lý do:** yêu cầu nhập. **A5a – Bệnh nhân không đến:** lịch dừng ở khác hẹn, không thu tiền. |

### UC18 – Xem và lọc lịch hẹn

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC18 – Xem và lọc lịch hẹn |
| Mô tả | Admin/lễ tân xem toàn bộ lịch hẹn của phòng khám. |
| Tác nhân | Admin/Lễ tân |
| Sự kiện kích hoạt | Mở trang quản lý lịch hẹn. |
| Use Case liên quan | UC19, UC20, UC-S02 |
| Tiền điều kiện | Đã đăng nhập bằng tài khoản admin/lễ tân. |
| Hậu điều kiện | Hiện danh sách theo bộ lọc. |
| Luồng sự kiện chính | 1. Mở trang. 2. Hệ thống tải danh sách. 3. Lọc theo bác sĩ, ngày, trạng thái. 4. Bấm vào một lịch để xem chi tiết và thông tin liên hệ. |
| Luồng sự kiện phụ | **A3a – Không có kết quả:** báo không có lịch phù hợp. **A4a – Lịch cần thu tiền khám lại:** hiện dấu để thu tại quầy. |

### UC19 – Xác nhận lịch hộ

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC19 – Xác nhận lịch hộ |
| Mô tả | Lễ tân gọi nhắc lịch rồi ghi lại là bệnh nhân sẽ đến. |
| Tác nhân | Admin/Lễ tân |
| Sự kiện kích hoạt | Bấm **Xác nhận** ở một lịch. |
| Use Case liên quan | UC18, UC20, UC-S02 |
| Tiền điều kiện | Lịch **đã xác nhận**, chưa tới giờ khám. |
| Hậu điều kiện | Lưu người xác nhận và thời điểm. Trạng thái lịch không đổi. |
| Luồng sự kiện chính | 1. Tìm lịch (UC18). 2. Gọi cho bệnh nhân. 3. Bấm Xác nhận. 4. Hệ thống lưu lại. |
| Luồng sự kiện phụ | **A2a – Bệnh nhân không đến được:** làm UC20. **A3a – Lịch đã xác nhận hộ rồi:** hiện người và giờ xác nhận. |

### UC20 – Hủy lịch hộ

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC20 – Hủy lịch hộ |
| Mô tả | Lễ tân hủy lịch khi bệnh nhân gọi điện, hoặc khi bác sĩ cần nghỉ. |
| Tác nhân | Admin/Lễ tân |
| Sự kiện kích hoạt | Bấm **Hủy** ở một lịch. |
| Use Case liên quan | UC18, UC14, UC-S02 |
| Tiền điều kiện | Lịch đang **đã xác nhận**. |
| Hậu điều kiện | Lịch **đã hủy**, lưu ai hủy và lúc nào, ca mở lại nếu không bị khóa. |
| Luồng sự kiện chính | 1. Tìm lịch. 2. Bấm Hủy. 3. Xác nhận lại. 4. Cập nhật lịch và ca. |
| Luồng sự kiện phụ | **A2a – Còn dưới 2 tiếng:** vẫn hủy được, giới hạn này chỉ áp dụng cho bệnh nhân. **A3a – Bệnh nhân muốn đổi lịch:** hủy lịch cũ, bệnh nhân tự đặt lại (UC09). |

### UC21 – Quản lý bác sĩ

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC21 – Quản lý bác sĩ |
| Mô tả | Thêm, sửa, ẩn, hiện lại hoặc xóa bác sĩ; xem giờ làm của bác sĩ. |
| Tác nhân | Admin/Lễ tân |
| Sự kiện kích hoạt | Mở trang quản lý bác sĩ. |
| Use Case liên quan | UC22, UC20, UC-S02 |
| Tiền điều kiện | Đã đăng nhập; có ít nhất một chuyên khoa. |
| Hậu điều kiện | Dữ liệu bác sĩ được cập nhật. Bác sĩ mới có tài khoản đăng nhập. |
| Luồng sự kiện chính | 1. Mở danh sách. 2. Chọn thêm hoặc sửa. 3. Nhập họ tên, chuyên khoa, kinh nghiệm; thêm mới thì nhập cả email đăng nhập và mật khẩu ban đầu. 4. Hệ thống kiểm tra. 5. Lưu hồ sơ, nếu thêm mới thì băm mật khẩu và tạo luôn tài khoản. 6. Admin đưa trực tiếp email và mật khẩu ban đầu cho bác sĩ. |
| Luồng sự kiện phụ | **A2a – Xóa bác sĩ chưa có lịch nào:** xóa hẳn (xóa tài khoản, hồ sơ bác sĩ bị xóa theo). **A2b – Đã có lịch cũ:** chỉ ẩn. **A2c – Còn lịch sắp tới:** phải hủy hết (UC20) rồi mới ẩn. **A2d – Hiện lại bác sĩ đã ẩn:** bệnh nhân tìm thấy lại, bác sĩ đăng nhập lại được. **A1a – Xem giờ làm của bác sĩ:** chọn bác sĩ, hệ thống hiện giờ làm trong tuần, chỉ xem để sắp xếp lịch chứ không sửa thay. **A4a – Email trùng hoặc thiếu thông tin:** báo lỗi. |

### UC22 – Quản lý chuyên khoa

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC22 – Quản lý chuyên khoa |
| Mô tả | Thêm, sửa, ẩn, hiện lại hoặc xóa chuyên khoa. |
| Tác nhân | Admin/Lễ tân |
| Sự kiện kích hoạt | Mở trang chuyên khoa. |
| Use Case liên quan | UC05, UC07, UC21, UC-S02 |
| Tiền điều kiện | Đã đăng nhập bằng tài khoản admin/lễ tân. |
| Hậu điều kiện | Danh sách chuyên khoa được cập nhật. |
| Luồng sự kiện chính | 1. Mở danh sách. 2. Chọn thêm hoặc sửa. 3. Nhập tên, mô tả. 4. Lưu. |
| Luồng sự kiện phụ | **A2a – Xóa khoa đang có bác sĩ:** chỉ ẩn. **A2b – Xóa khoa chưa có bác sĩ:** xóa hẳn. **A2c – Hiện lại khoa đã ẩn:** bệnh nhân lọc được theo khoa đó như cũ. **A4a – Tên trùng hoặc để trống:** báo lỗi. |

### UC23 – Xem thống kê

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC23 – Xem thống kê |
| Mô tả | Xem số lịch hẹn mỗi ngày và bác sĩ được đặt nhiều nhất. |
| Tác nhân | Admin/Lễ tân |
| Sự kiện kích hoạt | Mở trang thống kê. |
| Use Case liên quan | UC18, UC-S02 |
| Tiền điều kiện | Đã đăng nhập bằng tài khoản admin/lễ tân. |
| Hậu điều kiện | Hiện số liệu, không thay đổi dữ liệu. |
| Luồng sự kiện chính | 1. Mở trang. 2. Chọn khoảng ngày. 3. Hệ thống đếm lịch theo ngày khám, bỏ lịch đã hủy. 4. Xếp hạng bác sĩ theo số lịch. 5. Hiện kết quả và ghi rõ cách tính. |
| Luồng sự kiện phụ | **A3a – Không có dữ liệu:** hiện số 0. **A2a – Ngày bắt đầu sau ngày kết thúc:** báo lỗi. |

### UC24 – Đặt lịch nhanh

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC24 – Đặt lịch nhanh (làm thêm) |
| Mô tả | Người chưa đăng nhập đặt một ca chỉ bằng họ tên và số điện thoại. |
| Tác nhân | Khách |
| Sự kiện kích hoạt | Chọn một ca trống rồi chọn **Đặt nhanh**. |
| Use Case liên quan | UC08, UC25, include UC-S01 |
| Tiền điều kiện | Ca còn trống. |
| Hậu điều kiện | Có lịch **đã xác nhận**, ca bị khóa, khách có mã đặt lịch. |
| Luồng sự kiện chính | 1. Chọn ca. 2. Nhập họ tên, số điện thoại. 3. Bấm xác nhận. 4. Hệ thống kiểm tra số điện thoại và ca (UC-S01). 5. Tạo lịch và mã đặt lịch ngẫu nhiên. 6. Hiện mã, nhắc khách lưu lại. |
| Luồng sự kiện phụ | **A2a – Số điện thoại sai định dạng:** báo lỗi. **A4a – Số này đã có 1 lịch đặt nhanh sắp tới:** không tạo thêm. **A4b – Ca vừa hết:** mời chọn ca khác. |

### UC25 – Tra cứu và hủy lịch đặt nhanh

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC25 – Tra cứu và hủy lịch đặt nhanh (làm thêm) |
| Mô tả | Khách xem hoặc hủy lịch bằng số điện thoại kèm mã đặt lịch. |
| Tác nhân | Khách |
| Sự kiện kích hoạt | Mở trang **Tra cứu lịch**. |
| Use Case liên quan | UC24 |
| Tiền điều kiện | Đã đặt nhanh và còn giữ mã. |
| Hậu điều kiện | Xem được lịch; nếu hủy thì lịch **đã hủy**, ca được mở lại. |
| Luồng sự kiện chính | 1. Nhập số điện thoại và mã. 2. Hệ thống tìm lịch khớp cả hai. 3. Hiện bác sĩ, ngày, giờ, trạng thái. 4. Muốn hủy thì bấm Hủy và xác nhận. |
| Luồng sự kiện phụ | **A2a – Không khớp:** báo không tìm thấy, không nói sai số hay sai mã. **A2b – Sai nhiều lần:** chặn tạm. **A4a – Còn dưới 2 tiếng:** không cho hủy. **A4b – Mất mã:** gọi cho lễ tân. |

### UC-S01 – Kiểm tra ca còn trống (Use Case dùng chung)

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC-S01 – Kiểm tra ca còn trống |
| Mô tả | Backend kiểm tra ca trước khi tạo lịch. |
| Tác nhân | Hệ thống |
| Sự kiện kích hoạt | UC09 hoặc UC24 cần ghi lịch mới. |
| Use Case liên quan | Được include bởi UC09, UC24. |
| Tiền điều kiện | Biết bác sĩ, ngày, giờ. |
| Hậu điều kiện | Trả về còn trống hoặc không. |
| Luồng sự kiện chính | 1. Nhận thông tin ca. 2. Kiểm tra ca nằm trong giờ làm. 3. Kiểm tra không bị khóa, chưa qua. 4. Kiểm tra khoảng giờ không chồng lên lịch nào còn giữ ca. 5. Trả kết quả. |
| Luồng sự kiện phụ | **A4a – Hai người đặt cùng lúc:** ràng buộc trong database chỉ cho một lịch được lưu, người còn lại nhận thông báo ca đã hết. |

### UC-S02 – Kiểm tra đăng nhập và quyền (Use Case dùng chung)

| Thuộc tính | Đặc tả |
|---|---|
| Mã / Tên | UC-S02 – Kiểm tra đăng nhập và quyền |
| Mô tả | Mọi API cần đăng nhập đều kiểm tra token, vai trò và chủ dữ liệu. |
| Tác nhân | Hệ thống |
| Sự kiện kích hoạt | Có request vào API cần đăng nhập. |
| Use Case liên quan | UC04, UC07, UC09–UC23 |
| Tiền điều kiện | Request gửi kèm token. |
| Hậu điều kiện | Cho đi tiếp hoặc từ chối. |
| Luồng sự kiện chính | 1. Đọc token. 2. Kiểm tra còn hạn. 3. Kiểm tra vai trò. 4. Kiểm tra dữ liệu có thuộc người đó. 5. Cho đi tiếp. |
| Luồng sự kiện phụ | **A2a – Không có hoặc hết hạn:** trả 401, client dùng refresh token xin access token mới, không được thì đăng nhập lại. **A3a – Sai vai trò hoặc không phải dữ liệu của mình:** trả 403. |

## 3.2. Yêu cầu đặc biệt theo Use Case

| Mã UC | Tên Use Case | Yêu cầu đặc biệt / ràng buộc |
|---|---|---|
| UC01 | Đăng ký | Email đổi về chữ thường rồi mới lưu, không trùng, mật khẩu băm trước khi lưu, chỉ tạo được tài khoản bệnh nhân. |
| UC02 | Đăng nhập | Email nhập vào cũng đổi về chữ thường; vai trò lấy từ server, không tin dữ liệu phía client; token của Google phải được backend kiểm tra. Trang chủ không gắn link tới `/staff/login`, nhưng bảo vệ thật là kiểm tra quyền ở từng API. |
| UC04 | Hồ sơ cá nhân | Chỉ chủ hồ sơ được sửa. |
| UC07 | AI gợi ý | Luôn hiện dòng không phải chẩn đoán, không lưu triệu chứng, key AI để trong .env. |
| UC08 | Xem giờ trống | Không hiện ca đã đặt, đã khóa, đã qua. |
| UC09 | Đặt lịch | Dùng transaction và ràng buộc database để không trùng ca. Đầu transaction khóa dòng bác sĩ (`FOR UPDATE`) rồi mới kiểm tra và ghi. |
| UC11 | Hủy lịch | Kiểm tra mốc 2 tiếng ở backend, con số cấu hình được. |
| UC12 | Đánh giá | Mỗi lịch một đánh giá, 1–5 sao. |
| UC13 | Cài giờ làm | Các khung trong ngày không chồng nhau. Đầu transaction khóa dòng bác sĩ (`FOR UPDATE`) rồi mới kiểm tra và ghi. |
| UC14 | Khóa giờ | Không khóa đè lên lịch đã đặt. Đầu transaction khóa dòng bác sĩ (`FOR UPDATE`) rồi mới kiểm tra và ghi. |
| UC16, UC17 | Khám xong, khác hẹn | Chỉ xét ngày, không xét giờ; lý do khác hẹn không bị mất. |
| UC19, UC20 | Xác nhận, hủy hộ | Lưu người làm và thời điểm. |
| UC21, UC22 | Bác sĩ, chuyên khoa | Email của bác sĩ cũng lưu chữ thường. Đã có dữ liệu liên quan thì ẩn, không xóa hẳn. Ẩn bác sĩ cũng khóa dòng bác sĩ trước khi kiểm tra lịch sắp tới. |
| UC23 | Thống kê | Đếm theo ngày khám, bỏ lịch đã hủy. |
| UC24 | Đặt nhanh | Kiểm tra định dạng số điện thoại, mỗi số 1 lịch sắp tới, mã ngẫu nhiên. Đầu transaction khóa dòng bác sĩ (`FOR UPDATE`) rồi mới kiểm tra và ghi. |
| UC25 | Tra cứu, hủy | Phải đúng cả số điện thoại và mã, giới hạn số lần thử. |

## 3.3. Yêu cầu bổ sung toàn hệ thống

### 3.3.1. Yêu cầu chức năng dùng chung

- Danh sách dài thì phân trang.
- Dữ liệu được kiểm tra ở cả frontend và backend.
- Thao tác hủy, xóa phải hỏi lại trước khi làm.

### 3.3.2. Tính dễ sử dụng

- Đặt lịch ít bước: chọn bác sĩ, chọn giờ, xác nhận.
- Lịch tuần, tháng dễ nhìn; trạng thái ghi bằng chữ rõ ràng.
- Thông báo lỗi nói được sai ở đâu.

### 3.3.3. Độ tin cậy

- Không có hai lịch trùng một ca.
- Lưu lỗi thì không để dữ liệu dở dang.
- AI lỗi thì tìm bác sĩ và đặt lịch vẫn chạy.

### 3.3.4. Hiệu năng

Đề không đưa con số cụ thể. Danh sách phải phân trang và truy vấn lịch theo bác sĩ, ngày nên đánh index.

### 3.3.5. Khả năng bảo trì

REST API chia theo module (tài khoản, bác sĩ, chuyên khoa, lịch hẹn, đánh giá, AI, thống kê). Truy cập database qua Prisma.

### 3.3.6. Ràng buộc thiết kế và công nghệ

- Backend: Node.js, Express, Prisma, PostgreSQL.
- Frontend: HTML, CSS, JavaScript, React.
- RESTful API, Docker, deploy lên Render hoặc Vercel.

### 3.3.7. Hướng dẫn trực tuyến

Ghi chú ngắn ngay tại chỗ cần: cảnh báo ở phần AI, thời hạn hủy ở lịch hẹn, cách tính ở trang thống kê.

### 3.3.8. Thành phần dùng ngoài

API của một dịch vụ AI, đăng nhập Google (OAuth2) và các thư viện npm.

### 3.3.9. Giao diện và kết nối

Web chạy trên máy tính và điện thoại. Frontend gọi backend qua HTTPS, dữ liệu dạng JSON. Chỉ backend gọi dịch vụ AI.

### 3.3.10. Cấp phép và sử dụng dữ liệu

Thư viện dùng đúng giấy phép. Dữ liệu demo là dữ liệu giả.

### 3.3.11. Pháp lý và quyền riêng tư

- Họ tên, số điện thoại, ngày sinh, triệu chứng là dữ liệu riêng tư.
- Chỉ người có quyền mới xem được.
- Kết quả AI không thay cho chẩn đoán của bác sĩ.

### 3.3.12. Tiêu chuẩn và an toàn

Mật khẩu băm, phân quyền ở backend, không đưa mật khẩu và key lên Git.

## 3.4. Ràng buộc nghiệp vụ

Mã quy tắc giữ giống mục 10 của Overview.

| Mã | Quy tắc | Use Case |
|---|---|---|
| BR-01 | Phải đăng nhập mới đặt và quản lý lịch của mình, trừ đặt lịch nhanh. | UC09–UC12 |
| BR-02 | Hồ sơ bệnh nhân cần họ tên, số điện thoại, ngày sinh. | UC01, UC04, UC09 |
| BR-03 | Bệnh nhân tìm bác sĩ qua chuyên khoa. | UC05 |
| BR-04 | Hồ sơ bác sĩ có ít nhất kinh nghiệm và đánh giá. | UC06 |
| BR-05 | Ca trống là ca trong giờ làm, chưa bị khóa, chưa có người đặt, chưa qua. | UC08, UC-S01 |
| BR-06 | Độ dài ca cấu hình được, mặc định 30 phút. | UC13 |
| BR-07 | Bác sĩ được khóa giờ khi nghỉ đột xuất. | UC14 |
| BR-08 | Đặt lịch thì backend phải kiểm tra lại ca. | UC09, UC24 |
| BR-09 | Bệnh nhân chỉ hủy được trước giờ khám ít nhất 2 tiếng. | UC11, UC25 |
| BR-10 | Admin/lễ tân xem toàn bộ lịch, lọc theo bác sĩ, ngày, trạng thái. | UC18 |
| BR-11 | Admin/lễ tân xác nhận hoặc hủy lịch hộ. | UC19, UC20 |
| BR-12 | Bác sĩ chỉ cập nhật lịch của mình. | UC16, UC17 |
| BR-13 | Chỉ đánh giá khi lịch đã khám xong. | UC12 |
| BR-14 | Đánh giá gồm điểm và bình luận. | UC12 |
| BR-15 | AI chỉ gợi ý chuyên khoa, không chẩn đoán. | UC07 |
| BR-16 | Thống kê có số lịch theo ngày và bác sĩ được đặt nhiều nhất. | UC23 |
| BR-17 | Thống kê đếm theo ngày khám, bỏ lịch đã hủy. | UC23 |
| BR-18 | Chỉ bệnh nhân tự đăng ký, tài khoản bác sĩ do admin/lễ tân tạo. | UC01, UC02, UC21 |
| BR-19 | Đặt là tự xác nhận, ca bị khóa ngay; chỉ mở lại khi hủy hoặc khám sớm hơn ngày hẹn. | UC09, UC11, UC16, UC20 |
| BR-20 | Không đến đúng ngày hẹn thì chuyển khác hẹn và ghi lý do; khám khác ngày thì thu thêm phí tại quầy; không xét giờ. | UC16, UC17 |
| BR-21 | Chỉ bệnh nhân được đăng nhập bằng Google; email đã đăng ký bằng mật khẩu thì vẫn đăng nhập bằng mật khẩu. | UC02 |
| BR-22 | Đặt lịch nhanh chỉ cần họ tên, số điện thoại; xem và hủy phải có số điện thoại kèm mã đặt lịch; mỗi số chỉ giữ 1 lịch sắp tới. | UC24, UC25 |
| BR-23 | Bệnh nhân và nhân viên đăng nhập ở hai trang riêng; đăng nhập sai trang thì bị từ chối. | UC02, UC03 |

---

# 4. Thông tin hỗ trợ

## 4.1. Tài liệu đi kèm

| Tài liệu | Nội dung |
|---|---|
| [Overview.md](Overview.md) | Phân tích nghiệp vụ, tính năng, quy tắc. |

## 4.2. Truy vết Use Case – Chức năng – Quy trình nghiệp vụ

Mã NV và F lấy theo Overview.

| Quy trình | Chức năng | Use Case tương ứng |
|---|---|---|
| **NV-01 – Tài khoản và hồ sơ** | F-01, F-02 | UC01, UC02, UC03, UC04 |
| **NV-02 – Tìm bác sĩ** | F-03, F-04 | UC05, UC06 |
| **NV-03 – AI gợi ý chuyên khoa** | F-05, F-03, F-04 | UC07 |
| **NV-04 – Giờ làm của bác sĩ** | F-06, F-07 | UC13, UC14, UC15 |
| **NV-05 – Xem giờ trống** | F-08 | UC08 |
| **NV-06 – Đặt lịch** | F-08, F-09, F-22 | UC08, UC09, UC24, UC25, UC-S01 |
| **NV-07 – Theo dõi, hủy lịch** | F-10, F-11 | UC10, UC11 |
| **NV-08 – Quản lý lịch hẹn** | F-12, F-13 | UC18, UC19, UC20 |
| **NV-09 – Bác sĩ khám** | F-14, F-15, F-16 | UC15, UC16, UC17 |
| **NV-10 – Đánh giá** | F-17, F-04 | UC12 |
| **NV-11 – Bác sĩ, chuyên khoa** | F-18, F-19 | UC21, UC22 |
| **NV-12 – Thống kê** | F-20, F-21 | UC23 |

UC-S02 dùng chung cho các Use Case cần đăng nhập nên không gắn với mã F riêng.

### Hướng dẫn duy trì truy vết

Thêm hoặc bỏ chức năng trong Overview thì sửa luôn bảng này, danh sách ở mục 2.1.4 và đặc tả ở mục 3.1.

## 4.3. Mấy chỗ đề không nói rõ

Xem mục 13 của Overview. Tài liệu này làm theo đúng các cách ở đó.

---

# 5. Glossary

## 5.1. Mục đích và phạm vi

Giải thích mấy từ hay gặp trong tài liệu.

## 5.2. Định nghĩa thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| UC (Use Case) | Một việc người dùng làm trên hệ thống để đạt một kết quả. |
| Actor (tác nhân) | Người hoặc hệ thống tham gia Use Case. |
| Ca (slot) | Một khung giờ khám, mặc định 30 phút. |
| Giờ khóa | Khung giờ bác sĩ nghỉ, không đặt được. |
| Khác hẹn | Bệnh nhân không đến đúng ngày hẹn. |
| Xác nhận hộ | Lễ tân ghi lại là bệnh nhân sẽ đến sau khi gọi nhắc. |
| Mã đặt lịch | Chuỗi ngẫu nhiên cấp khi đặt nhanh, dùng kèm số điện thoại để xem và hủy lịch. |
| Admin/Lễ tân | Một vai trò quản lý chung của phòng khám. |
| Transaction | Nhóm thao tác database, thành công hết hoặc không làm gì. |
| Token | Chuỗi chứng minh người dùng đã đăng nhập. |
| OAuth2 | Cách đăng nhập nhờ bên thứ 3 (ở đây là Google) xác nhận danh tính. |

## 5.3. Ký hiệu UML trong tài liệu

| Ký hiệu | Nghĩa |
|---|---|
| include | Use Case này luôn gọi Use Case kia. |
| extend | Use Case này chỉ chạy thêm trong một số trường hợp. |
| Mũi tên liền | Tác nhân dùng Use Case. |
