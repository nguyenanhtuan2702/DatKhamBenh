# OVERVIEW — HỆ THỐNG ĐẶT LỊCH KHÁM BỆNH

> **Tài liệu này để làm gì:** Đọc đề, xem ai dùng hệ thống, chia nghiệp vụ thành các tính năng, chức năng rồi nối chúng lại thành luồng từ đầu đến cuối. Sau này dựa vào đây để viết use case, user story, vẽ sơ đồ, thiết kế database và API.
>
> **Đề gốc:** *ĐỀ TÀI 1 — Hệ Thống Đặt Lịch Khám Bệnh* (3 trang), đồ án tốt nghiệp Lập trình Full-stack JavaScript, Trung tâm Tin học – Trường ĐH KHTN TP.HCM.

## 1. Mấy từ hay dùng

- **Nghiệp vụ (Business Process):** một việc ngoài thực tế, có người bắt đầu và có kết quả. Ví dụ: bệnh nhân đặt được lịch khám.
- **Tính năng (Feature):** một nhóm khả năng của hệ thống để phục vụ nghiệp vụ. Ví dụ: quản lý lịch hẹn.
- **Chức năng (Function):** một thao tác cụ thể trong tính năng. Ví dụ: chọn ngày khám, tải giờ trống, bấm đặt lịch.

Tài liệu đi theo thứ tự:

`Nghiệp vụ → Tính năng → Chức năng/thao tác → Kết quả hoặc dữ liệu được tạo/cập nhật`.

---

## 2. Tổng quan hệ thống

### 2.1. Bối cảnh nghiệp vụ

Đây là web đặt lịch khám cho **phòng khám tư nhỏ**. Bệnh nhân tìm bác sĩ theo chuyên khoa, xem giờ còn trống rồi đặt lịch. Bác sĩ quản lý lịch làm việc và xem trong ngày có những bệnh nhân nào. Admin/lễ tân quản lý chung.

Có ba nhóm người dùng, mỗi nhóm cần một thứ khác nhau:

1. **Bệnh nhân:** muốn tìm đúng bác sĩ, chọn được giờ hợp với mình và theo dõi lịch đã đặt.
2. **Bác sĩ:** cần báo giờ nào khám được, giờ nào nghỉ, và biết hôm nay tiếp những ai.
3. **Admin/Lễ tân:** giữ thông tin bác sĩ, chuyên khoa, theo dõi lịch cả phòng khám, và xác nhận hoặc hủy lịch giúp bệnh nhân khi họ gọi điện đổi lịch.

Cho nên web này không chỉ có màn hình chọn ngày giờ. Nó phải lo được ba việc: **bác sĩ rảnh lúc nào**, **bệnh nhân muốn đặt lúc nào**, và **phòng khám xử lý lịch đó ra sao** (xác nhận, hủy, tiếp bệnh nhân, khám xong, thống kê).

### 2.2. Mục tiêu nghiệp vụ

| Mã | Mục tiêu | Giá trị mang lại |
|---|---|---|
| GO-01 | Bệnh nhân tự tìm được bác sĩ theo chuyên khoa và hồ sơ | Đỡ phải gọi hỏi hoặc tra bằng tay |
| GO-02 | Cho xem giờ trống theo ngày | Bệnh nhân chọn đúng giờ bác sĩ thật sự nhận được |
| GO-03 | Đặt, xem, hủy lịch hẹn | Lịch hẹn nằm hết một chỗ |
| GO-04 | Bác sĩ tự chỉnh giờ làm và giờ nghỉ | Không bị đặt vào lúc bác sĩ không khám được |
| GO-05 | Bác sĩ theo dõi bệnh nhân trong ngày và đánh dấu đã khám | Tiện cho công việc hằng ngày |
| GO-06 | Admin/lễ tân quản lý dữ liệu và xử lý lịch hẹn | Có người lo khi phát sinh chuyện |
| GO-07 | Lấy đánh giá sau khi khám | Biết bệnh nhân thấy thế nào |
| GO-08 | AI gợi ý chuyên khoa từ triệu chứng | Giúp bệnh nhân biết nên tìm bác sĩ nào, không thay cho chẩn đoán |
| GO-09 | Thống kê lịch hẹn và bác sĩ được đặt nhiều | Phòng khám nắm được tình hình |

### 2.3. Phạm vi chức năng

#### Trong phạm vi đề bài

- Đăng ký, đăng nhập và quản lý hồ sơ bệnh nhân.
- Tìm bác sĩ theo chuyên khoa; xem hồ sơ bác sĩ, kinh nghiệm và đánh giá.
- Xem lịch trống theo ngày dưới dạng lịch.
- Đặt lịch bằng luồng chọn bác sĩ → chọn khung giờ trống → xác nhận.
- Xem lịch hẹn sắp tới/đã qua và trạng thái; hủy lịch theo giới hạn thời gian tối thiểu.
- Đánh giá bác sĩ sau khi khám xong bằng điểm đánh giá và bình luận.
- Gợi ý chuyên khoa từ triệu chứng viết bằng tiếng Việt (dùng AI), phải ghi rõ đây không phải chẩn đoán y khoa.
- Bác sĩ đăng nhập, xem lịch theo tuần/tháng, thiết lập giờ làm việc, chặn giờ nghỉ đột xuất, xem bệnh nhân trong ngày và đánh dấu lịch đã khám xong.
- Admin/lễ tân CRUD bác sĩ, CRUD chuyên khoa, xem/lọc lịch hẹn, xác nhận hoặc hủy lịch hộ bệnh nhân và xem thống kê.

Mình làm thêm hai thứ đề không yêu cầu: bệnh nhân được đăng nhập bằng Google, và đặt lịch nhanh không cần tài khoản (làm sau cùng, nếu còn thời gian).

#### Thang điểm theo đề bài

| Vai trò | Điểm |
|---|---|
| Bệnh nhân (gồm cả gợi ý chuyên khoa bằng AI) | 4.5 |
| Bác sĩ | 3.5 |
| Admin/Lễ tân | 2 |

#### Ngoài phạm vi được xác định trong đề bài

Mấy thứ dưới đây **đề không nhắc tới**, nên không tính là bắt buộc:

- Thanh toán trực tuyến, thu phí khám, hoàn tiền.
- Kê đơn thuốc, quản lý bệnh án điện tử, kết quả xét nghiệm hoặc hồ sơ điều trị.
- Video call/tư vấn khám từ xa.
- Quản lý kho thuốc, thiết bị, bảo hiểm y tế.
- Đặt lịch nhiều cơ sở/chi nhánh.
- Tích hợp SMS, email, Zalo hoặc thông báo đẩy.
- Chấm công, tính lương bác sĩ.
- Quản lý hàng đợi tại quầy hoặc số thứ tự khám.
- Đăng nhập bằng OTP, xác thực hai lớp (MFA), nhật ký thao tác (audit log).
- Vai trò dược sĩ, thu ngân.

Chỉ làm thêm khi có yêu cầu mới, hoặc còn dư thời gian và muốn mở rộng.

### 2.4. Bối cảnh công nghệ theo đề bài

| Thành phần | Công nghệ được nêu |
|---|---|
| Backend | NodeJS, ExpressJS, Prisma, PostgreSQL |
| Frontend | HTML, CSS, JavaScript, ReactJS và thư viện liên quan |
| Kiến trúc | RESTful API |
| Đóng gói/triển khai | Docker, triển khai Cloud (ví dụ Render, Vercel, ...) |

Đây là công nghệ để làm, còn nghiệp vụ ở các phần sau thì không phụ thuộc vào nó.

---

## 3. Stakeholder và vai trò liên quan

### 3.1. Danh sách stakeholder

| Stakeholder | Phân loại | Mối quan tâm / mục tiêu | Trách nhiệm hoặc tương tác với hệ thống |
|---|---|---|---|
| Bệnh nhân (Patient) | Người dùng trực tiếp | Tìm được bác sĩ phù hợp, đặt đúng giờ, theo dõi và quản lý lịch của bản thân | Đăng ký/đăng nhập, quản lý hồ sơ, tìm bác sĩ, đặt/xem/hủy lịch, đánh giá bác sĩ, dùng gợi ý chuyên khoa AI |
| Bác sĩ (Doctor) | Người dùng trực tiếp | Chủ động quản lý thời gian khám và biết bệnh nhân cần tiếp nhận | Đăng nhập, thiết lập lịch làm việc, chặn giờ nghỉ, xem lịch và danh sách bệnh nhân trong ngày, đánh dấu đã khám xong |
| Admin/Lễ tân (Administrator/Receptionist) | Người dùng vận hành | Duy trì dữ liệu chính xác, điều phối lịch hẹn và hỗ trợ bệnh nhân | Quản lý bác sĩ/chuyên khoa, giám sát và lọc lịch, xác nhận/hủy lịch hộ, xem thống kê |
| Chủ phòng khám/Quản lý phòng khám | Stakeholder quản lý gián tiếp | Theo dõi năng suất và tình hình hoạt động của phòng khám | Quan tâm đến thống kê lịch hẹn, mức độ được đặt của bác sĩ; đề bài chưa xác định đây là một tài khoản riêng |
| Người làm và vận hành web | Stakeholder kỹ thuật | Hệ thống hoạt động ổn định, bảo mật và dữ liệu nhất quán | Phát triển, triển khai, giám sát, bảo trì và hỗ trợ xử lý lỗi |
| Dịch vụ/mô hình AI | Thành phần/dịch vụ bên ngoài, nếu dùng API AI | Nhận mô tả triệu chứng và trả về chuyên khoa gợi ý | Hỗ trợ gợi ý chuyên khoa; backend gọi API của một dịch vụ AI có sẵn |
| Google | Dịch vụ bên ngoài | Xác nhận người đăng nhập đúng là chủ email | Bệnh nhân đăng nhập bằng tài khoản Google (OAuth2) |

