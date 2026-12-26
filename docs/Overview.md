# OVERVIEW — HỆ THỐNG ĐẶT LỊCH KHÁM BỆNH

> **Mục đích tài liệu:** Phân tích nghiệp vụ từ đề bài, xác định các bên liên quan, phân rã nghiệp vụ thành tính năng/chức năng và mô tả cách các chức năng liên kết thành luồng xử lý đầu-cuối. Tài liệu này có thể dùng làm nền tảng để xây dựng yêu cầu, use case, user story, sơ đồ luồng nghiệp vụ, thiết kế dữ liệu và API.
>
> **Nguồn yêu cầu gốc:** Tài liệu *ĐỀ TÀI 1 — Hệ Thống Đặt Lịch Khám Bệnh* (3 trang), thuộc đồ án tốt nghiệp Lập trình Full-stack JavaScript của Trung tâm Tin học – Trường ĐH KHTN TP.HCM.

## 1. Quy ước đọc tài liệu

Để tránh nhầm lẫn giữa yêu cầu có trong đề bài và phần phân tích mở rộng, tài liệu sử dụng ba nhãn:

- **[Yêu cầu đề bài]**: Nội dung được nêu trực tiếp trong tài liệu đề tài.
- **[Đề xuất phân tích]**: Quy tắc hoặc chức năng được suy ra để các luồng nghiệp vụ vận hành nhất quán. Đây là đề xuất thiết kế, không mặc định là yêu cầu bắt buộc của giảng viên.
- **[Cần xác nhận]**: Vấn đề đề bài chưa quy định rõ; nhóm cần thống nhất trước khi chốt phạm vi hoặc triển khai.

Các thuật ngữ **nghiệp vụ**, **tính năng** và **chức năng** được phân biệt như sau:

- **Nghiệp vụ (Business Process):** Một quy trình có mục tiêu thực tế, có tác nhân khởi tạo và kết quả đầu ra. Ví dụ: bệnh nhân đặt được một lịch khám hợp lệ.
- **Tính năng (Feature):** Một nhóm khả năng của hệ thống phục vụ một hoặc nhiều bước trong nghiệp vụ. Ví dụ: Quản lý lịch hẹn.
- **Chức năng (Function):** Một thao tác hoặc hành vi cụ thể bên trong tính năng. Ví dụ: chọn ngày khám, tải danh sách giờ trống, xác nhận đặt lịch.

Cách biểu diễn xuyên suốt tài liệu:

`Nghiệp vụ → Tính năng → Chức năng/thao tác → Kết quả hoặc dữ liệu được tạo/cập nhật`.

---

## 2. Tổng quan hệ thống

### 2.1. Bối cảnh nghiệp vụ

**[Yêu cầu đề bài]** Hệ thống là nền tảng đặt lịch khám dành cho **phòng khám tư nhân quy mô nhỏ**. Bệnh nhân có thể tìm bác sĩ theo chuyên khoa, xem lịch còn trống và đặt lịch khám. Bác sĩ quản lý lịch làm việc, xem danh sách bệnh nhân trong ngày. Admin/lễ tân quản lý thông tin và hoạt động đặt lịch trên toàn hệ thống.

Hệ thống giải quyết bài toán điều phối lịch khám giữa ba nhóm người dùng chính:

1. **Bệnh nhân:** Cần tìm đúng bác sĩ/chuyên khoa, chọn được thời gian phù hợp và theo dõi lịch hẹn.
2. **Bác sĩ:** Cần công bố thời gian có thể khám, quản lý các khoảng thời gian nghỉ và nắm danh sách bệnh nhân cần tiếp nhận.
3. **Admin/Lễ tân:** Cần duy trì dữ liệu bác sĩ/chuyên khoa, theo dõi lịch hẹn toàn phòng khám và xác nhận hoặc hủy lịch hộ khi bệnh nhân gọi điện đổi lịch.

Do đó, hệ thống không chỉ là một màn hình chọn ngày giờ. Đây là một quy trình quản lý **nguồn cung lịch khám (lịch làm việc của bác sĩ)**, **nhu cầu khám (yêu cầu đặt lịch của bệnh nhân)** và **vận hành phòng khám (xác nhận, hủy, tiếp nhận, hoàn tất, thống kê)**.

### 2.2. Mục tiêu nghiệp vụ

| Mã | Mục tiêu | Giá trị mang lại |
|---|---|---|
| GO-01 | Cho phép bệnh nhân tự tìm bác sĩ theo chuyên khoa và thông tin hồ sơ | Giảm thao tác hỏi/tra cứu thủ công |
| GO-02 | Công khai lịch trống theo ngày | Giúp bệnh nhân chọn thời gian dựa trên khả năng tiếp nhận thực tế |
| GO-03 | Hỗ trợ đặt, xem và hủy lịch hẹn | Tập trung vòng đời lịch hẹn trên một hệ thống |
| GO-04 | Cho phép bác sĩ tự quản lý thời gian làm việc và thời gian nghỉ | Hạn chế nhận lịch vào thời điểm bác sĩ không thể khám |
| GO-05 | Hỗ trợ bác sĩ theo dõi bệnh nhân trong ngày và cập nhật kết quả buổi hẹn | Phục vụ công việc tiếp nhận và vận hành hằng ngày |
| GO-06 | Cho phép admin/lễ tân quản lý dữ liệu và can thiệp vào lịch hẹn | Hỗ trợ xử lý các tình huống phát sinh tại phòng khám |
| GO-07 | Thu thập đánh giá sau khám | Cung cấp phản hồi về trải nghiệm khám bệnh |
| GO-08 | Gợi ý chuyên khoa từ mô tả triệu chứng bằng AI | Hỗ trợ bệnh nhân định hướng tìm bác sĩ, không thay thế chẩn đoán |
| GO-09 | Cung cấp số liệu lịch hẹn và mức độ được đặt của bác sĩ | Hỗ trợ quản lý hoạt động phòng khám |

### 2.3. Phạm vi chức năng

#### Trong phạm vi đề bài

- Đăng ký, đăng nhập và quản lý hồ sơ bệnh nhân.
- Tìm bác sĩ theo chuyên khoa; xem hồ sơ bác sĩ, kinh nghiệm và đánh giá.
- Xem lịch trống theo ngày dưới dạng lịch.
- Đặt lịch bằng luồng chọn bác sĩ → chọn khung giờ trống → xác nhận.
- Xem lịch hẹn sắp tới/đã qua và trạng thái; hủy lịch theo giới hạn thời gian tối thiểu.
- Đánh giá bác sĩ sau khi khám xong bằng điểm đánh giá và bình luận.
- Gợi ý chuyên khoa từ mô tả triệu chứng tiếng Việt bằng AI, kèm tuyên bố rõ ràng rằng đây không phải chẩn đoán y khoa.
- Bác sĩ đăng nhập, xem lịch theo tuần/tháng, thiết lập giờ làm việc, chặn giờ nghỉ đột xuất, xem bệnh nhân trong ngày và đánh dấu lịch đã khám xong.
- Admin/lễ tân CRUD bác sĩ, CRUD chuyên khoa, xem/lọc lịch hẹn, xác nhận hoặc hủy lịch hộ bệnh nhân và xem thống kê.

#### Thang điểm theo đề bài

| Vai trò | Điểm |
|---|---|
| Bệnh nhân (gồm cả gợi ý chuyên khoa bằng AI) | 4.5 |
| Bác sĩ | 3.5 |
| Admin/Lễ tân | 2 |

#### Ngoài phạm vi được xác định trong đề bài

Các nội dung sau **không được nêu trong đề bài**, vì vậy không nên tự động xem là chức năng bắt buộc:

- Thanh toán trực tuyến, thu phí khám, hoàn tiền.
- Kê đơn thuốc, quản lý bệnh án điện tử, kết quả xét nghiệm hoặc hồ sơ điều trị.
- Video call/tư vấn khám từ xa.
- Quản lý kho thuốc, thiết bị, bảo hiểm y tế.
- Đặt lịch nhiều cơ sở/chi nhánh.
- Tích hợp SMS, email, Zalo hoặc thông báo đẩy.
- Chấm công, tính lương bác sĩ.
- Quản lý hàng đợi tại quầy hoặc số thứ tự khám.

Những mục này chỉ nên bổ sung khi có yêu cầu mới hoặc khi nhóm chủ động mở rộng phạm vi.

### 2.4. Bối cảnh công nghệ theo đề bài

| Thành phần | Công nghệ được nêu |
|---|---|
| Backend | NodeJS, ExpressJS, Prisma, PostgreSQL |
| Frontend | HTML, CSS, JavaScript, ReactJS và thư viện liên quan |
| Kiến trúc | RESTful API |
| Đóng gói/triển khai | Docker, triển khai Cloud (ví dụ Render, Vercel, ...) |

Các lựa chọn công nghệ trên là bối cảnh triển khai, không làm thay đổi bản chất nghiệp vụ được mô tả trong các phần tiếp theo.

---

## 3. Stakeholder và vai trò liên quan

### 3.1. Danh sách stakeholder