### 3.2. Ranh giới quyền hạn theo vai trò

| Nhóm dữ liệu/thao tác | Bệnh nhân | Bác sĩ | Admin/Lễ tân |
|---|---|---|---|
| Hồ sơ cá nhân bệnh nhân | Xem/sửa hồ sơ của mình | Xem họ tên, thông tin liên hệ của bệnh nhân đặt lịch với mình | Xem họ tên, thông tin liên hệ để gọi cho bệnh nhân, không sửa hồ sơ |
| Hồ sơ bác sĩ | Xem hồ sơ công khai | Xem thông tin của mình ở trang hồ sơ công khai, muốn sửa thì nhờ Admin/Lễ tân | CRUD toàn bộ bác sĩ |
| Chuyên khoa | Xem/dùng để tìm kiếm | — | CRUD chuyên khoa |
| Lịch làm việc bác sĩ | Xem giờ trống | Thiết lập lịch của mình | Xem lịch để sắp xếp, không sửa thay bác sĩ |
| Lịch hẹn | Xem lịch của mình, hủy theo điều kiện | Xem lịch liên quan đến mình, cập nhật đã khám xong | Xem toàn hệ thống, lọc, xác nhận/hủy hộ |
| Đánh giá | Tạo đánh giá sau khi khám xong | Xem đánh giá trên hồ sơ (nếu được hiển thị) | Không quản lý, không xóa đánh giá |
| Thống kê | — | — | Xem thống kê được nêu trong đề bài |

API nào cũng phải kiểm tra quyền ở backend, ẩn nút trên giao diện thôi là chưa đủ. Bệnh nhân không được xem lịch của người khác, bác sĩ chỉ làm việc với lịch của mình, admin/lễ tân thì quản lý được toàn bộ trong quyền được cấp.

Đề gộp Admin với Lễ tân làm một, nên dùng chung một role, không tách quyền.

---

## 4. Các đối tượng nghiệp vụ cốt lõi

Phần này liệt kê các đối tượng chính để dễ hình dung hệ thống chạy ra sao, chưa phải thiết kế database.

| Đối tượng | Ý nghĩa nghiệp vụ | Thông tin chính dự kiến |
|---|---|---|
| Account | Tài khoản cho phép người dùng đăng nhập | Email, mật khẩu đã băm (tài khoản Google thì không có), mã tài khoản Google, vai trò, trạng thái tài khoản, refresh token |
| Patient Profile | Hồ sơ bệnh nhân | Họ tên, số điện thoại, ngày sinh và thông tin liên kết tài khoản |
| Doctor Profile | Hồ sơ bác sĩ | Thông tin bác sĩ, chuyên khoa, kinh nghiệm, thông tin hiển thị và đánh giá tổng hợp |
| Specialty | Chuyên khoa | Tên, mô tả, trạng thái hiển thị |
| Working Schedule | Quy tắc/khung giờ làm việc của bác sĩ | Ngày trong tuần, giờ bắt đầu/kết thúc, thời lượng mỗi slot (ví dụ 30 phút) |
| Blocked Time | Khoảng giờ bác sĩ chặn khi nghỉ đột xuất | Bác sĩ, ngày, giờ bắt đầu/kết thúc, lý do (tùy chọn) |
| Availability Slot | Một khung giờ có thể được đặt | Bác sĩ, ngày, giờ bắt đầu/kết thúc, trạng thái còn trống/đã được đặt/bị chặn |
| Appointment | Lịch hẹn giữa bệnh nhân và bác sĩ | Bệnh nhân, bác sĩ, thời gian khám, trạng thái, thời điểm tạo, lý do khác hẹn, dấu cần thu phí khám lại và thông tin xử lý. Lịch đặt nhanh thì lưu họ tên, số điện thoại, mã đặt lịch thay cho tài khoản |
| Review/Rating | Đánh giá sau khám | Bệnh nhân, bác sĩ, lịch hẹn liên quan, điểm đánh giá và bình luận |
| Symptom Input | Nội dung triệu chứng bệnh nhân nhập | Văn bản mô tả triệu chứng; dữ liệu nhạy cảm nên không lưu vào database |
| Specialty Recommendation | Kết quả gợi ý chuyên khoa | Chuyên khoa gợi ý, nội dung giải thích/phản hồi và disclaimer |

### 4.1. Quan hệ nghiệp vụ cơ bản

- Một **chuyên khoa** có nhiều **bác sĩ**.
- Một **bác sĩ** có hồ sơ, lịch làm việc, các giờ đã khóa và nhiều lịch hẹn.
- Một **bệnh nhân** có một hồ sơ, đặt được nhiều lịch.
- Một **lịch hẹn** là của một bệnh nhân với một bác sĩ vào một giờ cụ thể.
- Lịch nào **đã khám xong** thì bệnh nhân mới đánh giá được.
- Bệnh nhân mô tả triệu chứng thì nhận lại gợi ý chuyên khoa. Gợi ý này chỉ để tìm bác sĩ, không phải chẩn đoán và cũng không tự đặt lịch.

---

## 5. Bản đồ nghiệp vụ tổng thể

Chia hệ thống ra thì có năm mảng:

| Miền nghiệp vụ | Mục tiêu | Vai trò chính | Tính năng liên quan |
|---|---|---|---|
| A. Quản lý danh tính và hồ sơ | Xác định người dùng và thông tin cần thiết để đặt khám | Bệnh nhân, Bác sĩ, Admin | Đăng ký/đăng nhập, quản lý hồ sơ, quản lý tài khoản/role |
| B. Khám phá bác sĩ và định hướng chuyên khoa | Giúp bệnh nhân tìm đúng bác sĩ để đặt khám | Bệnh nhân, AI | Tìm bác sĩ, danh mục chuyên khoa, hồ sơ bác sĩ, gợi ý chuyên khoa AI |
| C. Quản lý nguồn cung lịch khám | Xác định khi nào bác sĩ có thể nhận bệnh nhân | Bác sĩ | Thiết lập lịch làm việc, tạo slot, chặn giờ |
| D. Điều phối và thực hiện lịch hẹn | Kết nối bệnh nhân với bác sĩ ở một khung giờ hợp lệ | Bệnh nhân, Bác sĩ, Admin/Lễ tân | Xem lịch trống, đặt lịch, quản lý lịch của tôi, quản trị lịch hẹn, hoàn tất buổi khám |
| E. Phản hồi và quản trị hoạt động | Thu thập đánh giá và theo dõi hiệu quả vận hành | Bệnh nhân, Admin/Lễ tân, Quản lý | Đánh giá bác sĩ, thống kê lịch hẹn |

### 5.1. Chuỗi nghiệp vụ ở mức hệ thống

```mermaid
flowchart TD
    A[Admin tạo chuyên khoa và hồ sơ bác sĩ] --> B[Bác sĩ thiết lập lịch làm việc]
    B --> C[Hệ thống xác định các khung giờ có thể đặt]
    C --> D[Bệnh nhân tìm bác sĩ / chuyên khoa]
    D --> E[Bệnh nhân xem hồ sơ và lịch trống]
    E --> F[Bệnh nhân chọn slot và xác nhận đặt]
    F --> G[Hệ thống tạo lịch hẹn và cập nhật trạng thái slot]
    G --> H[Bệnh nhân và bác sĩ theo dõi lịch hẹn]
    H --> I[Bác sĩ tiếp nhận và đánh dấu đã khám xong]
    I --> J[Bệnh nhân đánh giá bác sĩ]
    G --> K[Admin/Lễ tân giám sát, xác nhận hoặc hủy khi cần]
    K --> H
    G --> L[Thống kê hoạt động lịch hẹn]
    I --> L
```

Đây là luồng chung. Bệnh nhân đặt xong là lịch được xác nhận luôn, không phải chờ Admin/Lễ tân duyệt.

---

## 6. Phân tích chi tiết các nghiệp vụ và chuỗi tính năng

### NV-01 — Quản lý tài khoản và hồ sơ bệnh nhân

**Mục tiêu:** Bệnh nhân có tài khoản và thông tin liên hệ đúng để đặt lịch.

**Tác nhân chính:** Bệnh nhân.

**Tính năng và chức năng:**

`NV-01 → F-01 Quản lý tài khoản → Đăng ký / Đăng nhập / Đăng nhập bằng Google / Đăng xuất`

`NV-01 → F-02 Quản lý hồ sơ bệnh nhân → Xem hồ sơ / Cập nhật họ tên / Cập nhật số điện thoại / Cập nhật ngày sinh`

**Luồng chính:**

1. Bệnh nhân vào trang đăng ký.
2. Điền thông tin vào form.
3. Hệ thống kiểm tra đã điền đủ chưa và tài khoản có bị trùng không.
4. Tạo tài khoản với vai trò bệnh nhân.
5. Bệnh nhân đăng nhập.
6. Vào hồ sơ để xem, sửa họ tên, số điện thoại, ngày sinh khi cần.
7. Hệ thống lưu lại và hiện thông tin mới.

**Đăng nhập bằng Google:**

1. Bệnh nhân bấm “Đăng nhập bằng Google” và chọn tài khoản.
2. Google trả về một token, backend kiểm tra token đó.
3. Lần đầu thì tạo tài khoản bệnh nhân, lấy họ tên và email từ Google.
4. Hệ thống cấp JWT như đăng nhập thường.
5. Google không đưa số điện thoại và ngày sinh, nên phải điền thêm trước khi đặt lịch.