| Stakeholder | Phân loại | Mối quan tâm / mục tiêu | Trách nhiệm hoặc tương tác với hệ thống |
|---|---|---|---|
| Bệnh nhân (Patient) | Người dùng trực tiếp | Tìm được bác sĩ phù hợp, đặt đúng giờ, theo dõi và quản lý lịch của bản thân | Đăng ký/đăng nhập, quản lý hồ sơ, tìm bác sĩ, đặt/xem/hủy lịch, đánh giá bác sĩ, dùng gợi ý chuyên khoa AI |
| Bác sĩ (Doctor) | Người dùng trực tiếp | Chủ động quản lý thời gian khám và biết bệnh nhân cần tiếp nhận | Đăng nhập, thiết lập lịch làm việc, chặn giờ nghỉ, xem lịch và danh sách bệnh nhân trong ngày, đánh dấu đã khám xong |
| Admin/Lễ tân (Administrator/Receptionist) | Người dùng vận hành | Duy trì dữ liệu chính xác, điều phối lịch hẹn và hỗ trợ bệnh nhân | Quản lý bác sĩ/chuyên khoa, giám sát và lọc lịch, xác nhận/hủy lịch hộ, xem thống kê |
| Chủ phòng khám/Quản lý phòng khám | Stakeholder quản lý gián tiếp | Theo dõi năng suất và tình hình hoạt động của phòng khám | Quan tâm đến thống kê lịch hẹn, mức độ được đặt của bác sĩ; đề bài chưa xác định đây là một tài khoản riêng |
| Nhóm phát triển/Vận hành hệ thống | Stakeholder kỹ thuật | Hệ thống hoạt động ổn định, bảo mật và dữ liệu nhất quán | Phát triển, triển khai, giám sát, bảo trì và hỗ trợ xử lý lỗi |
| Dịch vụ/mô hình AI | Thành phần/dịch vụ bên ngoài, nếu dùng API AI | Nhận mô tả triệu chứng và trả về chuyên khoa gợi ý | Hỗ trợ tính năng gợi ý chuyên khoa; đề bài chưa quy định nhà cung cấp hoặc cách triển khai |

### 3.2. Ranh giới quyền hạn theo vai trò

| Nhóm dữ liệu/thao tác | Bệnh nhân | Bác sĩ | Admin/Lễ tân |
|---|---|---|---|
| Hồ sơ cá nhân bệnh nhân | Xem/sửa hồ sơ của mình | Xem họ tên, thông tin liên hệ của bệnh nhân đặt lịch với mình | Có thể hỗ trợ vận hành; quyền xem/sửa hồ sơ bệnh nhân chưa được quy định rõ |
| Hồ sơ bác sĩ | Xem hồ sơ công khai | Xem thông tin của mình | CRUD toàn bộ bác sĩ |
| Chuyên khoa | Xem/dùng để tìm kiếm | — | CRUD chuyên khoa |
| Lịch làm việc bác sĩ | Xem giờ trống | Thiết lập lịch của mình | Xem lịch phục vụ điều phối; quyền chỉnh lịch thay bác sĩ chưa được quy định |
| Lịch hẹn | Xem lịch của mình, hủy theo điều kiện | Xem lịch liên quan đến mình, cập nhật đã khám xong | Xem toàn hệ thống, lọc, xác nhận/hủy hộ |
| Đánh giá | Tạo đánh giá sau khi khám xong | Xem đánh giá trên hồ sơ (nếu được hiển thị) | Quản trị/xóa đánh giá chưa được nêu |
| Thống kê | — | — | Xem thống kê được nêu trong đề bài |

**[Đề xuất phân tích]** Phải kiểm tra quyền ở backend cho mọi API, không chỉ ẩn nút trên giao diện. Một bệnh nhân không được truy cập lịch của bệnh nhân khác; bác sĩ chỉ thao tác trên lịch thuộc phạm vi của mình; admin/lễ tân có quyền điều phối toàn hệ thống theo phạm vi được cấp.

**[Cần xác nhận]** Đề bài gộp Admin và Receptionist thành một vai trò. Nếu triển khai thành hai vai trò riêng, cần xác định khác biệt quyền hạn, ví dụ Admin quản lý danh mục và tài khoản còn Lễ tân chủ yếu quản lý lịch hẹn.

---

## 4. Các đối tượng nghiệp vụ cốt lõi

Các đối tượng dưới đây là mô hình khái niệm để giải thích cách nghiệp vụ vận hành; chưa phải thiết kế database cuối cùng.

| Đối tượng | Ý nghĩa nghiệp vụ | Thông tin chính dự kiến |
|---|---|---|
| Account | Tài khoản cho phép người dùng đăng nhập | Email/tên đăng nhập, mật khẩu đã mã hóa, vai trò, trạng thái tài khoản |
| Patient Profile | Hồ sơ bệnh nhân | Họ tên, số điện thoại, ngày sinh và thông tin liên kết tài khoản |
| Doctor Profile | Hồ sơ bác sĩ | Thông tin bác sĩ, chuyên khoa, kinh nghiệm, thông tin hiển thị và đánh giá tổng hợp |
| Specialty | Chuyên khoa | Tên, mô tả, trạng thái hiển thị |
| Working Schedule | Quy tắc/khung giờ làm việc của bác sĩ | Ngày trong tuần, giờ bắt đầu/kết thúc, thời lượng mỗi slot (ví dụ 30 phút) |
| Blocked Time | Khoảng giờ bác sĩ chặn khi nghỉ đột xuất | Bác sĩ, ngày, giờ bắt đầu/kết thúc, lý do (tùy chọn) |
| Availability Slot | Một khung giờ có thể được đặt | Bác sĩ, ngày, giờ bắt đầu/kết thúc, trạng thái còn trống/đã được đặt/bị chặn |
| Appointment | Lịch hẹn giữa bệnh nhân và bác sĩ | Bệnh nhân, bác sĩ, thời gian khám, trạng thái, thời điểm tạo và thông tin xử lý |
| Review/Rating | Đánh giá sau khám | Bệnh nhân, bác sĩ, lịch hẹn liên quan, điểm đánh giá và bình luận |
| Symptom Input | Nội dung triệu chứng bệnh nhân nhập | Văn bản mô tả triệu chứng, thời điểm gửi; cần cân nhắc bảo vệ dữ liệu nhạy cảm |
| Specialty Recommendation | Kết quả gợi ý chuyên khoa | Chuyên khoa gợi ý, nội dung giải thích/phản hồi và disclaimer |

### 4.1. Quan hệ nghiệp vụ cơ bản

- Một **chuyên khoa** có thể được gán cho nhiều **bác sĩ**.
- Một **bác sĩ** có hồ sơ, lịch làm việc, các khoảng giờ bị chặn và nhiều lịch hẹn.
- Một **bệnh nhân** có một hồ sơ và có thể tạo nhiều lịch hẹn theo thời gian.
- Một **lịch hẹn** liên kết một bệnh nhân với một bác sĩ tại một thời điểm cụ thể.
- Một **lịch hẹn đã khám xong** có thể là điều kiện để bệnh nhân gửi đánh giá.
- Một mô tả triệu chứng có thể tạo ra một kết quả gợi ý chuyên khoa; kết quả này chỉ hỗ trợ tìm kiếm, không tạo chẩn đoán hoặc lịch hẹn tự động.

---

## 5. Bản đồ nghiệp vụ tổng thể

Hệ thống có thể chia thành năm miền nghiệp vụ lớn:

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

Sơ đồ mô tả luồng tổng quát. Việc lịch hẹn được xác nhận tự động hay cần Admin/Lễ tân xác nhận là **[Cần xác nhận]**; đề bài có cả thao tác bệnh nhân xác nhận đặt lịch và quyền Admin/Lễ tân xác nhận lịch hộ, nhưng chưa quy định chính sách xác nhận mặc định.

---

## 6. Phân tích chi tiết các nghiệp vụ và chuỗi tính năng

### NV-01 — Quản lý tài khoản và hồ sơ bệnh nhân

**Mục tiêu:** Bệnh nhân có danh tính và thông tin liên hệ hợp lệ để sử dụng dịch vụ đặt lịch.

**Tác nhân chính:** Bệnh nhân.

**Tính năng và chức năng:**

`NV-01 → F-01 Quản lý tài khoản → Đăng ký / Đăng nhập / Đăng xuất`

`NV-01 → F-02 Quản lý hồ sơ bệnh nhân → Xem hồ sơ / Cập nhật họ tên / Cập nhật số điện thoại / Cập nhật ngày sinh`

**Luồng chính:**

1. Bệnh nhân mở chức năng đăng ký.
2. Bệnh nhân cung cấp thông tin đăng ký theo biểu mẫu.
3. Hệ thống kiểm tra dữ liệu bắt buộc và thông tin định danh không bị trùng theo chính sách tài khoản.
4. Hệ thống tạo tài khoản với vai trò bệnh nhân.
5. Bệnh nhân đăng nhập.
6. Bệnh nhân xem hồ sơ cá nhân và cập nhật họ tên, số điện thoại, ngày sinh khi cần.
7. Hệ thống lưu thay đổi và hiển thị thông tin mới.

**Kết quả đầu ra:** Tài khoản bệnh nhân có thể đăng nhập; hồ sơ chứa các thông tin được đề bài yêu cầu.

**Ngoại lệ/điều kiện cần xử lý:** Thông tin đăng nhập không hợp lệ; tài khoản đã tồn tại; dữ liệu hồ sơ thiếu hoặc sai định dạng; phiên đăng nhập hết hạn.

**Căn cứ:** Đề bài yêu cầu đăng ký/đăng nhập và xem/sửa hồ sơ gồm họ tên, số điện thoại, ngày sinh.

---

### NV-02 — Khám phá bác sĩ và chuyên khoa

**Mục tiêu:** Bệnh nhân tìm được bác sĩ phù hợp dựa trên chuyên khoa và thông tin hồ sơ.

**Tác nhân chính:** Bệnh nhân.

**Tính năng và chức năng:**

`NV-02 → F-03 Khám phá bác sĩ → Xem danh sách chuyên khoa / Lọc bác sĩ theo chuyên khoa / Xem danh sách bác sĩ`

`NV-02 → F-04 Hồ sơ bác sĩ → Xem kinh nghiệm / Xem chuyên khoa / Xem đánh giá`

**Luồng chính:**

1. Bệnh nhân mở danh sách chuyên khoa.
2. Bệnh nhân chọn một chuyên khoa, ví dụ Nội, Nhi hoặc Da liễu.
3. Hệ thống trả về các bác sĩ thuộc chuyên khoa đó.
4. Bệnh nhân chọn một bác sĩ.
5. Hệ thống hiển thị hồ sơ bác sĩ, bao gồm kinh nghiệm và đánh giá.
6. Bệnh nhân có thể tiếp tục sang nghiệp vụ xem lịch trống và đặt lịch.

**Kết quả đầu ra:** Bệnh nhân xác định được bác sĩ muốn tìm hiểu hoặc đặt khám.

**Ngoại lệ/điều kiện cần xử lý:** Chuyên khoa chưa có bác sĩ; bác sĩ không còn hoạt động/không nhận lịch; hồ sơ thiếu dữ liệu hiển thị.

**Căn cứ:** Đề bài yêu cầu tìm bác sĩ theo chuyên khoa và xem profile bác sĩ gồm kinh nghiệm, đánh giá.

---

### NV-03 — Gợi ý chuyên khoa từ triệu chứng bằng AI

**Mục tiêu:** Hỗ trợ bệnh nhân định hướng chuyên khoa khi chưa biết nên tìm bác sĩ thuộc chuyên khoa nào.

**Tác nhân chính:** Bệnh nhân. **Tác nhân hỗ trợ:** Dịch vụ/mô hình AI.

**Tính năng và chức năng:**

`NV-03 → F-05 Gợi ý chuyên khoa AI → Nhập mô tả triệu chứng bằng tiếng Việt / Gửi mô tả / Nhận chuyên khoa gợi ý / Hiển thị disclaimer / Chuyển sang danh sách bác sĩ theo chuyên khoa`

**Luồng chính:**

1. Bệnh nhân mở tính năng gợi ý chuyên khoa.
2. Bệnh nhân nhập mô tả tự nhiên bằng tiếng Việt, ví dụ: “tôi hay đau đầu và mất ngủ”.
3. Hệ thống gửi nội dung đến logic AI hoặc dịch vụ AI được tích hợp.
4. AI trả về một hoặc một số chuyên khoa có thể phù hợp để bệnh nhân tham khảo.
5. Hệ thống hiển thị kết quả cùng cảnh báo rõ ràng: đây **không phải chẩn đoán y khoa**, chỉ là gợi ý hướng tìm bác sĩ.
6. Bệnh nhân có thể chọn một chuyên khoa gợi ý để xem danh sách bác sĩ.

**Kết quả đầu ra:** Danh sách chuyên khoa tham khảo; bệnh nhân tự quyết định có tiếp tục tìm bác sĩ hay không.

**Nguyên tắc an toàn nghiệp vụ:**

- Không hiển thị kết quả như một kết luận chẩn đoán.
- Không khẳng định bệnh nhân mắc một bệnh cụ thể.
- Không tự động tạo lịch hẹn hoặc chỉ định điều trị từ kết quả AI.
- **[Đề xuất phân tích]** AI chỉ gợi ý trong các chuyên khoa phòng khám đang có, để bệnh nhân chọn là tìm được bác sĩ.
- Disclaimer phải hiển thị cùng kết quả, không chỉ đặt trong trang giới thiệu.
- **[Đề xuất phân tích]** Chỉ thu thập lượng thông tin cần thiết; hạn chế lưu nội dung triệu chứng nếu không cần cho mục tiêu của đồ án.

**Căn cứ:** Đề bài nêu rõ AI gợi ý chuyên khoa từ triệu chứng tiếng Việt và phải có disclaimer rằng tính năng không phải chẩn đoán y khoa.

---

### NV-04 — Bác sĩ thiết lập và quản lý lịch làm việc

**Mục tiêu:** Bác sĩ công bố các khoảng thời gian có thể tiếp nhận lịch khám.

**Tác nhân chính:** Bác sĩ.

**Tính năng và chức năng:**

`NV-04 → F-06 Quản lý lịch làm việc → Xem lịch tuần/tháng / Thiết lập ngày làm việc / Thiết lập giờ bắt đầu-kết thúc / Thiết lập thời lượng slot`

`NV-04 → F-07 Quản lý giờ nghỉ → Chặn một khung giờ / Chặn giờ nghỉ đột xuất / Xem các khung giờ đã chặn`

**Luồng thiết lập lịch định kỳ:**

1. Bác sĩ đăng nhập.
2. Bác sĩ mở lịch làm việc theo tuần hoặc tháng.
3. Bác sĩ thiết lập các ngày làm việc, ví dụ Thứ 2 đến Thứ 6.
4. Bác sĩ thiết lập khoảng thời gian làm việc, ví dụ 08:00–17:00.
5. Bác sĩ xác định thời lượng mỗi slot, ví dụ 30 phút.
6. Hệ thống tạo hoặc cập nhật các khung giờ có thể đặt dựa trên cấu hình.
7. Lịch trống được cung cấp cho chức năng tra cứu của bệnh nhân.

**Luồng chặn giờ nghỉ:**

1. Bác sĩ mở lịch cá nhân.
2. Bác sĩ chọn ngày và khung giờ cần nghỉ.
3. Bác sĩ thực hiện thao tác chặn giờ.
4. Hệ thống cập nhật khả năng đặt lịch của khung giờ đó.
5. Khung giờ bị chặn không còn được hiển thị như thời gian trống để bệnh nhân đặt mới.

**Kết quả đầu ra:** Lịch làm việc và các ngoại lệ nghỉ của bác sĩ được cập nhật; dữ liệu này là cơ sở xác định slot có thể đặt.

**Ngoại lệ/điều kiện cần xử lý:** Khung giờ bị chặn trùng lịch hẹn đã tồn tại; cấu hình giờ kết thúc trước giờ bắt đầu; slot không chia hết theo thời lượng; bác sĩ sửa lịch định kỳ làm ảnh hưởng ngày đã có lịch.

**[Cần xác nhận]** Khi bác sĩ chặn một giờ đã có bệnh nhân đặt, hệ thống phải từ chối thao tác, cảnh báo và yêu cầu xử lý lịch hiện hữu, hay tự động chuyển lịch? Đề bài không quy định cách xử lý.

**Căn cứ:** Đề bài yêu cầu bác sĩ xem lịch tuần/tháng, thiết lập giờ làm việc (ví dụ Thứ 2–6, 8h–17h, mỗi slot 30 phút) và chặn khung giờ khi nghỉ đột xuất.

---

### NV-05 — Bệnh nhân xem lịch trống của bác sĩ

**Mục tiêu:** Bệnh nhân chỉ nhìn thấy các thời điểm bác sĩ có thể nhận lịch.

**Tác nhân chính:** Bệnh nhân. **Tác nhân dữ liệu:** Lịch làm việc, lịch hẹn và giờ bị chặn của bác sĩ.

**Tính năng và chức năng:**

`NV-05 → F-08 Tra cứu lịch trống → Chọn bác sĩ / Chọn ngày / Xem calendar / Xem các slot còn trống`

**Luồng chính:**

1. Bệnh nhân chọn bác sĩ từ kết quả tìm kiếm hoặc hồ sơ bác sĩ.
2. Bệnh nhân mở lịch khám.
3. Bệnh nhân chọn ngày cần khám.
4. Hệ thống tổng hợp lịch làm việc, giờ nghỉ đã chặn và các lịch hẹn hiện có.
5. Hệ thống hiển thị những slot còn khả dụng.
6. Bệnh nhân chọn một slot để chuyển sang nghiệp vụ đặt lịch.

**Kết quả đầu ra:** Danh sách slot trống tại bác sĩ và ngày được chọn.

**[Đề xuất phân tích]** Trạng thái slot phải được tính từ cùng một nguồn dữ liệu nhất quán. Một slot đã có lịch hẹn hợp lệ hoặc đã bị bác sĩ chặn không được trả về như slot có thể đặt. Slot đã qua giờ hiện tại cũng không được trả về.

---

### NV-06 — Bệnh nhân đặt lịch khám

**Mục tiêu:** Tạo một lịch hẹn hợp lệ giữa bệnh nhân và bác sĩ tại một khung giờ còn trống.

**Tác nhân chính:** Bệnh nhân. **Tác nhân hỗ trợ:** Hệ thống đặt lịch.

**Tính năng và chức năng:**

`NV-06 → F-09 Đặt lịch khám → Chọn bác sĩ → Chọn ngày → Chọn slot trống → Xem thông tin xác nhận → Xác nhận đặt lịch`

**Tiền điều kiện:**

- Bệnh nhân đã đăng nhập.
- Bệnh nhân có hồ sơ với các thông tin cần thiết theo đề bài.
- Bác sĩ đang được phép nhận lịch.
- Slot được chọn còn khả dụng tại thời điểm ghi nhận đặt lịch.

**Luồng chính:**