Email đã đăng ký bằng mật khẩu thì không tự gộp, hệ thống báo đăng nhập bằng mật khẩu. Bác sĩ và Admin/Lễ tân không dùng cách này.

**Đăng nhập của nhân viên:** Bác sĩ và Admin/Lễ tân vào trang riêng `/staff/login`, không có nút Google và nút đăng ký. Trang chủ là của khách và bệnh nhân nên không gắn link tới đó. Vẫn chung một web, chỉ khác đường dẫn. Đăng nhập sai trang thì bị từ chối.

**Kết quả:** Bệnh nhân đăng nhập được, hồ sơ có đủ thông tin đề yêu cầu.

**Trường hợp lỗi:** sai thông tin đăng nhập; tài khoản đã có; hồ sơ thiếu hoặc nhập sai định dạng; hết phiên đăng nhập; đăng nhập Google bị hủy hoặc lỗi.

**Theo đề:** đăng ký/đăng nhập, xem và sửa hồ sơ gồm họ tên, số điện thoại, ngày sinh.

---

### NV-02 — Khám phá bác sĩ và chuyên khoa

**Mục tiêu:** Bệnh nhân tìm được bác sĩ hợp dựa vào chuyên khoa và hồ sơ.

**Tác nhân chính:** Bệnh nhân.

**Tính năng và chức năng:**

`NV-02 → F-03 Khám phá bác sĩ → Xem danh sách chuyên khoa / Lọc bác sĩ theo chuyên khoa / Xem danh sách bác sĩ`

`NV-02 → F-04 Hồ sơ bác sĩ → Xem kinh nghiệm / Xem chuyên khoa / Xem đánh giá`

**Luồng chính:**

1. Bệnh nhân mở danh sách chuyên khoa.
2. Chọn một chuyên khoa, ví dụ Nội, Nhi hoặc Da liễu.
3. Hệ thống hiện các bác sĩ thuộc khoa đó.
4. Bệnh nhân bấm vào một bác sĩ.
5. Hệ thống hiện hồ sơ, có kinh nghiệm và đánh giá.
6. Từ đây bệnh nhân xem giờ trống và đặt lịch.

**Kết quả:** Bệnh nhân tìm được bác sĩ muốn xem hoặc muốn khám.

**Trường hợp lỗi:** chuyên khoa chưa có bác sĩ; bác sĩ đã ngừng làm hoặc không nhận lịch; hồ sơ thiếu thông tin.

**Theo đề:** tìm bác sĩ theo chuyên khoa, xem hồ sơ gồm kinh nghiệm và đánh giá.

---

### NV-03 — Gợi ý chuyên khoa từ triệu chứng bằng AI

**Mục tiêu:** Giúp bệnh nhân chưa biết nên khám khoa nào.

**Tác nhân chính:** Bệnh nhân. **Tác nhân hỗ trợ:** Dịch vụ/mô hình AI.

**Tính năng và chức năng:**

`NV-03 → F-05 Gợi ý chuyên khoa AI → Nhập mô tả triệu chứng bằng tiếng Việt / Gửi mô tả / Nhận chuyên khoa gợi ý / Hiển thị disclaimer / Chuyển sang danh sách bác sĩ theo chuyên khoa`

**Luồng chính:**

1. Bệnh nhân mở phần gợi ý chuyên khoa.
2. Gõ triệu chứng bằng tiếng Việt như nói chuyện bình thường, ví dụ: “tôi hay đau đầu và mất ngủ”.
3. Hệ thống gửi nội dung đó cho AI.
4. AI trả về một hoặc vài chuyên khoa có vẻ phù hợp.
5. Hệ thống hiện kết quả kèm cảnh báo rõ: đây **không phải chẩn đoán y khoa**, chỉ là gợi ý để tìm bác sĩ.
6. Bệnh nhân bấm vào chuyên khoa được gợi ý để xem bác sĩ.

**Kết quả:** Vài chuyên khoa để tham khảo, có tìm bác sĩ tiếp hay không là do bệnh nhân.

**Mấy điều phải giữ cho an toàn:**

- Không viết kết quả theo kiểu kết luận bệnh.
- Không nói bệnh nhân đang bị bệnh gì.
- Không tự đặt lịch hay chỉ cách điều trị từ kết quả AI.
- AI chỉ gợi ý những khoa phòng khám đang có, để bấm vào là có bác sĩ.
- Cảnh báo phải hiện ngay chỗ có kết quả, không để riêng ở trang giới thiệu.
- Chỉ hỏi những gì cần và không lưu lại triệu chứng.

**Theo đề:** AI gợi ý chuyên khoa từ triệu chứng tiếng Việt và phải ghi rõ không phải chẩn đoán y khoa.

---

### NV-04 — Bác sĩ thiết lập và quản lý lịch làm việc

**Mục tiêu:** Bác sĩ cho biết những giờ nào có thể nhận khám.

**Tác nhân chính:** Bác sĩ.

**Tính năng và chức năng:**

`NV-04 → F-06 Quản lý lịch làm việc → Xem lịch tuần/tháng / Thiết lập ngày làm việc / Thiết lập giờ bắt đầu-kết thúc / Thiết lập thời lượng slot`

`NV-04 → F-07 Quản lý giờ nghỉ → Chặn một khung giờ / Chặn giờ nghỉ đột xuất / Xem các khung giờ đã chặn / Mở lại giờ đã chặn`

**Luồng thiết lập lịch định kỳ:**

1. Bác sĩ đăng nhập.
2. Mở lịch làm việc theo tuần hoặc tháng.
3. Chọn ngày làm, ví dụ Thứ 2 đến Thứ 6.
4. Chọn giờ làm, ví dụ 08:00–17:00.
5. Chọn mỗi ca bao lâu, ví dụ 30 phút.
6. Hệ thống dựa vào đó tạo hoặc cập nhật các ca có thể đặt.
7. Bệnh nhân tra cứu sẽ thấy các ca còn trống.

**Luồng chặn giờ nghỉ:**

1. Bác sĩ mở lịch của mình.
2. Chọn ngày và khung giờ muốn nghỉ.
3. Bấm khóa giờ.
4. Hệ thống cập nhật lại khung giờ đó.
5. Giờ đã khóa không còn hiện là giờ trống cho bệnh nhân đặt.
6. Không nghỉ nữa thì mở lại, bệnh nhân đặt được giờ đó như cũ.

**Kết quả:** Lịch làm và giờ nghỉ được cập nhật, hệ thống dựa vào đó để biết ca nào đặt được.

**Trường hợp lỗi:** khóa đúng giờ đã có người đặt; giờ kết thúc nhỏ hơn giờ bắt đầu; khung giờ không chia hết cho độ dài ca; sửa lịch tuần làm ảnh hưởng ngày đã có người đặt.

Không cho khóa giờ đã có người đặt. Hệ thống báo giờ đó đang có lịch, bác sĩ nhờ lễ tân gọi bệnh nhân và hủy hộ, hủy xong mới khóa được. Không tự chuyển lịch.

Một ngày có thể chia nhiều khung (sáng, chiều) để nghỉ trưa, các khung không được chồng nhau. Đổi giờ làm hay độ dài ca thì mọi lịch sắp tới phải khớp đúng một ca trong lịch mới mới cho lưu. Tính ca trống thì so cả khoảng giờ chồng nhau, không chỉ giờ bắt đầu.

**Theo đề:** bác sĩ xem lịch tuần/tháng, cài giờ làm (ví dụ Thứ 2–6, 8h–17h, mỗi slot 30 phút) và khóa giờ khi nghỉ đột xuất.

---

### NV-05 — Bệnh nhân xem lịch trống của bác sĩ

**Mục tiêu:** Bệnh nhân chỉ thấy những giờ bác sĩ thật sự nhận được.

**Tác nhân chính:** Bệnh nhân. **Tác nhân dữ liệu:** Lịch làm việc, lịch hẹn và giờ bị chặn của bác sĩ.

**Tính năng và chức năng:**

`NV-05 → F-08 Tra cứu lịch trống → Chọn bác sĩ / Chọn ngày / Xem calendar / Xem các slot còn trống`

**Luồng chính:**

1. Bệnh nhân chọn bác sĩ từ danh sách tìm kiếm hoặc trang hồ sơ.
2. Mở lịch khám.
3. Chọn ngày muốn khám.
4. Hệ thống xét lịch làm việc, giờ đã khóa và các lịch đã có người đặt.
5. Hiện ra những ca còn trống.
6. Bệnh nhân chọn một ca rồi qua bước đặt lịch.

**Kết quả:** Danh sách ca trống của bác sĩ trong ngày đó.

Ca trống hay không phải tính từ một nguồn dữ liệu duy nhất. Ca đã có người đặt, ca bác sĩ đã khóa và ca đã qua giờ thì không được hiện ra.

---

### NV-06 — Bệnh nhân đặt lịch khám

**Mục tiêu:** Bệnh nhân đặt được lịch với bác sĩ vào một giờ còn trống.

**Tác nhân chính:** Bệnh nhân. **Tác nhân hỗ trợ:** Hệ thống đặt lịch.

**Tính năng và chức năng:**

`NV-06 → F-09 Đặt lịch khám → Chọn bác sĩ → Chọn ngày → Chọn slot trống → Xem thông tin xác nhận → Xác nhận đặt lịch`

`NV-06 → F-22 Đặt lịch nhanh (làm thêm) → Chọn ca trống → Nhập họ tên, số điện thoại → Nhận mã đặt lịch → Tra cứu / Hủy bằng mã`

**Tiền điều kiện:**

- Bệnh nhân đã đăng nhập.
- Hồ sơ đã có đủ thông tin đề yêu cầu.
- Bác sĩ đang nhận lịch.
- Ca được chọn vẫn còn trống lúc hệ thống ghi lịch.

**Luồng chính:**

1. Bệnh nhân chọn bác sĩ.
2. Chọn ngày khám.
3. Hệ thống tải các ca còn trống.
4. Bệnh nhân chọn một ca.
5. Hệ thống hiện lại bác sĩ, ngày, giờ và thông tin bệnh nhân để kiểm tra.
6. Bệnh nhân bấm xác nhận đặt.
7. Backend kiểm tra lại lần nữa, phòng khi ca đó vừa bị người khác đặt hoặc bác sĩ vừa khóa.
8. Nếu vẫn trống thì tạo lịch hẹn và đánh dấu ca đó đã có người.
9. Báo kết quả, lịch mới hiện trong danh sách của bệnh nhân.

**Luồng thay thế/ngoại lệ:**

- **Ca vừa bị người khác đặt:** không tạo lịch trùng, báo ca đã hết và mời chọn ca khác.
- **Bác sĩ khóa ca trước khi bấm xác nhận:** không tạo lịch.
- **Chưa đăng nhập:** bắt đăng nhập rồi mới đặt được.
- **Dữ liệu sai hoặc lưu bị lỗi:** không báo thành công, giữ dữ liệu đúng như cũ để bệnh nhân thử lại.

**Kết quả:** Có một lịch hẹn mới. Bệnh nhân, bác sĩ, Admin/Lễ tân xem được theo quyền của mình.

Bước kiểm tra ca trống và bước tạo lịch phải đi liền một lượt (dùng transaction, khóa hoặc ràng buộc trong database) để hai người không đặt trùng một ca. Chỉ kiểm tra ở frontend là không đủ.

Ràng buộc không trùng chỉ chặn được hai lịch đụng nhau, không chặn được một lịch đụng giờ khóa vừa lưu cùng lúc. Nên đặt lịch, khóa giờ và đổi giờ làm đều khóa dòng bác sĩ ở đầu transaction rồi mới kiểm tra và ghi.

Đặt xong là lịch ở trạng thái “đã xác nhận” luôn, ca đó bị khóa ngay lúc đó. Làm vậy được vì phòng khám chia ca cố định, bệnh nhân chỉ chọn được ca còn trống.

Trong database, ràng buộc không trùng (bác sĩ, giờ bắt đầu) chỉ xét lịch còn giữ ca (chưa hủy, chưa khám sớm), nếu không thì ca đã trống sẽ không đặt lại được.

**Đặt lịch nhanh (làm thêm nếu còn thời gian):**

1. Người chưa đăng nhập chọn bác sĩ và ca còn trống.
2. Nhập họ tên, số điện thoại.
3. Hệ thống kiểm tra ca và số điện thoại, tạo lịch đã xác nhận.
4. Hiện mã đặt lịch ngẫu nhiên để giữ lại.
5. Muốn xem hoặc hủy thì nhập số điện thoại kèm mã. Thời hạn hủy vẫn là 2 tiếng.

Mỗi số điện thoại chỉ giữ 1 lịch đặt nhanh sắp tới, mỗi ca vẫn 1 người. Nhập sai mã nhiều lần thì chặn tạm. Lịch đặt nhanh không gắn vào tài khoản và không đánh giá được. Số điện thoại không được xác minh nên vẫn có thể bị đặt ảo, lễ tân hủy tay.

---

### NV-07 — Bệnh nhân theo dõi và hủy lịch hẹn

**Mục tiêu:** Bệnh nhân tự xem và quản lý lịch của mình.

**Tác nhân chính:** Bệnh nhân.

**Tính năng và chức năng:**

`NV-07 → F-10 Quản lý lịch hẹn của tôi → Xem lịch sắp tới / Xem lịch đã qua / Xem trạng thái lịch`

`NV-07 → F-11 Hủy lịch hẹn → Chọn lịch / Kiểm tra thời hạn hủy / Xác nhận hủy`

**Luồng xem lịch:**

1. Bệnh nhân đăng nhập, mở “Lịch hẹn của tôi”.
2. Hệ thống lấy các lịch của đúng người đó.
3. Chia ra lịch sắp tới và lịch đã qua.
4. Bấm vào từng lịch để xem chi tiết và trạng thái.

**Luồng hủy lịch:**

1. Bệnh nhân chọn lịch muốn hủy.
2. Hệ thống xem trạng thái lịch và còn bao lâu nữa đến giờ khám.
3. So với thời hạn hủy tối thiểu.
4. Còn kịp thì bệnh nhân bấm xác nhận hủy.
5. Lịch chuyển sang đã hủy, ca đó được mở lại theo quy định.
6. Lịch này không còn tính là lịch sắp tới nữa.

**Thời hạn hủy:** Đề ghi phải hủy trước giờ khám một khoảng tối thiểu, **ví dụ 2 tiếng**. Mình lấy luôn 2 tiếng và để cấu hình được. Thời hạn này chỉ áp dụng cho bệnh nhân, lễ tân hủy hộ thì không bị giới hạn.

**Không hủy được khi:** lịch đã khám xong hoặc đã hủy; đã quá hạn hủy; lịch không phải của mình.

Hủy hợp lệ thì ca đó mở lại cho người khác, miễn là vẫn nằm trong giờ làm và bác sĩ không khóa. Việc mở lại ca phải làm cùng lúc với việc cập nhật lịch.

---

### NV-08 — Admin/Lễ tân quản lý lịch hẹn toàn hệ thống

**Mục tiêu:** Nhân viên theo dõi lịch và hỗ trợ sắp xếp, kể cả khi bệnh nhân gọi điện đổi hoặc hủy.

**Tác nhân chính:** Admin/Lễ tân.

**Tính năng và chức năng:**

`NV-08 → F-12 Quản trị lịch hẹn → Xem toàn bộ lịch / Lọc theo bác sĩ / Lọc theo ngày / Lọc theo trạng thái`

`NV-08 → F-13 Hỗ trợ xử lý lịch hẹn → Xác nhận lịch hộ / Hủy lịch hộ / Ghi nhận thao tác của nhân viên`

**Luồng chính:**

1. Admin/Lễ tân đăng nhập.
2. Vào trang quản lý lịch hẹn.
3. Xem toàn bộ lịch.
4. Lọc theo bác sĩ, ngày hoặc trạng thái.
5. Có bệnh nhân gọi tới thì tìm lịch của họ.
6. Xác nhận hoặc hủy giúp theo yêu cầu, trong quyền được phép.
7. Hệ thống cập nhật lại lịch.

**Kết quả:** Lịch của cả phòng khám được theo dõi và sửa ở một chỗ.

Nên lưu lại ai xác nhận hay hủy và làm lúc nào, sau này có khiếu nại hay nhầm lẫn thì còn tra được.

Không sửa thẳng ngày giờ. Đổi lịch là hủy lịch cũ rồi đặt lịch mới: lễ tân hủy hộ, bệnh nhân tự đặt lại trên web. Vậy là đúng phạm vi đề (chỉ xác nhận hoặc hủy hộ), còn thời gian thì làm thêm chức năng lễ tân đặt hộ.

Lịch đã tự xác nhận, nên “xác nhận hộ” dùng để ghi nhận bệnh nhân sẽ đến: lễ tân gọi nhắc lịch rồi bấm xác nhận (lưu ai bấm, lúc nào, trạng thái lịch vẫn giữ nguyên).

---

### NV-09 — Bác sĩ theo dõi lịch và hoàn tất buổi khám

**Mục tiêu:** Bác sĩ biết lịch của mình, hôm nay khám ai, khám xong thì đánh dấu.

**Tác nhân chính:** Bác sĩ.

**Tính năng và chức năng:**

`NV-09 → F-14 Lịch làm việc của bác sĩ → Xem lịch tuần/tháng / Xem lịch trong ngày`

`NV-09 → F-15 Danh sách bệnh nhân trong ngày → Xem danh sách / Xem thông tin liên hệ`

`NV-09 → F-16 Hoàn tất lịch khám → Mở lịch hẹn / Đánh dấu đã khám xong / Đánh dấu khác hẹn và ghi lý do`

**Luồng chính:**

1. Bác sĩ đăng nhập.
2. Xem lịch theo tuần, tháng hoặc trong ngày.
3. Hệ thống hiện danh sách bệnh nhân đặt lịch hôm đó.
4. Bác sĩ xem thông tin liên hệ khi cần.
5. Khám xong thì mở lịch của bệnh nhân đó.
6. Bấm “đã khám xong”.
7. Hệ thống đổi trạng thái lịch.
8. Lịch đã khám xong thì bệnh nhân mới đánh giá được.

**Không làm được khi:** lịch không phải của mình; lịch đã hủy; lịch đã đánh dấu xong rồi.

Bệnh nhân không đến đúng ngày hẹn, hoặc đến khác ngày (sớm hay muộn), thì bác sĩ chọn “khác hẹn” và ghi lý do. Chỉ xét ngày, không xét giờ: đến đúng ngày trong giờ làm việc là đúng hẹn. Đến khám khác ngày thì đóng tiền khám lại tại quầy, hệ thống chỉ ghi dấu cần thu, không thanh toán online. Khám xong thì chuyển sang “đã khám xong”, lý do và dấu thu phí vẫn giữ. Nếu khám sớm hơn ngày hẹn thì ca ở ngày hẹn cũ được mở lại.

---

### NV-10 — Bệnh nhân đánh giá bác sĩ sau khi khám