1. Bệnh nhân chọn bác sĩ.
2. Bệnh nhân chọn ngày khám.
3. Hệ thống tải những slot còn trống.
4. Bệnh nhân chọn một slot.
5. Hệ thống hiển thị thông tin tóm tắt: bác sĩ, ngày, giờ và thông tin bệnh nhân.
6. Bệnh nhân xác nhận đặt lịch.
7. Backend kiểm tra lại slot để tránh trường hợp slot vừa được người khác đặt hoặc bác sĩ vừa chặn.
8. Nếu hợp lệ, hệ thống tạo lịch hẹn và cập nhật trạng thái khả dụng của slot.
9. Hệ thống hiển thị kết quả và lịch hẹn trong danh sách của bệnh nhân.

**Luồng thay thế/ngoại lệ:**

- **Slot vừa bị người khác đặt:** Hệ thống không tạo lịch hẹn trùng; thông báo slot không còn khả dụng và yêu cầu chọn slot khác.
- **Slot bị bác sĩ chặn trước khi xác nhận:** Hệ thống từ chối tạo lịch hẹn.
- **Bệnh nhân chưa đăng nhập:** Yêu cầu đăng nhập trước khi hoàn tất đặt lịch.
- **Dữ liệu không hợp lệ hoặc lỗi lưu:** Không thông báo đặt thành công; giữ dữ liệu nhất quán để bệnh nhân thử lại.

**Kết quả đầu ra:** Một bản ghi lịch hẹn được tạo và có thể được bệnh nhân, bác sĩ, Admin/Lễ tân tra cứu theo quyền.

**[Đề xuất phân tích quan trọng]** Kiểm tra slot và tạo lịch hẹn cần được thực hiện theo cách đảm bảo tính nguyên tử hoặc có cơ chế khóa/ràng buộc dữ liệu phù hợp để hai bệnh nhân không thể đặt cùng một slot. Việc chỉ kiểm tra slot ở frontend là không đủ.

**[Cần xác nhận]** Lịch hẹn sau khi bệnh nhân xác nhận sẽ ở trạng thái “đã xác nhận” ngay hay ở trạng thái “chờ Admin/Lễ tân xác nhận”? Đề bài chưa mô tả chính sách mặc định.

---

### NV-07 — Bệnh nhân theo dõi và hủy lịch hẹn

**Mục tiêu:** Bệnh nhân chủ động quản lý các lịch hẹn của bản thân.

**Tác nhân chính:** Bệnh nhân.

**Tính năng và chức năng:**

`NV-07 → F-10 Quản lý lịch hẹn của tôi → Xem lịch sắp tới / Xem lịch đã qua / Xem trạng thái lịch`

`NV-07 → F-11 Hủy lịch hẹn → Chọn lịch / Kiểm tra thời hạn hủy / Xác nhận hủy`

**Luồng xem lịch:**

1. Bệnh nhân đăng nhập và mở “Lịch hẹn của tôi”.
2. Hệ thống lấy các lịch thuộc bệnh nhân đang đăng nhập.
3. Hệ thống phân nhóm lịch sắp tới và lịch đã qua.
4. Bệnh nhân mở từng lịch để xem thông tin và trạng thái.

**Luồng hủy lịch:**

1. Bệnh nhân chọn một lịch hẹn đủ điều kiện hủy.
2. Hệ thống kiểm tra trạng thái lịch và thời gian hiện tại so với giờ khám.
3. Hệ thống kiểm tra giới hạn hủy tối thiểu.
4. Nếu hợp lệ, bệnh nhân xác nhận hủy.
5. Hệ thống cập nhật lịch hẹn thành đã hủy và giải phóng slot theo chính sách.
6. Lịch không còn được xem là một lịch khám sắp tới đang có hiệu lực.

**Quy tắc thời gian:** Đề bài lấy ví dụ bệnh nhân chỉ được hủy trước giờ khám một khoảng tối thiểu, **ví dụ 2 tiếng**. Vì cách diễn đạt là ví dụ, nên xem 2 tiếng là giá trị cấu hình/giả định triển khai cho đến khi được xác nhận.

**Ngoại lệ:** Lịch đã hoàn tất hoặc đã hủy; thời điểm hủy nằm ngoài giới hạn; lịch không thuộc bệnh nhân hiện tại.

**[Đề xuất phân tích]** Khi lịch được hủy hợp lệ, slot có thể được mở lại để người khác đặt, miễn là slot đó vẫn nằm trong giờ làm việc và không bị chặn. Chính sách mở lại slot cần được thực hiện đồng bộ với việc cập nhật lịch hẹn.

---

### NV-08 — Admin/Lễ tân quản lý lịch hẹn toàn hệ thống

**Mục tiêu:** Nhân viên phòng khám theo dõi và hỗ trợ điều phối lịch hẹn, bao gồm các trường hợp bệnh nhân gọi điện đổi/hủy lịch.

**Tác nhân chính:** Admin/Lễ tân.

**Tính năng và chức năng:**

`NV-08 → F-12 Quản trị lịch hẹn → Xem toàn bộ lịch / Lọc theo bác sĩ / Lọc theo ngày / Lọc theo trạng thái`

`NV-08 → F-13 Hỗ trợ xử lý lịch hẹn → Xác nhận lịch hộ / Hủy lịch hộ / Ghi nhận thao tác của nhân viên`

**Luồng chính:**

1. Admin/Lễ tân đăng nhập.
2. Mở màn hình quản lý lịch hẹn.
3. Xem danh sách lịch hẹn toàn hệ thống.
4. Lọc dữ liệu theo bác sĩ, ngày hoặc trạng thái.
5. Khi bệnh nhân liên hệ qua điện thoại, nhân viên tìm lịch tương ứng.
6. Nhân viên thực hiện xác nhận hoặc hủy lịch theo yêu cầu và quyền hạn.
7. Hệ thống cập nhật lịch hẹn và trạng thái liên quan.

**Kết quả đầu ra:** Lịch hẹn toàn phòng khám được theo dõi và cập nhật tập trung.

**[Đề xuất phân tích]** Nên ghi nhận người thực hiện và thời điểm thao tác đối với việc Admin/Lễ tân xác nhận hoặc hủy lịch, nhằm hỗ trợ truy vết khi có khiếu nại hoặc nhầm lẫn.

**[Cần xác nhận]** Lễ tân có được đổi ngày/giờ lịch hẹn hay chỉ được xác nhận/hủy? Đề bài có nêu tình huống bệnh nhân gọi điện đổi lịch nhưng chức năng chỉ ghi xác nhận hoặc hủy hộ; chưa rõ đổi lịch là hủy rồi đặt lịch mới (ai đặt?) hay sửa trực tiếp.

---

### NV-09 — Bác sĩ theo dõi lịch và hoàn tất buổi khám

**Mục tiêu:** Bác sĩ nắm được lịch làm việc và danh sách bệnh nhân cần tiếp nhận, sau đó cập nhật lịch đã khám xong.

**Tác nhân chính:** Bác sĩ.

**Tính năng và chức năng:**

`NV-09 → F-14 Lịch làm việc của bác sĩ → Xem lịch tuần/tháng / Xem lịch trong ngày`

`NV-09 → F-15 Danh sách bệnh nhân trong ngày → Xem danh sách / Xem thông tin liên hệ`

`NV-09 → F-16 Hoàn tất lịch khám → Mở lịch hẹn / Đánh dấu đã khám xong`

**Luồng chính:**

1. Bác sĩ đăng nhập.
2. Bác sĩ xem lịch làm việc theo tuần/tháng hoặc lịch trong ngày.
3. Hệ thống hiển thị danh sách bệnh nhân đã đặt lịch với bác sĩ trong ngày.
4. Bác sĩ xem thông tin liên hệ cần thiết để tiếp nhận bệnh nhân.
5. Sau khi buổi khám diễn ra, bác sĩ mở lịch hẹn tương ứng.
6. Bác sĩ đánh dấu lịch hẹn “đã khám xong”.
7. Hệ thống cập nhật trạng thái lịch hẹn.
8. Lịch hẹn đã hoàn tất có thể trở thành điều kiện để bệnh nhân gửi đánh giá.

**Ngoại lệ:** Bác sĩ thao tác vào lịch không thuộc mình; lịch đã bị hủy; lịch đã được đánh dấu hoàn tất trước đó.

**[Cần xác nhận]** Có cần trạng thái “bệnh nhân không đến” (no-show) hay không? Đề bài chưa nêu. Không nên tự thêm trạng thái này nếu chưa có yêu cầu.

---

### NV-10 — Bệnh nhân đánh giá bác sĩ sau khi khám

**Mục tiêu:** Ghi nhận trải nghiệm của bệnh nhân sau khi buổi khám hoàn tất.

**Tác nhân chính:** Bệnh nhân.

**Tính năng và chức năng:**

`NV-10 → F-17 Đánh giá bác sĩ → Kiểm tra lịch đã khám xong / Chọn điểm rating / Nhập bình luận / Gửi đánh giá`

**Luồng chính:**

1. Bệnh nhân mở lịch hẹn đã qua.
2. Hệ thống kiểm tra lịch có trạng thái đã khám xong.
3. Bệnh nhân chọn điểm đánh giá.
4. Bệnh nhân nhập bình luận (nếu có/được yêu cầu).
5. Bệnh nhân gửi đánh giá.
6. Hệ thống lưu đánh giá gắn với bác sĩ và lịch hẹn liên quan.
7. Đánh giá có thể được hiển thị trong hồ sơ bác sĩ.

**Điều kiện:** Chỉ cho phép đánh giá sau khi khám xong theo yêu cầu đề bài.