**Mục tiêu:** Bệnh nhân nói lại cảm nhận sau khi khám.

**Tác nhân chính:** Bệnh nhân.

**Tính năng và chức năng:**

`NV-10 → F-17 Đánh giá bác sĩ → Kiểm tra lịch đã khám xong / Chọn điểm rating / Nhập bình luận / Gửi đánh giá`

**Luồng chính:**

1. Bệnh nhân mở một lịch đã qua.
2. Hệ thống kiểm tra lịch đó đã khám xong chưa.
3. Bệnh nhân chọn điểm.
4. Viết bình luận (không bắt buộc).
5. Gửi.
6. Hệ thống lưu đánh giá theo bác sĩ và lịch hẹn đó.
7. Đánh giá có thể hiện trên hồ sơ bác sĩ.

**Điều kiện:** đề yêu cầu khám xong mới được đánh giá.

Mỗi lịch hẹn chỉ đánh giá một lần, tránh một lần khám mà chấm nhiều lần.

Chấm 1–5 sao, bình luận không bắt buộc. Gửi rồi thì không sửa, không xóa.

---

### NV-11 — Admin/Lễ tân quản lý dữ liệu bác sĩ và chuyên khoa

**Mục tiêu:** Thông tin bác sĩ và chuyên khoa được thêm, sửa, giữ ở một nơi.

**Tác nhân chính:** Admin/Lễ tân.

**Tính năng và chức năng:**

`NV-11 → F-18 Quản lý bác sĩ → Xem danh sách / Xem giờ làm của bác sĩ / Thêm bác sĩ / Cập nhật thông tin / Xóa hoặc ngừng hoạt động bác sĩ / Hiện lại bác sĩ đã ngừng`

`NV-11 → F-19 Quản lý chuyên khoa → Xem danh sách / Thêm chuyên khoa / Cập nhật chuyên khoa / Xóa hoặc ngừng hoạt động chuyên khoa / Hiện lại chuyên khoa đã ngừng`

**Luồng quản lý bác sĩ:**

1. Admin/Lễ tân mở danh sách bác sĩ.
2. Bấm thêm mới hoặc chọn bác sĩ cần sửa.
3. Nhập thông tin hồ sơ và chuyên khoa.
4. Hệ thống kiểm tra dữ liệu.
5. Lưu lại, bệnh nhân thấy thông tin mới.

Bác sĩ không tự đăng ký. Khi thêm bác sĩ thì Admin/Lễ tân tạo luôn tài khoản với mật khẩu ban đầu và đưa trực tiếp cho bác sĩ. Còn tài khoản Admin/Lễ tân thì tạo sẵn bằng seed data.

**Luồng quản lý chuyên khoa:**

1. Admin/Lễ tân mở danh sách chuyên khoa.
2. Thêm mới hoặc sửa.
3. Hệ thống lưu lại.
4. Danh sách này dùng để lọc bác sĩ và gắn vào hồ sơ bác sĩ.

**Lưu ý:** Đề yêu cầu CRUD cả bác sĩ lẫn chuyên khoa. Nhưng nếu đã có lịch hẹn mà xóa hẳn thì dữ liệu cũ bị đứt liên kết.

Bác sĩ đã có lịch hẹn thì chỉ ẩn (ngừng hoạt động), chưa có lịch nào mới xóa hẳn. Nếu còn lịch sắp tới thì phải hủy hết rồi mới ẩn được. Chuyên khoa đang có bác sĩ cũng chỉ ẩn. Cả hai đã ẩn thì hiện lại được.

---

### NV-12 — Thống kê hoạt động phòng khám

**Mục tiêu:** Cho Admin/Lễ tân xem số liệu chung về việc đặt lịch.

**Tác nhân chính:** Admin/Lễ tân. **Người hưởng lợi:** Quản lý phòng khám.

**Tính năng và chức năng:**

`NV-12 → F-20 Thống kê lịch hẹn → Tính số lịch hẹn theo ngày / Hiển thị số liệu`

`NV-12 → F-21 Thống kê bác sĩ → Tổng hợp số lượt đặt theo bác sĩ / Xếp hạng bác sĩ được đặt nhiều nhất`

**Luồng chính:**

1. Admin/Lễ tân mở trang thống kê.
2. Hệ thống lấy dữ liệu lịch hẹn theo ngày hoặc khoảng thời gian đã chọn (nếu có lọc).
3. Đếm số lịch mỗi ngày.
4. Đếm số lượt đặt của từng bác sĩ.
5. Hiện số liệu ra cho nhân viên và quản lý xem.

**Theo đề:** thống kê số lịch hẹn/ngày và bác sĩ được đặt nhiều nhất.

Số lịch hẹn mỗi ngày đếm theo ngày khám, không tính lịch đã hủy. Bác sĩ được đặt nhiều nhất cũng đếm các lịch chưa hủy (gồm cả đã khám xong).

---

## 7. Danh mục tính năng tổng hợp

Bảng này gom lại các tính năng ở trên. Có tính năng dùng cho nhiều nghiệp vụ.

| Mã tính năng | Tên tính năng | Nhóm sử dụng | Các chức năng chính | Nghiệp vụ liên quan |
|---|---|---|---|---|
| F-01 | Quản lý tài khoản | Bệnh nhân; các vai trò hệ thống | Đăng ký, đăng nhập (mật khẩu hoặc Google), đăng xuất, xác thực vai trò | NV-01 |
| F-02 | Quản lý hồ sơ bệnh nhân | Bệnh nhân | Xem/sửa họ tên, số điện thoại, ngày sinh | NV-01 |
| F-03 | Khám phá bác sĩ | Bệnh nhân | Xem chuyên khoa, lọc bác sĩ, xem danh sách bác sĩ | NV-02 |
| F-04 | Hồ sơ bác sĩ | Bệnh nhân | Xem chuyên khoa, kinh nghiệm, đánh giá | NV-02 |
| F-05 | Gợi ý chuyên khoa AI | Bệnh nhân; AI | Nhập triệu chứng, lấy gợi ý, hiển thị disclaimer, đi đến danh sách bác sĩ | NV-03 |
| F-06 | Quản lý lịch làm việc | Bác sĩ | Xem tuần/tháng, thiết lập ngày và giờ làm việc, thiết lập độ dài slot | NV-04 |
| F-07 | Quản lý giờ nghỉ | Bác sĩ | Chặn giờ, xem các giờ đã chặn, mở lại | NV-04 |
| F-08 | Tra cứu lịch trống | Bệnh nhân | Chọn bác sĩ/ngày, xem calendar và slot còn trống | NV-05 |
| F-09 | Đặt lịch khám | Bệnh nhân | Chọn bác sĩ, ngày, slot; xem tóm tắt; xác nhận | NV-06 |
| F-10 | Quản lý lịch hẹn của tôi | Bệnh nhân | Xem lịch sắp tới, lịch đã qua và trạng thái | NV-07 |
| F-11 | Hủy lịch hẹn | Bệnh nhân | Kiểm tra điều kiện thời gian, xác nhận hủy | NV-07 |
| F-12 | Quản trị lịch hẹn | Admin/Lễ tân | Xem toàn bộ lịch, lọc theo bác sĩ/ngày/trạng thái | NV-08 |
| F-13 | Hỗ trợ xử lý lịch hẹn | Admin/Lễ tân | Xác nhận hoặc hủy lịch hộ bệnh nhân | NV-08 |
| F-14 | Lịch làm việc của bác sĩ | Bác sĩ | Xem lịch tuần/tháng/ngày | NV-09 |
| F-15 | Danh sách bệnh nhân trong ngày | Bác sĩ | Xem danh sách đặt lịch và thông tin liên hệ | NV-09 |
| F-16 | Hoàn tất lịch khám | Bác sĩ | Đánh dấu đã khám xong hoặc khác hẹn | NV-09 |
| F-17 | Đánh giá bác sĩ | Bệnh nhân | Rating, comment sau khi khám xong | NV-10 |
| F-18 | Quản lý bác sĩ | Admin/Lễ tân | CRUD hồ sơ bác sĩ và thông tin chuyên khoa liên quan, ẩn/hiện lại, xem giờ làm của bác sĩ | NV-11 |
| F-19 | Quản lý chuyên khoa | Admin/Lễ tân | CRUD chuyên khoa, ẩn/hiện lại | NV-11 |
| F-20 | Thống kê lịch hẹn | Admin/Lễ tân | Thống kê số lịch hẹn/ngày | NV-12 |
| F-21 | Thống kê bác sĩ | Admin/Lễ tân | Tổng hợp, xác định bác sĩ được đặt nhiều nhất | NV-12 |
| F-22 | Đặt lịch nhanh (làm thêm) | Người chưa đăng nhập | Đặt bằng họ tên và số điện thoại, tra cứu và hủy bằng mã | NV-06 |

### 7.1. Phân rã một cấp chức năng mẫu

Ví dụ với tính năng **F-09 — Đặt lịch khám**:

```text
F-09 Đặt lịch khám
├── F-09.1 Chọn bác sĩ
├── F-09.2 Chọn ngày khám
├── F-09.3 Tải danh sách slot còn trống
├── F-09.4 Chọn slot
├── F-09.5 Xem thông tin xác nhận
├── F-09.6 Kiểm tra lại tính khả dụng của slot
├── F-09.7 Xác nhận tạo lịch hẹn
└── F-09.8 Hiển thị kết quả đặt lịch
```

Ví dụ với tính năng **F-06 — Quản lý lịch làm việc**:

```text
F-06 Quản lý lịch làm việc
├── F-06.1 Xem lịch theo tuần
├── F-06.2 Xem lịch theo tháng
├── F-06.3 Chọn ngày làm việc
├── F-06.4 Thiết lập giờ bắt đầu
├── F-06.5 Thiết lập giờ kết thúc
├── F-06.6 Thiết lập thời lượng mỗi slot
└── F-06.7 Lưu cấu hình lịch làm việc
```

---

## 8. Ma trận liên kết nghiệp vụ → tính năng → chức năng

Bảng này để dò lại xem nghiệp vụ nào cũng đã có chức năng tương ứng, sau này làm xong thì kiểm tra theo đây.

| Nghiệp vụ | Chuỗi tính năng | Chức năng/thao tác tiêu biểu | Đầu ra nghiệp vụ |
|---|---|---|---|
| NV-01 Quản lý tài khoản/hồ sơ | F-01 → F-02 | Đăng ký → Đăng nhập (mật khẩu hoặc Google) → Xem hồ sơ → Sửa họ tên/SĐT/ngày sinh | Tài khoản và hồ sơ bệnh nhân |
| NV-02 Tìm bác sĩ | F-03 → F-04 | Xem chuyên khoa → Lọc bác sĩ → Chọn bác sĩ → Xem kinh nghiệm/đánh giá | Bệnh nhân xác định được bác sĩ phù hợp |
| NV-03 Gợi ý chuyên khoa AI | F-05 → F-03 → F-04 | Nhập triệu chứng → Nhận gợi ý → Đọc disclaimer → Chọn chuyên khoa → Xem bác sĩ | Bệnh nhân có hướng tìm bác sĩ để tham khảo |
| NV-04 Thiết lập lịch bác sĩ | F-06 → F-07 | Cấu hình ngày/giờ/slot → Lưu lịch → Chặn giờ nghỉ | Nguồn giờ khám khả dụng của bác sĩ |
| NV-05 Xem lịch trống | F-08 | Chọn bác sĩ → Chọn ngày → Xem calendar → Xem slot trống | Danh sách slot còn khả dụng |
| NV-06 Đặt lịch khám | F-08 → F-09 hoặc F-22 | Chọn slot → Xem tóm tắt → Kiểm tra lại slot → Xác nhận | Lịch hẹn được tạo |
| NV-07 Theo dõi/hủy lịch | F-10 → F-11 | Xem lịch sắp tới/đã qua → Xem trạng thái → Kiểm tra hạn → Hủy lịch | Lịch hẹn được quản lý đúng trạng thái |
| NV-08 Admin điều phối lịch | F-12 → F-13 | Xem toàn bộ lịch → Lọc → Chọn lịch → Xác nhận/hủy hộ | Dữ liệu lịch hẹn được nhân viên xử lý |
| NV-09 Bác sĩ thực hiện lịch | F-14 → F-15 → F-16 | Xem lịch → Xem bệnh nhân trong ngày → Đánh dấu khám xong hoặc khác hẹn | Lịch hẹn được hoàn tất |
| NV-10 Đánh giá | F-17 → F-04 | Chọn lịch đã xong → Nhập rating/comment → Gửi → Hiển thị trong hồ sơ | Đánh giá gắn với lần khám |
| NV-11 Quản lý danh mục | F-19 → F-18 | CRUD chuyên khoa → CRUD bác sĩ → Cập nhật dữ liệu hiển thị | Danh mục và hồ sơ bác sĩ được duy trì |
| NV-12 Thống kê | F-20 → F-21 | Chọn phạm vi → Tổng hợp lịch/ngày → Tổng hợp lượt đặt/bác sĩ | Số liệu hỗ trợ vận hành |

### 8.1. Các chuỗi nghiệp vụ đầu-cuối quan trọng

**Chuỗi A — Từ quản trị dữ liệu đến bệnh nhân đặt được lịch**

`F-19 Quản lý chuyên khoa → F-18 Quản lý bác sĩ → F-06 Bác sĩ thiết lập lịch → F-07 Chặn giờ nghỉ → F-08 Tra cứu lịch trống → F-09 Đặt lịch khám`.

Tại sao đi theo thứ tự này: chưa có chuyên khoa, bác sĩ thì bệnh nhân không có gì để tìm; bác sĩ chưa cài lịch thì không có giờ trống; giờ nghỉ và lịch đã đặt không khớp thì sẽ hiện nhầm ca.

**Chuỗi B — Bệnh nhân tự đặt và theo dõi lịch**

`F-01 Đăng nhập → F-02 Hồ sơ → F-03 Tìm bác sĩ → F-04 Xem hồ sơ → F-08 Xem lịch trống → F-09 Đặt lịch → F-10 Xem lịch của tôi → F-11 Hủy lịch (nếu cần)`.

Đây là đường đi chính của bệnh nhân trên web.

**Chuỗi C — Từ lịch hẹn đến hoàn tất và phản hồi**

`F-09 Đặt lịch → F-12 Admin giám sát (nếu cần) → F-14 Bác sĩ xem lịch → F-15 Xem bệnh nhân trong ngày → F-16 Đánh dấu đã khám xong → F-17 Bệnh nhân đánh giá`.

Đặt lịch chưa phải là xong, phải khám rồi đánh dấu hoàn tất thì mới đánh giá được.

**Chuỗi D — Nhân viên hỗ trợ lịch hẹn**

`F-12 Xem toàn bộ lịch → Lọc theo bác sĩ/ngày/trạng thái → F-13 Xác nhận hoặc hủy hộ → F-10/F-14 Các bên xem trạng thái cập nhật`.

Dành cho trường hợp bệnh nhân gọi tới phòng khám thay vì tự làm trên web.

**Chuỗi E — Định hướng khi bệnh nhân chưa biết chuyên khoa**

`F-05 Nhập triệu chứng → AI gợi ý chuyên khoa + disclaimer → F-03 Xem bác sĩ theo chuyên khoa → F-04 Xem hồ sơ → F-08/F-09 Đặt lịch`.

AI chỉ giúp bước tìm khoa, chọn bác sĩ và đặt lịch vẫn là bệnh nhân tự quyết.

---

## 9. Trạng thái và vòng đời lịch hẹn

Đề có nói lịch hẹn có trạng thái, bệnh nhân xem lịch sắp tới/đã qua, Admin/Lễ tân xác nhận hoặc hủy, bác sĩ đánh dấu đã khám xong. Nhưng đề **không liệt kê đủ tên trạng thái và cách chuyển**.

### 9.1. Các trạng thái

| Trạng thái | Ý nghĩa | Sự kiện có thể dẫn đến trạng thái |
|---|---|---|
| Confirmed / Đã xác nhận | Lịch hẹn có hiệu lực | Bệnh nhân đặt lịch thành công, hệ thống tự xác nhận |
| Cancelled / Đã hủy | Lịch hẹn không còn hiệu lực | Bệnh nhân hủy hợp lệ hoặc Admin/Lễ tân hủy |
| OffSchedule / Khác hẹn | Không đến đúng ngày hẹn | Bác sĩ chọn và ghi lý do |
| Completed / Đã khám xong | Buổi khám đã hoàn tất | Bác sĩ đánh dấu đã khám xong |

Đặt là tự xác nhận nên không có trạng thái chờ duyệt. Tên trạng thái để tiếng Anh hay tiếng Việt cũng được.

### 9.2. Sơ đồ vòng đời

```mermaid
stateDiagram-v2
    [*] --> Confirmed: Đặt lịch thành công
    Confirmed --> Cancelled: Bệnh nhân hủy hợp lệ / Admin hủy
    Confirmed --> Completed: Bác sĩ đánh dấu đã khám xong
    Confirmed --> OffSchedule: Không đến đúng ngày hẹn
    OffSchedule --> Completed: Bác sĩ khám xong
    OffSchedule --> [*]
    Cancelled --> [*]
    Completed --> [*]
```

Không nên cho đổi từ `Cancelled` sang `Completed` hay ngược lại, để trạng thái không bị đổi lung tung.

### 9.3. Phân biệt trạng thái với nhóm hiển thị

- **Sắp tới/Đã qua** chỉ là cách chia theo thời gian, không phải trạng thái.
- **Đã xác nhận/Đã hủy/Khác hẹn/Đã khám xong** mới là trạng thái của lịch.
- Lịch đã qua giờ mà bác sĩ chưa đánh dấu thì vẫn chưa tính là `Completed`.

---

## 10. Quy tắc nghiệp vụ tổng hợp