**[Đề xuất phân tích]** Mỗi lịch hẹn chỉ nên có một đánh giá hợp lệ để tránh gửi đánh giá lặp cho cùng một lần khám.

**[Cần xác nhận]** Thang điểm rating là 1–5 sao hay thang điểm khác? Bệnh nhân có được sửa/xóa đánh giá sau khi gửi không? Đề bài chưa quy định.

---

### NV-11 — Admin/Lễ tân quản lý dữ liệu bác sĩ và chuyên khoa

**Mục tiêu:** Đảm bảo dữ liệu danh mục và hồ sơ bác sĩ có thể được tạo mới, cập nhật và duy trì tập trung.

**Tác nhân chính:** Admin/Lễ tân.

**Tính năng và chức năng:**

`NV-11 → F-18 Quản lý bác sĩ → Xem danh sách / Thêm bác sĩ / Cập nhật thông tin / Xóa hoặc ngừng hoạt động bác sĩ`

`NV-11 → F-19 Quản lý chuyên khoa → Xem danh sách / Thêm chuyên khoa / Cập nhật chuyên khoa / Xóa hoặc ngừng hoạt động chuyên khoa`

**Luồng quản lý bác sĩ:**

1. Admin/Lễ tân mở danh sách bác sĩ.
2. Chọn thêm mới hoặc cập nhật bác sĩ.
3. Nhập/cập nhật thông tin hồ sơ và chuyên khoa liên quan.
4. Hệ thống kiểm tra dữ liệu.
5. Hệ thống lưu và cập nhật thông tin được hiển thị cho bệnh nhân.

**[Đề xuất phân tích]** Bác sĩ không tự đăng ký. Admin/Lễ tân tạo tài khoản bác sĩ cùng lúc với hồ sơ; tài khoản Admin/Lễ tân được tạo sẵn bằng seed data.

**Luồng quản lý chuyên khoa:**

1. Admin/Lễ tân mở danh sách chuyên khoa.
2. Thêm mới hoặc cập nhật thông tin chuyên khoa.
3. Hệ thống lưu dữ liệu.
4. Danh mục chuyên khoa được sử dụng trong lọc bác sĩ và quản lý hồ sơ bác sĩ.

**Lưu ý:** Đề bài yêu cầu CRUD bác sĩ và CRUD chuyên khoa. Trong hệ thống có lịch sử lịch hẹn, việc xóa vật lý bác sĩ/chuyên khoa có thể làm mất liên kết dữ liệu cũ.

**[Đề xuất phân tích]** Cân nhắc chức năng ngừng hoạt động/ẩn khỏi tìm kiếm thay vì xóa vật lý khi hồ sơ đã có lịch hẹn. Đây là quyết định thiết kế cần được nhóm thống nhất.

---

### NV-12 — Thống kê hoạt động phòng khám

**Mục tiêu:** Cung cấp số liệu tổng quan để Admin/Lễ tân theo dõi hoạt động đặt lịch.

**Tác nhân chính:** Admin/Lễ tân. **Người hưởng lợi:** Quản lý phòng khám.

**Tính năng và chức năng:**

`NV-12 → F-20 Thống kê lịch hẹn → Tính số lịch hẹn theo ngày / Hiển thị số liệu`

`NV-12 → F-21 Thống kê bác sĩ → Tổng hợp số lượt đặt theo bác sĩ / Xếp hạng bác sĩ được đặt nhiều nhất`

**Luồng chính:**

1. Admin/Lễ tân mở trang thống kê.
2. Hệ thống truy vấn dữ liệu lịch hẹn theo khoảng thời gian hoặc ngày được chọn (nếu có bộ lọc).
3. Hệ thống tổng hợp số lịch hẹn mỗi ngày.
4. Hệ thống tổng hợp số lượt đặt theo từng bác sĩ.
5. Hệ thống hiển thị số liệu để nhân viên/Quản lý theo dõi.

**Căn cứ:** Đề bài yêu cầu thống kê số lịch hẹn/ngày và bác sĩ được đặt nhiều nhất.

**[Cần xác nhận]** “Số lịch hẹn” được tính theo tổng lịch được tạo hay chỉ lịch đã xác nhận? Lịch đã hủy có được tính không? “Bác sĩ được đặt nhiều nhất” tính theo tổng lượt đặt, lượt đã hoàn tất hay lượt không bị hủy? Cần thống nhất định nghĩa KPI trước khi triển khai.

---

## 7. Danh mục tính năng tổng hợp

Bảng dưới đây là danh sách tính năng đã được gom nhóm từ các nghiệp vụ ở trên. Một tính năng có thể phục vụ nhiều nghiệp vụ.

| Mã tính năng | Tên tính năng | Nhóm sử dụng | Các chức năng chính | Nghiệp vụ liên quan |
|---|---|---|---|---|
| F-01 | Quản lý tài khoản | Bệnh nhân; các vai trò hệ thống | Đăng ký, đăng nhập, đăng xuất, xác thực vai trò | NV-01 |
| F-02 | Quản lý hồ sơ bệnh nhân | Bệnh nhân | Xem/sửa họ tên, số điện thoại, ngày sinh | NV-01 |
| F-03 | Khám phá bác sĩ | Bệnh nhân | Xem chuyên khoa, lọc bác sĩ, xem danh sách bác sĩ | NV-02 |
| F-04 | Hồ sơ bác sĩ | Bệnh nhân | Xem chuyên khoa, kinh nghiệm, đánh giá | NV-02 |
| F-05 | Gợi ý chuyên khoa AI | Bệnh nhân; AI | Nhập triệu chứng, lấy gợi ý, hiển thị disclaimer, đi đến danh sách bác sĩ | NV-03 |
| F-06 | Quản lý lịch làm việc | Bác sĩ | Xem tuần/tháng, thiết lập ngày và giờ làm việc, thiết lập độ dài slot | NV-04 |
| F-07 | Quản lý giờ nghỉ | Bác sĩ | Chặn giờ, xem các giờ đã chặn | NV-04 |
| F-08 | Tra cứu lịch trống | Bệnh nhân | Chọn bác sĩ/ngày, xem calendar và slot còn trống | NV-05 |
| F-09 | Đặt lịch khám | Bệnh nhân | Chọn bác sĩ, ngày, slot; xem tóm tắt; xác nhận | NV-06 |
| F-10 | Quản lý lịch hẹn của tôi | Bệnh nhân | Xem lịch sắp tới, lịch đã qua và trạng thái | NV-07 |
| F-11 | Hủy lịch hẹn | Bệnh nhân | Kiểm tra điều kiện thời gian, xác nhận hủy | NV-07 |
| F-12 | Quản trị lịch hẹn | Admin/Lễ tân | Xem toàn bộ lịch, lọc theo bác sĩ/ngày/trạng thái | NV-08 |
| F-13 | Hỗ trợ xử lý lịch hẹn | Admin/Lễ tân | Xác nhận hoặc hủy lịch hộ bệnh nhân | NV-08 |
| F-14 | Lịch làm việc của bác sĩ | Bác sĩ | Xem lịch tuần/tháng/ngày | NV-09 |
| F-15 | Danh sách bệnh nhân trong ngày | Bác sĩ | Xem danh sách đặt lịch và thông tin liên hệ | NV-09 |
| F-16 | Hoàn tất lịch khám | Bác sĩ | Đánh dấu lịch hẹn đã khám xong | NV-09 |
| F-17 | Đánh giá bác sĩ | Bệnh nhân | Rating, comment sau khi khám xong | NV-10 |
| F-18 | Quản lý bác sĩ | Admin/Lễ tân | CRUD hồ sơ bác sĩ và thông tin chuyên khoa liên quan | NV-11 |
| F-19 | Quản lý chuyên khoa | Admin/Lễ tân | CRUD chuyên khoa | NV-11 |
| F-20 | Thống kê lịch hẹn | Admin/Lễ tân | Thống kê số lịch hẹn/ngày | NV-12 |
| F-21 | Thống kê bác sĩ | Admin/Lễ tân | Tổng hợp, xác định bác sĩ được đặt nhiều nhất | NV-12 |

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

Đây là phần truy vết quan trọng để bảo đảm mọi nghiệp vụ đều được chuyển thành chức năng cụ thể và có thể kiểm tra khi triển khai.