| Mã | Quy tắc |
|---|---|
| BR-01 | Bệnh nhân cần đăng nhập để thực hiện các thao tác đặt và quản lý lịch cá nhân, trừ đặt lịch nhanh |
| BR-02 | Hồ sơ bệnh nhân tối thiểu cần các trường họ tên, số điện thoại, ngày sinh |
| BR-03 | Bệnh nhân tìm bác sĩ thông qua chuyên khoa |
| BR-04 | Hồ sơ bác sĩ cần cung cấp ít nhất thông tin kinh nghiệm và đánh giá để bệnh nhân tham khảo |
| BR-05 | Slot khả dụng là khung giờ thuộc lịch làm việc, chưa bị chặn, chưa có người đặt và chưa qua giờ hiện tại |
| BR-06 | Thời lượng slot cấu hình được, mặc định 30 phút |
| BR-07 | Bác sĩ có thể chặn khung giờ khi nghỉ đột xuất |
| BR-08 | Khi đặt lịch, backend phải xác minh slot vẫn còn khả dụng tại thời điểm ghi nhận |
| BR-09 | Bệnh nhân chỉ được hủy trước giờ khám ít nhất 2 tiếng |
| BR-10 | Admin/Lễ tân có thể xem toàn bộ lịch và lọc theo bác sĩ/ngày/trạng thái |
| BR-11 | Admin/Lễ tân có thể xác nhận hoặc hủy lịch hộ bệnh nhân |
| BR-12 | Bác sĩ chỉ đánh dấu lịch thuộc phạm vi mình phụ trách là đã khám xong |
| BR-13 | Bệnh nhân chỉ đánh giá sau khi lịch hẹn đã được đánh dấu đã khám xong |
| BR-14 | Đánh giá gồm rating và comment |
| BR-15 | Kết quả AI chỉ gợi ý chuyên khoa, không được trình bày như chẩn đoán y khoa |
| BR-16 | Thống kê phải có số lịch hẹn theo ngày và bác sĩ được đặt nhiều nhất |
| BR-17 | Thống kê đếm theo ngày khám, không tính lịch đã hủy |
| BR-18 | Chỉ bệnh nhân được tự đăng ký; tài khoản bác sĩ do Admin/Lễ tân tạo |
| BR-19 | Lịch được tự động xác nhận khi đặt; slot bị khóa ngay và chỉ mở lại khi lịch bị hủy hoặc đã khám sớm hơn ngày hẹn |
| BR-20 | Không đến đúng ngày hẹn thì chuyển “khác hẹn” và ghi lý do; khám khác ngày thì thu thêm phí tại quầy; không xét giờ |
| BR-21 | Chỉ bệnh nhân được đăng nhập bằng Google; email đã đăng ký bằng mật khẩu thì vẫn đăng nhập bằng mật khẩu |
| BR-22 | Đặt lịch nhanh chỉ cần họ tên, số điện thoại; xem và hủy phải có số điện thoại kèm mã đặt lịch; mỗi số chỉ giữ 1 lịch sắp tới |
| BR-23 | Bệnh nhân và nhân viên đăng nhập ở hai trang riêng; đăng nhập sai trang thì bị từ chối |

---

## 11. Ngoại lệ và tình huống cần kiểm soát

| Tình huống | Rủi ro | Cách xử lý |
|---|---|---|
| Hai bệnh nhân cùng chọn một slot | Đặt trùng lịch | Backend kiểm tra lại, không để một ca có hai lịch |
| Bác sĩ chặn giờ sau khi slot đã có lịch | Lịch hẹn đụng giờ nghỉ | Cảnh báo, xử lý xong lịch đó mới cho chặn |
| Bệnh nhân hủy sát giờ khám | Sai quy định hủy | Backend kiểm tra thời hạn, báo rõ vì sao không hủy được |
| Admin/Lễ tân hủy lịch hộ | Bệnh nhân, bác sĩ không biết lịch đã đổi | Trạng thái cập nhật chung một chỗ, sau này có thể thêm thông báo |
| Bác sĩ hoặc chuyên khoa bị xóa nhưng đã có lịch cũ | Mất liên kết lịch sử | Đã có lịch thì ẩn, không xóa hẳn |
| Bác sĩ đánh dấu nhầm lịch đã khám xong | Đánh giá được mở sai lúc | Chỉ đúng bác sĩ mới đánh dấu được, hỏi lại trước khi lưu |
| Bệnh nhân gửi đánh giá nhiều lần | Điểm đánh giá bị sai | Mỗi lịch chỉ một đánh giá |
| AI trả về kết quả rỗng hoặc không phù hợp | Bệnh nhân hiểu sai hoặc không biết tìm đâu | Báo là chưa đủ thông tin để gợi ý, cho tự chọn chuyên khoa |
| AI hoặc dịch vụ ngoài bị lỗi | Không gợi ý được | Vẫn tìm bác sĩ bình thường, chỉ báo lỗi nhẹ nhàng |
| Thông tin liên hệ bệnh nhân bị truy cập sai quyền | Lộ dữ liệu cá nhân | API kiểm tra quyền, ai được xem mới cho xem |
| Đăng nhập Google bằng email đã đăng ký mật khẩu | Ai đó đăng ký trước bằng email người khác rồi vẫn vào được tài khoản | Không tự gộp, báo đăng nhập bằng mật khẩu |
| Đặt nhanh bằng số điện thoại bịa | Ca bị giữ mà không ai đến | Kiểm tra định dạng số, mỗi số 1 lịch sắp tới, lễ tân hủy được |
| Dò mã đặt lịch | Người lạ xem hoặc hủy lịch | Mã ngẫu nhiên, nhập sai nhiều lần thì chặn tạm |

---

## 12. Yêu cầu phi chức năng và chất lượng hệ thống

Đề không đưa con số cụ thể nào, mình để ý mấy điểm này cho chắc.

| Nhóm | Yêu cầu/định hướng |
|---|---|
| Bảo mật và phân quyền | Mật khẩu phải băm trước khi lưu; đăng nhập và quyền kiểm tra ở backend, token của Google cũng vậy; không ai xem được dữ liệu ngoài quyền của mình |
| Bảo vệ dữ liệu cá nhân | Họ tên, số điện thoại, ngày sinh, triệu chứng là dữ liệu riêng tư; chỉ lấy và hiện khi thật sự cần |
| Toàn vẹn dữ liệu | Không đặt trùng ca; lịch hẹn và ca khám phải khớp nhau; sửa bác sĩ, chuyên khoa không làm đứt dữ liệu cũ |
| Tính sẵn sàng | AI có lỗi thì tìm bác sĩ và đặt lịch vẫn chạy |
| Khả dụng | Đặt lịch ít bước, dễ hiểu; lịch tuần/tháng dễ nhìn; tên trạng thái rõ ràng |
| Khả năng tương thích | Chạy được trên các trình duyệt và cỡ màn hình mà đồ án nhắm tới |
| Khả năng bảo trì | REST API viết rõ ràng, chia module theo nghiệp vụ; truy cập dữ liệu qua Prisma |
| Triển khai | Đóng gói bằng Docker, deploy lên cloud như đề yêu cầu |
| Truy vết | Nên lưu lại các thao tác quan trọng như xác nhận, hủy lịch và đánh dấu khám xong |

---

## 13. Mấy chỗ đề không nói rõ

Đề không nói mấy chỗ này nên mình tự chọn cách làm:

| Mã | Câu hỏi | Vì sao quan trọng | Mình làm |
|---|---|---|---|
| Q-01 | Lịch sau khi bệnh nhân đặt được tự động xác nhận hay cần Admin/Lễ tân duyệt? | Quyết định trạng thái, màn hình và luồng xử lý | Tự động xác nhận, khóa slot ngay khi đặt |
| Q-02 | Phải hủy trước ít nhất bao lâu? Có đúng 2 tiếng không? | Quyết định khi nào được hủy | Cho cấu hình được, mặc định 2 giờ |
| Q-03 | Bệnh nhân được đổi lịch hay phải hủy rồi đặt lại? | Ảnh hưởng nghiệp vụ và API | Bản đầu chỉ cần hủy rồi đặt lại, vì đề không yêu cầu đổi lịch |
| Q-04 | Lịch làm việc lặp theo tuần hay cài riêng từng ngày? | Ảnh hưởng cách lưu lịch và tạo ca | Làm lịch theo tuần, cộng thêm khóa giờ theo ngày |
| Q-05 | Bác sĩ có được khóa ca đã có người đặt không? | Tránh đụng lịch | Không cho, phải xử lý lịch đó trước |
| Q-06 | Một bác sĩ có thể thuộc nhiều chuyên khoa không? | Ảnh hưởng database và bộ lọc | Bản đầu mỗi bác sĩ một khoa, giống sản phẩm – category ở CSC Shop (đề ví chuyên khoa như category) |
| Q-07 | Chấm theo thang mấy điểm? Có bắt buộc viết bình luận không? | Ảnh hưởng giao diện và validate | Thang 1–5, bình luận không bắt buộc |
| Q-08 | Mỗi lịch đánh giá một lần hay nhiều lần? | Tránh đánh giá trùng | Một lần |
| Q-09 | “Bác sĩ được đặt nhiều nhất” tính lịch đã tạo, đã xác nhận hay đã khám xong? | Để con số thống kê có nghĩa | Tính mọi lịch chưa hủy, ghi rõ cách tính trên trang |
| Q-10 | Admin và Lễ tân là một role hay hai? | Ảnh hưởng phân quyền và trang quản trị | Dùng chung một role như đề |
| Q-11 | Đặt, hủy, xác nhận xong có cần gửi thông báo không? Gửi qua đâu? | Phải tích hợp thêm bên ngoài | Đề không yêu cầu, hiện kết quả trên web là đủ |
| Q-12 | AI gọi API ngoài hay tự viết logic? Có lưu triệu chứng không? | Ảnh hưởng chi phí, bảo mật, deploy | Backend gọi API AI có sẵn (ví dụ Gemini hoặc Claude), key để trong .env; chỉ gửi triệu chứng và danh sách chuyên khoa, không lưu triệu chứng |
| Q-13 | Bệnh nhân không đến hoặc đến khác ngày hẹn thì sao? | Ảnh hưởng thống kê và trạng thái lịch | Có trạng thái “khác hẹn”, chỉ xét ngày |
| Q-14 | Bác sĩ nghỉ làm thì các lịch đã đặt sau đó xử lý sao? | Tránh lịch không có người khám | Xử lý hết lịch sắp tới rồi mới cho ngừng |
| Q-15 | Đăng nhập bằng cách nào? | Ảnh hưởng bảo mật và database | Dùng JWT (access token ngắn hạn, refresh token lưu database), bệnh nhân có thêm đăng nhập Google |
| Q-16 | Chưa có tài khoản thì đặt được không? | Ảnh hưởng database và bảo mật | Làm thêm đặt lịch nhanh, xem và hủy bằng mã; đăng ký, đăng nhập vẫn giữ theo đề |
| Q-17 | Nhân viên có đăng nhập chung chỗ với bệnh nhân không? | Ảnh hưởng giao diện và API đăng nhập | Tách riêng ở `/staff/login`, vẫn chung một web |