| Nghiệp vụ | Chuỗi tính năng | Chức năng/thao tác tiêu biểu | Đầu ra nghiệp vụ |
|---|---|---|---|
| NV-01 Quản lý tài khoản/hồ sơ | F-01 → F-02 | Đăng ký → Đăng nhập → Xem hồ sơ → Sửa họ tên/SĐT/ngày sinh | Tài khoản và hồ sơ bệnh nhân |
| NV-02 Tìm bác sĩ | F-03 → F-04 | Xem chuyên khoa → Lọc bác sĩ → Chọn bác sĩ → Xem kinh nghiệm/đánh giá | Bệnh nhân xác định được bác sĩ phù hợp |
| NV-03 Gợi ý chuyên khoa AI | F-05 → F-03 → F-04 | Nhập triệu chứng → Nhận gợi ý → Đọc disclaimer → Chọn chuyên khoa → Xem bác sĩ | Bệnh nhân có hướng tìm bác sĩ để tham khảo |
| NV-04 Thiết lập lịch bác sĩ | F-06 → F-07 | Cấu hình ngày/giờ/slot → Lưu lịch → Chặn giờ nghỉ | Nguồn giờ khám khả dụng của bác sĩ |
| NV-05 Xem lịch trống | F-08 | Chọn bác sĩ → Chọn ngày → Xem calendar → Xem slot trống | Danh sách slot còn khả dụng |
| NV-06 Đặt lịch khám | F-08 → F-09 | Chọn slot → Xem tóm tắt → Kiểm tra lại slot → Xác nhận | Lịch hẹn được tạo |
| NV-07 Theo dõi/hủy lịch | F-10 → F-11 | Xem lịch sắp tới/đã qua → Xem trạng thái → Kiểm tra hạn → Hủy lịch | Lịch hẹn được quản lý đúng trạng thái |
| NV-08 Admin điều phối lịch | F-12 → F-13 | Xem toàn bộ lịch → Lọc → Chọn lịch → Xác nhận/hủy hộ | Dữ liệu lịch hẹn được nhân viên xử lý |
| NV-09 Bác sĩ thực hiện lịch | F-14 → F-15 → F-16 | Xem lịch → Xem bệnh nhân trong ngày → Đánh dấu đã khám xong | Lịch hẹn được hoàn tất |
| NV-10 Đánh giá | F-17 → F-04 | Chọn lịch đã xong → Nhập rating/comment → Gửi → Hiển thị trong hồ sơ | Đánh giá gắn với lần khám |
| NV-11 Quản lý danh mục | F-19 → F-18 | CRUD chuyên khoa → CRUD bác sĩ → Cập nhật dữ liệu hiển thị | Danh mục và hồ sơ bác sĩ được duy trì |
| NV-12 Thống kê | F-20 → F-21 | Chọn phạm vi → Tổng hợp lịch/ngày → Tổng hợp lượt đặt/bác sĩ | Số liệu hỗ trợ vận hành |

### 8.1. Các chuỗi nghiệp vụ đầu-cuối quan trọng

**Chuỗi A — Từ quản trị dữ liệu đến bệnh nhân đặt được lịch**

`F-19 Quản lý chuyên khoa → F-18 Quản lý bác sĩ → F-06 Bác sĩ thiết lập lịch → F-07 Chặn giờ nghỉ → F-08 Tra cứu lịch trống → F-09 Đặt lịch khám`.

Ý nghĩa: Nếu chưa có chuyên khoa/bác sĩ, bệnh nhân không có dữ liệu để tìm; nếu bác sĩ chưa cấu hình lịch, hệ thống không có nguồn giờ trống; nếu không đồng bộ giờ nghỉ và lịch đã đặt, hệ thống có thể hiển thị slot không hợp lệ.

**Chuỗi B — Bệnh nhân tự đặt và theo dõi lịch**

`F-01 Đăng nhập → F-02 Hồ sơ → F-03 Tìm bác sĩ → F-04 Xem hồ sơ → F-08 Xem lịch trống → F-09 Đặt lịch → F-10 Xem lịch của tôi → F-11 Hủy lịch (nếu cần)`.

Ý nghĩa: Đây là hành trình cốt lõi của bệnh nhân trên hệ thống.

**Chuỗi C — Từ lịch hẹn đến hoàn tất và phản hồi**

`F-09 Đặt lịch → F-12 Admin giám sát (nếu cần) → F-14 Bác sĩ xem lịch → F-15 Xem bệnh nhân trong ngày → F-16 Đánh dấu đã khám xong → F-17 Bệnh nhân đánh giá`.

Ý nghĩa: Lịch hẹn không kết thúc ở thao tác đặt; cần có bước thực hiện và hoàn tất để kích hoạt đánh giá sau khám.

**Chuỗi D — Nhân viên hỗ trợ lịch hẹn**

`F-12 Xem toàn bộ lịch → Lọc theo bác sĩ/ngày/trạng thái → F-13 Xác nhận hoặc hủy hộ → F-10/F-14 Các bên xem trạng thái cập nhật`.

Ý nghĩa: Hỗ trợ tình huống bệnh nhân liên hệ phòng khám thay vì tự thao tác trên ứng dụng.

**Chuỗi E — Định hướng khi bệnh nhân chưa biết chuyên khoa**

`F-05 Nhập triệu chứng → AI gợi ý chuyên khoa + disclaimer → F-03 Xem bác sĩ theo chuyên khoa → F-04 Xem hồ sơ → F-08/F-09 Đặt lịch`.

Ý nghĩa: AI chỉ là bước hỗ trợ khám phá; quyết định chọn bác sĩ và đặt lịch vẫn thuộc bệnh nhân.

---

## 9. Trạng thái và vòng đời lịch hẹn

Đề bài đề cập lịch hẹn có trạng thái, bệnh nhân xem lịch sắp tới/đã qua, Admin/Lễ tân xác nhận hoặc hủy, bác sĩ đánh dấu đã khám xong. Đề bài **không liệt kê đầy đủ tên trạng thái hoặc quy tắc chuyển trạng thái**.

### 9.1. Bộ trạng thái tối thiểu đề xuất

| Trạng thái đề xuất | Ý nghĩa | Sự kiện có thể dẫn đến trạng thái |
|---|---|---|
| Pending / Chờ xác nhận | Lịch được tạo nhưng chưa được xác nhận theo quy trình thủ công | Bệnh nhân gửi yêu cầu đặt lịch, nếu phòng khám áp dụng duyệt thủ công |
| Confirmed / Đã xác nhận | Lịch hẹn được chấp nhận | Hệ thống tự xác nhận hoặc Admin/Lễ tân xác nhận |
| Cancelled / Đã hủy | Lịch hẹn không còn hiệu lực | Bệnh nhân hủy hợp lệ hoặc Admin/Lễ tân hủy |
| Completed / Đã khám xong | Buổi khám đã hoàn tất | Bác sĩ đánh dấu đã khám xong |

**Lưu ý:** Nếu nhóm chọn cơ chế tự xác nhận, có thể không cần trạng thái Pending trong luồng thông thường. Tên trạng thái tiếng Anh/tiếng Việt có thể thay đổi; điều quan trọng là định nghĩa chuyển trạng thái nhất quán.

### 9.2. Sơ đồ vòng đời đề xuất

```mermaid
stateDiagram-v2
    [*] --> Pending: Tạo lịch (nếu cần duyệt)
    [*] --> Confirmed: Tạo lịch và tự xác nhận
    Pending --> Confirmed: Admin/Lễ tân xác nhận
    Pending --> Cancelled: Bệnh nhân hủy hợp lệ / Admin hủy
    Confirmed --> Cancelled: Bệnh nhân hủy hợp lệ / Admin hủy
    Confirmed --> Completed: Bác sĩ đánh dấu đã khám xong
    Cancelled --> [*]
    Completed --> [*]
```

Không nên cho phép chuyển từ `Cancelled` sang `Completed`, hoặc từ `Completed` sang `Cancelled`, trừ khi nhóm có quy trình sửa sai riêng. Đây là **[Đề xuất phân tích]** để hạn chế thay đổi trạng thái không hợp lý.

### 9.3. Phân biệt trạng thái với nhóm hiển thị

- **Sắp tới/Đã qua** là cách phân nhóm theo thời gian so với hiện tại, không nhất thiết là trạng thái nghiệp vụ.
- **Đã xác nhận/Đã hủy/Đã khám xong/Chờ xác nhận** là trạng thái của lịch hẹn.
- Một lịch có giờ khám trong quá khứ nhưng chưa được bác sĩ cập nhật hoàn tất không tự động đồng nghĩa với `Completed`.

---

## 10. Quy tắc nghiệp vụ tổng hợp

| Mã | Quy tắc | Căn cứ/phân loại |
|---|---|---|
| BR-01 | Bệnh nhân cần đăng nhập để thực hiện các thao tác đặt và quản lý lịch cá nhân | [Đề xuất phân tích] từ quy trình tài khoản và đặt lịch |
| BR-02 | Hồ sơ bệnh nhân tối thiểu cần các trường họ tên, số điện thoại, ngày sinh | [Yêu cầu đề bài] |
| BR-03 | Bệnh nhân tìm bác sĩ thông qua chuyên khoa | [Yêu cầu đề bài] |
| BR-04 | Hồ sơ bác sĩ cần cung cấp ít nhất thông tin kinh nghiệm và đánh giá để bệnh nhân tham khảo | [Yêu cầu đề bài] |
| BR-05 | Slot khả dụng là khung giờ thuộc lịch làm việc, chưa bị chặn, chưa có người đặt và chưa qua giờ hiện tại | [Đề xuất phân tích] để bảo đảm logic lịch |
| BR-06 | Thời lượng slot có thể cấu hình; ví dụ đề bài là 30 phút | [Yêu cầu đề bài] về ví dụ; giá trị mặc định cần xác nhận |
| BR-07 | Bác sĩ có thể chặn khung giờ khi nghỉ đột xuất | [Yêu cầu đề bài] |
| BR-08 | Khi đặt lịch, backend phải xác minh slot vẫn còn khả dụng tại thời điểm ghi nhận | [Đề xuất phân tích] để chống đặt trùng |
| BR-09 | Bệnh nhân chỉ được hủy trước thời gian tối thiểu; đề bài lấy ví dụ 2 tiếng | [Yêu cầu đề bài] về nguyên tắc và ví dụ; con số chính thức cần xác nhận |
| BR-10 | Admin/Lễ tân có thể xem toàn bộ lịch và lọc theo bác sĩ/ngày/trạng thái | [Yêu cầu đề bài] |
| BR-11 | Admin/Lễ tân có thể xác nhận hoặc hủy lịch hộ bệnh nhân | [Yêu cầu đề bài] |
| BR-12 | Bác sĩ chỉ đánh dấu lịch thuộc phạm vi mình phụ trách là đã khám xong | [Đề xuất phân tích] về phân quyền |
| BR-13 | Bệnh nhân chỉ đánh giá sau khi lịch hẹn đã được đánh dấu đã khám xong | [Yêu cầu đề bài] |
| BR-14 | Đánh giá gồm rating và comment | [Yêu cầu đề bài] |
| BR-15 | Kết quả AI chỉ gợi ý chuyên khoa, không được trình bày như chẩn đoán y khoa | [Yêu cầu đề bài] |
| BR-16 | Thống kê phải có số lịch hẹn theo ngày và bác sĩ được đặt nhiều nhất | [Yêu cầu đề bài] |
| BR-17 | Phải xác định chính sách xác nhận lịch và cách tính KPI trước khi chốt logic thống kê | [Cần xác nhận] |
| BR-18 | Chỉ bệnh nhân được tự đăng ký; tài khoản bác sĩ do Admin/Lễ tân tạo | [Đề xuất phân tích] về phân quyền |

---

## 11. Ngoại lệ và tình huống cần kiểm soát

| Tình huống | Rủi ro | Hướng xử lý đề xuất |
|---|---|---|
| Hai bệnh nhân cùng chọn một slot | Đặt trùng lịch | Kiểm tra lại ở backend và bảo đảm ghi nhận đặt lịch không tạo hai lịch cùng slot |
| Bác sĩ chặn giờ sau khi slot đã có lịch | Lịch hẹn xung đột với giờ nghỉ | Cảnh báo và yêu cầu xử lý lịch hiện hữu trước khi hoàn tất chặn giờ |
| Bệnh nhân hủy sát giờ khám | Không tuân thủ chính sách hủy | Kiểm tra ngưỡng hủy ở backend; hiển thị rõ lý do không thể hủy |
| Admin/Lễ tân hủy lịch hộ | Bệnh nhân/bác sĩ không biết lịch đã thay đổi | Cập nhật trạng thái tập trung; cân nhắc bổ sung thông báo ở phạm vi mở rộng |
| Bác sĩ hoặc chuyên khoa bị xóa nhưng đã có lịch cũ | Mất liên kết lịch sử | Ưu tiên ngừng hoạt động/ẩn thay vì xóa vật lý, sau khi nhóm thống nhất |
| Bác sĩ đánh dấu nhầm lịch đã khám xong | Kích hoạt đánh giá sai thời điểm | Giới hạn quyền theo bác sĩ và cân nhắc xác nhận thao tác |
| Bệnh nhân gửi đánh giá nhiều lần | Sai lệch dữ liệu đánh giá | Ràng buộc một đánh giá cho một lịch hẹn, nếu nhóm chọn quy tắc này |
| AI trả về kết quả rỗng hoặc không phù hợp | Bệnh nhân hiểu sai hoặc không có hướng tìm | Hiển thị thông báo không đủ cơ sở gợi ý; cho phép quay lại tìm chuyên khoa thủ công |
| AI hoặc dịch vụ ngoài bị lỗi | Không sử dụng được gợi ý AI | Không chặn chức năng tìm bác sĩ thông thường; hiển thị lỗi thân thiện |
| Thông tin liên hệ bệnh nhân bị truy cập sai quyền | Lộ dữ liệu cá nhân | Kiểm soát quyền truy cập API, chỉ hiển thị cho đúng vai trò/phạm vi |

---

## 12. Yêu cầu phi chức năng và chất lượng hệ thống

Các yêu cầu dưới đây là đề xuất chất lượng cần cân nhắc khi triển khai; đề bài không cung cấp chỉ tiêu định lượng cụ thể.

| Nhóm | Yêu cầu/định hướng |
|---|---|
| Bảo mật và phân quyền | Mật khẩu phải được lưu dưới dạng đã băm; xác thực và kiểm tra quyền ở backend; không cho người dùng truy cập dữ liệu ngoài phạm vi vai trò |
| Bảo vệ dữ liệu cá nhân | Họ tên, số điện thoại, ngày sinh và mô tả triệu chứng cần được xem là dữ liệu cần bảo vệ; chỉ thu thập và hiển thị đúng mục đích |
| Toàn vẹn dữ liệu | Không cho phép đặt trùng slot; cập nhật lịch hẹn và trạng thái slot nhất quán; tránh mất liên kết khi quản lý bác sĩ/chuyên khoa |
| Tính sẵn sàng | Nếu AI lỗi, các chức năng tìm bác sĩ và đặt lịch cốt lõi vẫn nên hoạt động |
| Khả dụng | Luồng đặt lịch nên rõ ràng, ít bước; lịch tuần/tháng dễ quan sát; trạng thái lịch dùng nhãn dễ hiểu |
| Khả năng tương thích | Giao diện cần hoạt động trên các trình duyệt và kích thước màn hình mục tiêu của đồ án |
| Khả năng bảo trì | REST API có cấu trúc rõ, phân tách nghiệp vụ theo module; dùng Prisma để quản lý truy cập dữ liệu theo thiết kế nhóm |
| Triển khai | Đóng gói bằng Docker và triển khai Cloud theo định hướng đề bài |
| Truy vết | Nên ghi nhận các thao tác vận hành quan trọng như Admin xác nhận/hủy lịch và bác sĩ hoàn tất lịch |

---

## 13. Các câu hỏi nghiệp vụ cần chốt trước khi thiết kế chi tiết

Đây là các điểm đề bài chưa mô tả đủ để nhóm có thể tự động quyết định mà không ghi nhận giả định.

| Mã | Câu hỏi cần chốt | Vì sao quan trọng | Đề xuất mặc định để thảo luận |
|---|---|---|---|
| Q-01 | Lịch sau khi bệnh nhân đặt được tự động xác nhận hay cần Admin/Lễ tân duyệt? | Quyết định trạng thái, màn hình và luồng xử lý | Chọn một chính sách duy nhất cho MVP; nếu phòng khám nhỏ, có thể tự xác nhận và cho Admin quyền hủy khi cần |
| Q-02 | Ngưỡng hủy tối thiểu chính thức là bao lâu? Có đúng 2 tiếng không? | Quyết định điều kiện hủy | Dùng cấu hình, mặc định 2 giờ nếu nhóm cần một giá trị cụ thể |
| Q-03 | Bệnh nhân có được đổi lịch hay chỉ hủy rồi đặt lịch mới? | Ảnh hưởng nghiệp vụ và API | MVP có thể chỉ hỗ trợ hủy và đặt lịch mới vì đề bài chưa yêu cầu đổi lịch |
| Q-04 | Lịch làm việc là mẫu lặp hằng tuần hay cấu hình riêng từng ngày? | Ảnh hưởng cách lưu schedule và sinh slot | Hỗ trợ lịch tuần cơ bản và chặn giờ theo ngày |
| Q-05 | Bác sĩ chặn giờ có thể chặn slot đã có người đặt không? | Tránh xung đột lịch | Không cho chặn trực tiếp; yêu cầu xử lý lịch hẹn hiện hữu trước |
| Q-06 | Một bác sĩ có thể thuộc nhiều chuyên khoa không? | Ảnh hưởng mô hình dữ liệu và bộ lọc | MVP mỗi bác sĩ một chuyên khoa, giống sản phẩm – category ở CSC Shop (đề bài so sánh chuyên khoa với category) |
| Q-07 | Rating dùng thang điểm nào? Có bắt buộc comment không? | Ảnh hưởng giao diện và validation | Có thể dùng thang 1–5; comment tùy chọn, nhưng cần được nhóm xác nhận |
| Q-08 | Bệnh nhân được gửi một đánh giá cho mỗi lịch hay nhiều lần? | Tránh dữ liệu đánh giá trùng | Một đánh giá cho một lịch hẹn |
| Q-09 | KPI “bác sĩ được đặt nhiều nhất” tính lịch đã tạo, đã xác nhận hay đã hoàn tất? | Bảo đảm thống kê có ý nghĩa | Hiển thị rõ định nghĩa; cân nhắc loại lịch đã hủy |
| Q-10 | Admin và Lễ tân là một role hay hai role? | Ảnh hưởng phân quyền và giao diện quản trị | MVP có thể dùng chung role Admin/Receptionist như đề bài |
| Q-11 | Có cần thông báo sau khi đặt/hủy/xác nhận lịch không? Qua kênh nào? | Ảnh hưởng tích hợp ngoài | Đề bài chưa yêu cầu; MVP có thể hiển thị kết quả trong ứng dụng |
| Q-12 | AI dùng API bên ngoài hay mô hình/logic nội bộ? Nội dung triệu chứng có được lưu không? | Ảnh hưởng chi phí, bảo mật và triển khai | Chốt nhà cung cấp/giải pháp và chính sách dữ liệu trước khi tích hợp |
| Q-13 | Có cần trạng thái bệnh nhân không đến khám (no-show) không? | Ảnh hưởng thống kê và vòng đời lịch | Chưa đưa vào MVP nếu chưa có yêu cầu |
| Q-14 | Khi bác sĩ ngừng hoạt động, xử lý lịch tương lai đã đặt như thế nào? | Tránh lịch hẹn mất người phụ trách | Không cho ngừng hoạt động nếu chưa xử lý các lịch tương lai |

---

## 14. Gợi ý phân chia module để triển khai

Có thể tổ chức backend/frontend theo các module nghiệp vụ sau. Đây là cách phân nhóm kỹ thuật đề xuất, không phải cấu trúc thư mục bắt buộc.