---

## 14. Gợi ý phân chia module để triển khai

Backend và frontend có thể chia module như bảng dưới. Đây là gợi ý, không bắt buộc đặt thư mục y vậy.

| Module | Phạm vi | Tính năng chính |
|---|---|---|
| Authentication & Authorization | Đăng nhập và quyền | F-01 và kiểm soát quyền cho các module khác |
| Patient | Hồ sơ và hành trình bệnh nhân | F-02, F-08, F-09, F-10, F-11, F-17 |
| Doctor | Hồ sơ và vận hành bác sĩ | F-04, F-06, F-07, F-14, F-15, F-16 |
| Specialty | Danh mục chuyên khoa | F-03, F-19 |
| Appointment | Vòng đời lịch hẹn | F-09, F-10, F-11, F-12, F-13, F-16, F-22 |
| Review | Đánh giá sau khám | F-17 |
| AI Recommendation | Gợi ý chuyên khoa | F-05 |
| Admin & Analytics | Quản trị và báo cáo | F-12, F-13, F-18, F-19, F-20, F-21 |

**Lưu ý khi thiết kế:** Một tính năng có thể xuất hiện ở nhiều màn hình, cho nhiều vai trò. Ví dụ lịch hẹn thuộc module Appointment nhưng bệnh nhân, bác sĩ, Admin/Lễ tân đều thấy, mỗi người một phạm vi. Đừng tạo ba bộ dữ liệu lịch riêng cho ba vai trò.

---

## 15. Thứ tự làm

Nên làm phần dữ liệu trước rồi mới tới giao diện, theo thứ tự phụ thuộc:

1. **Nền tảng:** Account, role, hồ sơ bệnh nhân, CRUD chuyên khoa và bác sĩ.
2. **Nguồn lịch:** Lịch làm việc bác sĩ, sinh/tra cứu slot, chặn giờ.
3. **Luồng cốt lõi:** Đặt lịch, kiểm tra trùng, danh sách lịch của bệnh nhân, quản trị lịch.
4. **Vận hành khám:** Lịch bác sĩ, danh sách bệnh nhân trong ngày, đánh dấu đã khám xong.
5. **Sau khám và quản trị:** Đánh giá, thống kê lịch hẹn và bác sĩ.
6. **Tính năng hỗ trợ nâng cao:** Gợi ý chuyên khoa AI và xử lý các trường hợp lỗi/ngoại lệ.
7. **Làm thêm nếu còn thời gian:** đặt lịch nhanh không cần tài khoản (F-22).

Nếu không đủ thời gian, ưu tiên làm và test cho chạy được chuỗi **cài giờ khám → xem ca trống → đặt lịch → bác sĩ đánh dấu xong → bệnh nhân đánh giá**, rồi mới lo giao diện phụ và tích hợp bên ngoài.

Gợi ý AI làm sau cùng, nhưng nó nằm trong điểm phần Bệnh nhân nên không bỏ được.

---

## 16. Tiêu chí nghiệm thu nghiệp vụ ở mức tổng quan

Danh sách này dùng để tự kiểm tra làm xong chưa, rút ra từ phạm vi của đề.

- [ ] Bệnh nhân đăng ký, đăng nhập được, xem và sửa đúng họ tên, số điện thoại, ngày sinh.
- [ ] Bệnh nhân đăng nhập được bằng Google, lần đầu phải bổ sung số điện thoại và ngày sinh rồi mới đặt lịch.
- [ ] (Làm thêm) Đặt nhanh được, xem và hủy chỉ được khi đúng cả số điện thoại và mã.
- [ ] Bệnh nhân tìm bác sĩ theo chuyên khoa, xem được hồ sơ, kinh nghiệm, đánh giá.
- [ ] Bác sĩ đăng nhập được bằng tài khoản Admin/Lễ tân tạo.
- [ ] Nhân viên chỉ đăng nhập được ở `/staff/login`, bệnh nhân chỉ đăng nhập được ở trang của bệnh nhân.
- [ ] Bác sĩ cài được giờ làm, độ dài ca và xem lịch theo tuần/tháng.
- [ ] Bác sĩ khóa được giờ nghỉ, giờ đã khóa không đặt mới được, mở lại thì đặt được.
- [ ] Bệnh nhân xem được giờ trống theo ngày của bác sĩ.
- [ ] Bệnh nhân đặt được ca còn trống, không đặt trùng được.
- [ ] Bệnh nhân xem được lịch sắp tới, lịch đã qua và trạng thái từng lịch.
- [ ] Quá hạn thì bệnh nhân không hủy được.
- [ ] Admin/Lễ tân xem được toàn bộ lịch, lọc theo bác sĩ, ngày, trạng thái.
- [ ] Admin/Lễ tân xác nhận, hủy lịch hộ được đúng quyền.
- [ ] Bác sĩ xem được bệnh nhân trong ngày và thông tin liên hệ.
- [ ] Bác sĩ đánh dấu được đã khám xong.
- [ ] Bác sĩ đánh dấu được khác hẹn và ghi lý do, khám xong lý do vẫn còn.
- [ ] Chỉ lịch đã khám xong mới đánh giá được.
- [ ] Admin/Lễ tân thêm, sửa, xóa (hoặc cho ngừng, hiện lại) bác sĩ và chuyên khoa đúng quy định.
- [ ] Trang thống kê hiện số lịch mỗi ngày và bác sĩ được đặt nhiều nhất, ghi rõ cách tính.
- [ ] AI gợi ý được chuyên khoa và lúc nào cũng hiện dòng không phải chẩn đoán y khoa.
- [ ] API có kiểm tra đăng nhập, phân quyền và đúng chủ dữ liệu.

---

## 17. Kết luận

Nói gọn thì đề tài này là làm hệ thống sắp xếp lịch khám cho một phòng khám tư nhỏ. Các tính năng nối với nhau chứ không đứng riêng:

- **Admin/Lễ tân chuẩn bị dữ liệu** bác sĩ và chuyên khoa.
- **Bác sĩ cho biết giờ nhận khám** qua lịch làm việc và giờ khóa.
- **Bệnh nhân tìm và đặt lịch** theo chuyên khoa, hồ sơ bác sĩ và ca còn trống.
- **Admin/Lễ tân hỗ trợ** khi cần xác nhận hay hủy.
- **Bác sĩ khám xong** thì cập nhật trạng thái.
- **Bệnh nhân đánh giá**, đánh giá đó hiện lại trên hồ sơ bác sĩ.
- **Admin/Lễ tân xem thống kê** để nắm tình hình.
- **AI chỉ giúp chọn chuyên khoa**, không thay bác sĩ quyết định chuyện y khoa.

Vì vậy lúc thiết kế nên lấy **lịch hẹn (Appointment)** làm trung tâm, còn lịch làm việc, ca trống, trạng thái, đánh giá và thống kê đều phải khớp với nó. Những chỗ đề không nói rõ thì xem mục 13.

---

## Phụ lục A — Danh sách mã nghiệp vụ và tính năng

| Nghiệp vụ | Tên nghiệp vụ | Tính năng gắn với nghiệp vụ |
|---|---|---|
| NV-01 | Quản lý tài khoản và hồ sơ bệnh nhân | F-01, F-02 |
| NV-02 | Khám phá bác sĩ và chuyên khoa | F-03, F-04 |
| NV-03 | Gợi ý chuyên khoa từ triệu chứng bằng AI | F-05, F-03, F-04 |
| NV-04 | Bác sĩ thiết lập và quản lý lịch làm việc | F-06, F-07 |
| NV-05 | Bệnh nhân xem lịch trống | F-08 |
| NV-06 | Bệnh nhân đặt lịch khám | F-08, F-09, F-22 |
| NV-07 | Bệnh nhân theo dõi và hủy lịch | F-10, F-11 |
| NV-08 | Admin/Lễ tân quản lý lịch hẹn toàn hệ thống | F-12, F-13 |
| NV-09 | Bác sĩ theo dõi lịch và hoàn tất buổi khám | F-14, F-15, F-16 |
| NV-10 | Bệnh nhân đánh giá bác sĩ sau khám | F-17, F-04 |
| NV-11 | Admin/Lễ tân quản lý bác sĩ và chuyên khoa | F-18, F-19 |
| NV-12 | Thống kê hoạt động phòng khám | F-20, F-21 |

## Phụ lục B — Phạm vi cần giữ đúng theo đề bài

1. Người dùng chính là bệnh nhân, bác sĩ và Admin/Lễ tân.
2. Bệnh nhân tìm bác sĩ theo chuyên khoa, xem giờ trống theo ngày, đặt lịch theo thứ tự chọn bác sĩ → chọn ca → xác nhận.
3. Bệnh nhân xem và hủy lịch (trong thời hạn cho phép), khám xong thì đánh giá.
4. AI chỉ gợi ý chuyên khoa và phải ghi rõ không phải chẩn đoán.
5. Bác sĩ quản lý giờ làm, khóa giờ nghỉ, xem bệnh nhân trong ngày, đánh dấu đã khám xong.
6. Admin/Lễ tân CRUD bác sĩ, chuyên khoa, xem và lọc lịch, xác nhận hoặc hủy hộ, xem thống kê.
7. Không tự làm thêm bệnh án, thanh toán, kê đơn hay khám online khi chưa có yêu cầu.