| Module | Phạm vi | Tính năng chính |
|---|---|---|
| Authentication & Authorization | Đăng nhập và quyền | F-01 và kiểm soát quyền cho các module khác |
| Patient | Hồ sơ và hành trình bệnh nhân | F-02, F-08, F-09, F-10, F-11, F-17 |
| Doctor | Hồ sơ và vận hành bác sĩ | F-04, F-06, F-07, F-14, F-15, F-16 |
| Specialty | Danh mục chuyên khoa | F-03, F-19 |
| Appointment | Vòng đời lịch hẹn | F-09, F-10, F-11, F-12, F-13, F-16 |
| Review | Đánh giá sau khám | F-17 |
| AI Recommendation | Gợi ý chuyên khoa | F-05 |
| Admin & Analytics | Quản trị và báo cáo | F-12, F-13, F-18, F-19, F-20, F-21 |

**Lưu ý khi thiết kế:** Một tính năng có thể được dùng ở nhiều màn hình và nhiều vai trò. Ví dụ, dữ liệu lịch hẹn thuộc module Appointment nhưng được hiển thị trong màn hình của Bệnh nhân, Bác sĩ và Admin/Lễ tân với phạm vi quyền khác nhau. Không nên tạo ba bộ dữ liệu lịch hẹn độc lập cho ba vai trò.

---

## 15. Thứ tự ưu tiên triển khai đề xuất

Để tránh làm tính năng giao diện trước khi có nền dữ liệu nghiệp vụ, nên triển khai theo phụ thuộc:

1. **Nền tảng:** Account, role, hồ sơ bệnh nhân, CRUD chuyên khoa và bác sĩ.
2. **Nguồn lịch:** Lịch làm việc bác sĩ, sinh/tra cứu slot, chặn giờ.
3. **Luồng cốt lõi:** Đặt lịch, kiểm tra trùng, danh sách lịch của bệnh nhân, quản trị lịch.
4. **Vận hành khám:** Lịch bác sĩ, danh sách bệnh nhân trong ngày, đánh dấu đã khám xong.
5. **Sau khám và quản trị:** Đánh giá, thống kê lịch hẹn và bác sĩ.
6. **Tính năng hỗ trợ nâng cao:** Gợi ý chuyên khoa AI và xử lý các trường hợp lỗi/ngoại lệ.

Nếu thời gian đồ án hạn chế, cần hoàn thiện và kiểm thử chuỗi **thiết lập giờ khám → xem slot → đặt lịch → bác sĩ hoàn tất → bệnh nhân đánh giá** trước khi đầu tư quá nhiều vào giao diện phụ hoặc tích hợp ngoài.

Gợi ý AI xếp cuối về thứ tự làm, nhưng nằm trong nhóm điểm của Bệnh nhân nên không bỏ được.

---

## 16. Tiêu chí nghiệm thu nghiệp vụ ở mức tổng quan

Các tiêu chí sau có thể dùng làm checklist kiểm tra mức hoàn thành. Đây là tiêu chí phân tích đề xuất được suy ra từ phạm vi đề bài.

- [ ] Bệnh nhân đăng ký/đăng nhập được và xem/sửa đúng họ tên, số điện thoại, ngày sinh.
- [ ] Bệnh nhân tìm bác sĩ theo chuyên khoa và xem được hồ sơ, kinh nghiệm, đánh giá.
- [ ] Bác sĩ đăng nhập được bằng tài khoản do Admin/Lễ tân tạo.
- [ ] Bác sĩ cấu hình được lịch theo tuần/tháng, khoảng giờ làm việc và thời lượng slot.
- [ ] Bác sĩ chặn được khung giờ nghỉ; slot bị chặn không còn được đặt mới.
- [ ] Bệnh nhân xem được lịch trống theo ngày của bác sĩ.
- [ ] Bệnh nhân đặt được một slot còn trống và hệ thống ngăn việc đặt trùng.
- [ ] Bệnh nhân xem được lịch sắp tới/đã qua và trạng thái của từng lịch.
- [ ] Bệnh nhân không thể hủy lịch khi vi phạm ngưỡng thời gian đã thống nhất.
- [ ] Admin/Lễ tân xem và lọc được toàn bộ lịch theo bác sĩ/ngày/trạng thái.
- [ ] Admin/Lễ tân xác nhận hoặc hủy lịch hộ theo quyền hạn đã thống nhất.
- [ ] Bác sĩ xem được danh sách bệnh nhân trong ngày và thông tin liên hệ cần thiết.
- [ ] Bác sĩ đánh dấu được lịch đã khám xong.
- [ ] Bệnh nhân chỉ gửi được đánh giá khi lịch đã khám xong.
- [ ] Admin/Lễ tân thêm/sửa/xóa hoặc ngừng hoạt động bác sĩ và chuyên khoa theo quy tắc dữ liệu đã thống nhất.
- [ ] Trang thống kê hiển thị số lịch hẹn/ngày và bác sĩ được đặt nhiều nhất với định nghĩa KPI rõ ràng.
- [ ] Tính năng AI trả về gợi ý chuyên khoa và luôn hiển thị disclaimer không phải chẩn đoán y khoa.
- [ ] Các API kiểm tra xác thực, phân quyền và quyền sở hữu dữ liệu ở backend.

---

## 17. Kết luận

Bản chất của đề tài là một hệ thống điều phối lịch khám cho phòng khám tư nhân nhỏ. Các tính năng không hoạt động độc lập mà liên kết thành chuỗi nghiệp vụ:

- **Admin/Lễ tân tạo nền dữ liệu** bằng cách quản lý bác sĩ và chuyên khoa.
- **Bác sĩ cung cấp khả năng tiếp nhận** thông qua lịch làm việc và các khoảng giờ bị chặn.
- **Bệnh nhân tìm và đặt lịch** dựa trên chuyên khoa, hồ sơ bác sĩ và slot còn trống.
- **Admin/Lễ tân hỗ trợ điều phối** khi cần xác nhận hoặc hủy lịch.
- **Bác sĩ thực hiện và hoàn tất lịch khám** bằng cách cập nhật trạng thái.
- **Bệnh nhân đánh giá sau khám**, tạo dữ liệu phản hồi cho hồ sơ bác sĩ.
- **Admin/Lễ tân theo dõi thống kê** để nắm tình hình hoạt động.
- **AI hỗ trợ bước định hướng chuyên khoa**, nhưng không thay thế quyết định y khoa.

Vì vậy, khi thiết kế hệ thống, nhóm nên lấy **lịch hẹn (Appointment)** làm đối tượng nghiệp vụ trung tâm, đồng thời bảo đảm dữ liệu lịch làm việc, slot trống, trạng thái lịch hẹn, đánh giá và thống kê được liên kết nhất quán. Những vấn đề chưa được đề bài quy định — đặc biệt là cơ chế xác nhận lịch, ngưỡng hủy chính thức, đổi lịch và định nghĩa KPI — cần được chốt thành quyết định nghiệp vụ trước khi triển khai chi tiết.

---

## Phụ lục A — Danh sách mã nghiệp vụ và tính năng

| Nghiệp vụ | Tên nghiệp vụ | Tính năng gắn với nghiệp vụ |
|---|---|---|
| NV-01 | Quản lý tài khoản và hồ sơ bệnh nhân | F-01, F-02 |
| NV-02 | Khám phá bác sĩ và chuyên khoa | F-03, F-04 |
| NV-03 | Gợi ý chuyên khoa từ triệu chứng bằng AI | F-05, F-03, F-04 |
| NV-04 | Bác sĩ thiết lập và quản lý lịch làm việc | F-06, F-07 |
| NV-05 | Bệnh nhân xem lịch trống | F-08 |
| NV-06 | Bệnh nhân đặt lịch khám | F-08, F-09 |
| NV-07 | Bệnh nhân theo dõi và hủy lịch | F-10, F-11 |
| NV-08 | Admin/Lễ tân quản lý lịch hẹn toàn hệ thống | F-12, F-13 |
| NV-09 | Bác sĩ theo dõi lịch và hoàn tất buổi khám | F-14, F-15, F-16 |
| NV-10 | Bệnh nhân đánh giá bác sĩ sau khám | F-17, F-04 |
| NV-11 | Admin/Lễ tân quản lý bác sĩ và chuyên khoa | F-18, F-19 |
| NV-12 | Thống kê hoạt động phòng khám | F-20, F-21 |

## Phụ lục B — Phạm vi cần giữ đúng theo đề bài

1. Đối tượng sử dụng chính là bệnh nhân, bác sĩ và Admin/Lễ tân.
2. Bệnh nhân tìm bác sĩ theo chuyên khoa, xem lịch trống theo ngày và đặt lịch theo chuỗi chọn bác sĩ → chọn slot → xác nhận.
3. Bệnh nhân có quản lý lịch hẹn, hủy lịch theo giới hạn thời gian và đánh giá bác sĩ sau khi khám xong.
4. AI chỉ gợi ý chuyên khoa từ triệu chứng và phải có disclaimer không phải chẩn đoán.
5. Bác sĩ quản lý lịch làm việc, chặn giờ nghỉ, xem danh sách bệnh nhân trong ngày và đánh dấu lịch đã khám xong.
6. Admin/Lễ tân CRUD bác sĩ/chuyên khoa, xem/lọc lịch hẹn, xác nhận/hủy lịch hộ và xem thống kê.
7. Không tự mở rộng thành hệ thống bệnh án, thanh toán, kê đơn hoặc khám trực tuyến khi chưa có yêu cầu bổ sung.
