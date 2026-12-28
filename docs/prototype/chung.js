// Dữ liệu mẫu và phần dùng chung cho mọi trang mẫu (chỉ để xem thử, không phải code thật của web)

// "Bây giờ" của bản mẫu: cố định thứ 3, 29/12/2026, 9:10 để lần nào mở cũng giống nhau
const BAY_GIO = new Date(2026, 11, 29, 9, 10);

// Nhớ dữ liệu giữa các trang. Trình duyệt chặn thì vẫn chạy, chỉ là không nhớ
const doc = (k, macDinh) => { try { return JSON.parse(localStorage.getItem("mau-" + k)) ?? macDinh; } catch { return macDinh; } };
const ghi = (k, v) => { try { v === null ? localStorage.removeItem("mau-" + k) : localStorage.setItem("mau-" + k, JSON.stringify(v)); } catch {} };

const KHOA_MAU = [
  { ten: "Nội tổng quát", icon: "steth", moTa: "Sốt, ho, đau bụng, mệt mỏi, huyết áp" },
  { ten: "Nhi", icon: "baby", moTa: "Khám và điều trị bệnh cho trẻ em" },
  { ten: "Da liễu", icon: "drop", moTa: "Mụn, dị ứng, nổi mẩn, rụng tóc" },
  { ten: "Thần kinh", icon: "brain", moTa: "Đau đầu, chóng mặt, tê tay chân, mất ngủ" },
  { ten: "Tâm lý", icon: "talk", moTa: "Căng thẳng, lo âu, buồn bã kéo dài" },
];

// Giống server/src/prisma/seed.ts. ngay: 0 = Chủ nhật, 1 = thứ 2...; khung: giờ bắt đầu, giờ kết thúc; phut: mỗi ca bao lâu
const SANG = [8, 12], CHIEU = [13, 17];
const BAC_SI_MAU = [
  { id: 1, email: "bs.minh@clinic.test", ten: "Trần Quang Minh", khoa: "Nội tổng quát", kinhNghiem: "15 năm kinh nghiệm", gioiThieu: "Chuyên theo dõi huyết áp, tiểu đường và khám sức khỏe định kỳ.", lich: "Khám thứ 2 đến thứ 6", ngay: [1, 2, 3, 4, 5], khung: [SANG, CHIEU], phut: 30, toc: 0, kinh: 1,
    danhGia: [[5, "Bác sĩ hỏi kỹ, giải thích dễ hiểu.", "20/12/2026"], [4, "Đúng giờ, không phải chờ.", "11/12/2026"], [5, "", "02/12/2026"]] },
  { id: 2, email: "bs.lan@clinic.test", ten: "Phạm Ngọc Lan", khoa: "Nội tổng quát", kinhNghiem: "8 năm kinh nghiệm", gioiThieu: "Khám các bệnh hô hấp, tiêu hóa thường gặp.", lich: "Khám sáng thứ 3, 5, 7", ngay: [2, 4, 6], khung: [SANG], phut: 20, toc: 1, kinh: 0,
    danhGia: [[4, "Bác sĩ nhẹ nhàng.", "17/12/2026"]] },
  { id: 3, email: "bs.hanh@clinic.test", ten: "Lê Thị Hạnh", khoa: "Nhi", kinhNghiem: "12 năm kinh nghiệm", gioiThieu: "Khám bệnh hô hấp, tiêu hóa và tư vấn dinh dưỡng cho bé.", lich: "Khám sáng, thứ 2 đến thứ 7", ngay: [1, 2, 3, 4, 5, 6], khung: [SANG], phut: 30, toc: 1, kinh: 0,
    danhGia: [[5, "Bé nhà mình không còn sợ đi khám.", "22/12/2026"], [5, "", "15/12/2026"]] },
  { id: 4, email: "bs.khoa@clinic.test", ten: "Võ Đăng Khoa", khoa: "Da liễu", kinhNghiem: "10 năm kinh nghiệm", gioiThieu: "Điều trị mụn, viêm da và dị ứng.", lich: "Khám chiều, thứ 2 đến thứ 6", ngay: [1, 2, 3, 4, 5], khung: [CHIEU], phut: 20, toc: 0, kinh: 0,
    danhGia: [[4, "Kê thuốc ít, dặn dò cẩn thận.", "19/12/2026"], [4, "", "08/12/2026"]] },
  { id: 5, email: "bs.son@clinic.test", ten: "Đỗ Thanh Sơn", khoa: "Thần kinh", kinhNghiem: "18 năm kinh nghiệm", gioiThieu: "Khám đau đầu, rối loạn giấc ngủ, đau dây thần kinh.", lich: "Khám thứ 2, 4, 6", ngay: [1, 3, 5], khung: [SANG, CHIEU], phut: 30, toc: 0, kinh: 1,
    danhGia: [[5, "Khám xong mình hiểu rõ vì sao hay đau đầu.", "02/12/2026"]] },
  { id: 6, email: "bs.vy@clinic.test", ten: "Hoàng Khánh Vy", khoa: "Tâm lý", kinhNghiem: "7 năm kinh nghiệm", gioiThieu: "Tư vấn căng thẳng, lo âu và áp lực công việc, học tập.", lich: "Khám thứ 3 và thứ 5", ngay: [2, 4], khung: [SANG, CHIEU], phut: 60, toc: 1, kinh: 1, danhGia: [] },
];
// Admin thêm, sửa, ẩn thì lưu lại, nên lấy bản đã lưu trước. Có "an" là đang ẩn với bệnh nhân
const KHOA = doc("khoa", KHOA_MAU), BAC_SI = doc("bac-si", BAC_SI_MAU);
const KHOA_HIEN = KHOA.filter((k) => !k.an), BAC_SI_HIEN = BAC_SI.filter((b) => !b.an);

const TRANG_THAI = { CONFIRMED: "Đã xác nhận", COMPLETED: "Đã khám xong", OFF_SCHEDULE: "Khác hẹn", CANCELLED: "Đã hủy" };

// Bài viết mẫu. noiDung: mỗi phần gồm tiêu đề và các ý
const BAI_VIET = [
  { id: "cam-cum", icon: "temp", ngay: "24/12/2026", ten: "Trời lạnh, phân biệt cảm thường và cúm thế nào?", tom: "Vài dấu hiệu dễ nhận ra và khi nào nên đi khám.", khoa: "Nội tổng quát", noiDung: [
    ["Cảm thường", ["Bắt đầu từ từ, thường là đau họng, hắt hơi, sổ mũi.", "Sốt nhẹ hoặc không sốt.", "Vẫn đi lại, làm việc được, chỉ hơi khó chịu."]],
    ["Cúm", ["Đến đột ngột, có khi sáng khỏe mà chiều đã sốt cao.", "Đau mỏi cả người, đau đầu, rất mệt.", "Ho khan, có thể mệt kéo dài sau khi hết sốt."]],
    ["Khi nào nên đi khám", ["Sốt cao quá ba ngày hoặc hết sốt rồi sốt lại.", "Người bệnh là trẻ nhỏ, người lớn tuổi, phụ nữ mang thai hoặc có bệnh nền.", "Khó thở, đau ngực, lơ mơ thì gọi 115 ngay, đừng chờ đặt lịch."]]] },
  { id: "mat-ngu", icon: "moon", ngay: "18/12/2026", ten: "Mất ngủ kéo dài nên khám khoa nào?", tom: "Thần kinh hay Tâm lý, tùy vào nguyên nhân gây mất ngủ.", khoa: "Thần kinh", noiDung: [
    ["Nghiêng về khoa Thần kinh", ["Mất ngủ kèm đau đầu, chóng mặt hoặc tê tay chân.", "Chân bứt rứt khó chịu, phải cử động mới dễ chịu.", "Ngủ đủ giờ mà ban ngày vẫn buồn ngủ nhiều."]],
    ["Nghiêng về khoa Tâm lý", ["Nằm xuống là lo nghĩ, đầu óc không dừng lại được.", "Buồn, chán, dễ cáu trong nhiều tuần.", "Mất ngủ bắt đầu sau một chuyện căng thẳng."]],
    ["Trước khi đi khám", ["Ghi lại giờ ngủ, giờ dậy trong một tuần.", "Ghi các thuốc, cà phê, rượu bia bạn đang dùng.", "Chưa rõ nguyên nhân thì khám Nội tổng quát trước cũng được."]]] },
  { id: "do-huyet-ap", icon: "heart", ngay: "10/12/2026", ten: "Đo huyết áp tại nhà cho đúng", tom: "Tư thế ngồi, thời điểm đo và cách ghi lại kết quả.", khoa: "Nội tổng quát", noiDung: [
    ["Trước khi đo", ["Ngồi nghỉ năm phút.", "Không uống cà phê, hút thuốc hay tập thể dục trong 30 phút trước đó.", "Đi vệ sinh trước nếu cần."]],
    ["Lúc đo", ["Ngồi tựa lưng, hai bàn chân đặt trên sàn, không bắt chéo.", "Quấn vòng bít vào bắp tay trần, tay đặt ngang tim.", "Không nói chuyện. Đo hai lần, cách nhau một phút."]],
    ["Ghi lại kết quả", ["Đo sáng và tối, vào giờ giống nhau.", "Ghi cả ngày giờ, đem theo khi đi khám.", "Huyết áp từ 180/120 trở lên mà đau ngực, khó thở hoặc yếu liệt thì gọi 115."]]] },
];

// ===== HÀM NHỎ =====
const $ = (s, goc = document) => goc.querySelector(s);
const $$ = (s, goc = document) => [...goc.querySelectorAll(s)];
const icon = (id) => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;
const hai = (n) => String(n).padStart(2, "0");
// Chữ người dùng gõ vào thì phải qua hàm này rồi mới đưa vào HTML
const sach = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const maNgay = (d) => `${d.getFullYear()}-${hai(d.getMonth() + 1)}-${hai(d.getDate())}`;
const tuMa = (ma, gio = "00:00") => new Date(`${ma}T${gio}:00`);
const thu = (d) => (d.getDay() === 0 ? "Chủ nhật" : `Thứ ${d.getDay() + 1}`);
const ngayViet = (d) => `${hai(d.getDate())}/${hai(d.getMonth() + 1)}/${d.getFullYear()}`;
const congNgay = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const HOM_NAY = maNgay(BAY_GIO);

const benhNhan = () => doc("benh-nhan", null);

const LICH_MAU = [
  { id: 1, bs: 1, ngay: "2026-12-29", gio: "10:30", tt: "CONFIRMED" },
  { id: 2, bs: 6, ngay: "2026-12-31", gio: "14:00", tt: "CONFIRMED" },
  { id: 3, bs: 4, ngay: "2026-12-15", gio: "13:40", tt: "COMPLETED" },
  { id: 4, bs: 6, ngay: "2026-12-10", gio: "09:00", tt: "OFF_SCHEDULE", lyDo: "Bận việc nên không đến" },
  { id: 5, bs: 5, ngay: "2026-12-02", gio: "09:00", tt: "COMPLETED", sao: 5, binhLuan: "Khám xong mình hiểu rõ vì sao hay đau đầu." },
  { id: 6, bs: 1, ngay: "2026-11-24", gio: "08:30", tt: "CANCELLED" },
];
const layLich = () => doc("lich", LICH_MAU);

// Lịch của các bệnh nhân khác. Mấy dòng đầu của BS. Trần Quang Minh là viết tay
const KHAM_TAY = [
  { bs: 1, id: 101, ngay: "2026-12-28", gio: "09:00", ten: "Lý Gia Hân", sdt: "0905 550 141", ngaySinh: "03/09/1988", tt: "COMPLETED" },
  { bs: 1, id: 102, ngay: "2026-12-28", gio: "15:00", ten: "Bùi Văn Tài", sdt: "0905 550 142", ngaySinh: "21/01/1975", tt: "CONFIRMED" },
  { bs: 1, id: 103, ngay: "2026-12-29", gio: "08:00", ten: "Trương Mỹ Linh", sdt: "0905 550 143", ngaySinh: "14/06/1992", tt: "COMPLETED" },
  { bs: 1, id: 104, ngay: "2026-12-29", gio: "08:30", ten: "Ngô Đức Thịnh", sdt: "0905 550 144", ngaySinh: "30/11/1960", tt: "CONFIRMED" },
  { bs: 1, id: 105, ngay: "2026-12-29", gio: "09:30", ten: "Đặng Thùy Dương", sdt: "0905 550 145", ngaySinh: "08/02/2001", tt: "CONFIRMED", nhac: "28/12/2026 lúc 16:20" },
  { bs: 1, id: 106, ngay: "2026-12-29", gio: "11:00", ten: "Phan Hoài Nam", sdt: "0905 550 146", ngaySinh: "17/07/1983", tt: "CANCELLED" },
  { bs: 1, id: 107, ngay: "2026-12-29", gio: "13:30", ten: "Mai Quốc Việt", sdt: "0905 550 147", ngaySinh: "25/12/1969", tt: "CONFIRMED" },
  { bs: 1, id: 108, ngay: "2026-12-29", gio: "15:30", ten: "Hồ Ngọc Ánh", sdt: "0905 550 148", ngaySinh: "11/04/1998", tt: "CONFIRMED" },
  { bs: 1, id: 109, ngay: "2026-12-30", gio: "08:30", ten: "Tạ Minh Châu", sdt: "0905 550 149", ngaySinh: "19/10/1990", tt: "CONFIRMED" },
  { bs: 1, id: 110, ngay: "2026-12-30", gio: "14:00", ten: "Vũ Hải Đăng", sdt: "0905 550 150", ngaySinh: "02/03/1979", tt: "CONFIRMED" },
  { bs: 3, id: 111, ngay: "2026-12-30", gio: "09:30", ten: "Châu Bảo Ngọc", sdt: "0905 550 160", nhanh: true, ma: "K7M2QX", tt: "CONFIRMED" },
];
const TEN_MAU = ["An Nhật Huy", "Bạch Kim Ngân", "Cao Tiến Đạt", "Diệp Thảo Vy", "Đinh Công Thành", "Giang Tuyết Mai", "Hà Minh Quân", "Kiều Lan Chi", "La Gia Bảo", "Lâm Phương Thảo", "Lưu Trọng Nghĩa", "Mạc Yến Nhi", "Nghiêm Tuấn Kiệt", "Ông Mỹ Duyên", "Phùng Anh Khôi", "Quách Hồng Nhung", "Tăng Chí Vĩnh", "Thái Bích Trâm", "Tô Hoàng Long", "Ung Thanh Trúc", "Văn Đức Phúc", "Viên Diễm My", "Vương Quốc Hưng"];

// Tự tạo lịch cho 14 ngày trước và 14 ngày sau. Tính theo công thức nên lần nào mở cũng ra giống nhau
function taoKham() {
  const kq = [...KHAM_TAY];
  let id = 1000;
  for (let i = -14; i < 14; i++) {
    const d = congNgay(BAY_GIO, i), ma = maNgay(d);
    if (ma === "2027-01-01") continue;
    for (const b of BAC_SI_MAU) {
      if (!b.ngay.includes(d.getDay()) || (b.id === 1 && Math.abs(i) <= 1)) continue;
      for (const [tu, den] of b.khung) for (let p = tu * 60; p + b.phut <= den * 60; p += b.phut) {
        const o = p / b.phut, gio = `${hai(Math.floor(p / 60))}:${hai(p % 60)}`;
        if (((o + 1) * (d.getDate() + 12) * (b.id + 2)) % 13 >= 5) continue;
        if ([...LICH_MAU, ...KHAM_TAY].some((l) => l.bs === b.id && l.ngay === ma && l.gio === gio)) continue;
        const n = id++, x = (o * 7 + d.getDate() * 5 + b.id * 3) % 17, qua = tuMa(ma, gio) < BAY_GIO;
        const l = { bs: b.id, id: n, ngay: ma, gio, ten: TEN_MAU[(n * 7) % TEN_MAU.length], sdt: `0905 551 ${String(n % 1000).padStart(3, "0")}`, ngaySinh: `${hai((n % 28) + 1)}/${hai((n % 12) + 1)}/${1955 + (n * 13) % 55}`, tt: qua ? "COMPLETED" : "CONFIRMED" };
        if (x === 0) l.tt = "CANCELLED";
        else if (qua && i < 0 && x === 1) Object.assign(l, { tt: "OFF_SCHEDULE", lyDo: "Không đến, gọi không bắt máy" });
        else if (qua && i < 0 && x === 2) l.lyDo = "Đến trễ một ngày";
        else if (x === 5) { delete l.ngaySinh; Object.assign(l, { nhanh: true, ma: `M${n.toString(36).toUpperCase()}${(n * 7919 % 46656).toString(36).toUpperCase().padStart(3, "0")}` }); }
        kq.push(l);
      }
    }
  }
  return kq;
}
let khamMau;
const layKham = () => doc("kham2", null) ?? (khamMau ??= taoKham());

// Gộp mọi lịch của phòng khám. Lịch của bệnh nhân đang dùng bản mẫu có id bắt đầu bằng "bn"
function tatCaLich() {
  const bn = benhNhan() ?? { ten: "Nguyễn Thu Hà", sdt: "0905 550 123", ngaySinh: "12/05/1996" };
  return [...layKham().map((l) => ({ ...l, id: String(l.id) })), ...layLich().map((l) => ({ ...l, id: "bn" + l.id, ten: bn.ten, sdt: bn.sdt ?? "", ngaySinh: bn.ngaySinh }))];
}
function luuLich(id, moi) {
  const sua = (ds, i) => ds.map((l) => (l.id === i ? { ...l, ...moi } : l));
  if (id.startsWith("bn")) ghi("lich", sua(layLich(), Number(id.slice(2)))); else ghi("kham2", sua(layKham(), Number(id)));
}
const conTieng = (l) => (tuMa(l.ngay, l.gio) - BAY_GIO) / 3600000;
const theoGio = (a, b) => (a.ngay + a.gio).localeCompare(b.ngay + b.gio);
const khiNao = (l) => `${l.gio} ${thu(tuMa(l.ngay)).toLowerCase()}, ${ngayViet(tuMa(l.ngay))}`;

// Giờ làm trong tuần của bác sĩ: { phut, tuan: { 1: [["08:00", "12:00"], ...], ... } }
const layGio = (b) => doc("gio-" + b.id, null) ?? { phut: b.phut, tuan: Object.fromEntries(b.ngay.map((n) => [n, b.khung.map(([t, d]) => [`${hai(t)}:00`, `${hai(d)}:00`])])) };
// Giờ khóa khi nghỉ. Tết Dương lịch thì ai cũng khóa cả ngày
const layGioKhoa = () => doc("gio-khoa", BAC_SI_MAU.map((b) => ({ id: b.id, bs: b.id, ngay: "2027-01-01", tu: "08:00", den: "17:00", lyDo: "Tết Dương lịch" })));
const raPhut = (g) => { const [h, m] = g.split(":").map(Number); return h * 60 + m; };
const raGio = (p) => `${hai(Math.floor(p / 60))}:${hai(p % 60)}`;
const chia = (khung, phut) => khung.flatMap(([t, d]) => { const kq = []; for (let p = raPhut(t); p + phut <= raPhut(d); p += phut) kq.push(raGio(p)); return kq; });

// Mọi ca trong ngày sau khi bỏ giờ khóa, chưa xét ca đã có người đặt. Rỗng nghĩa là bác sĩ nghỉ
function caLam(b, ma) {
  const g = layGio(b), khoa = layGioKhoa().filter((k) => k.bs === b.id && k.ngay === ma);
  return chia(g.tuan[tuMa(ma).getDay()] ?? [], g.phut).filter((c) => !khoa.some((k) => raPhut(c) < raPhut(k.den) && raPhut(c) + g.phut > raPhut(k.tu)));
}
// Ca còn trống: giờ làm, trừ giờ khóa, ca đã qua và ca đang có người giữ.
// Khám sớm hơn ngày hẹn thì ca ở ngày cũ mở lại (BR-19)
function caTrong(b, ma) {
  const phut = layGio(b).phut, ban = tatCaLich().filter((l) => l.bs === b.id && l.ngay === ma && l.tt !== "CANCELLED" && !l.moLai).map((l) => raPhut(l.gio));
  return caLam(b, ma).filter((c) => tuMa(ma, c) > BAY_GIO && !ban.some((p) => Math.abs(p - raPhut(c)) < phut));
}
function caGanNhat(b) {
  for (let i = 0; i < 14; i++) {
    const d = congNgay(BAY_GIO, i), ca = caTrong(b, maNgay(d));
    if (ca.length) return { d, gio: ca[0] };
  }
  return null;
}
const gioXong = (b, gio) => raGio(raPhut(gio) + layGio(b).phut);
// Đánh giá mẫu cộng với đánh giá vừa gửi ở trang Lịch hẹn của tôi. Mỗi dòng: số sao, bình luận, ngày gửi
const danhGia = (b) => [...layLich().filter((l) => l.bs === b.id && l.guiLuc).map((l) => [l.sao, l.binhLuan, l.guiLuc]).reverse(), ...b.danhGia];
const diem = (b) => { const ds = danhGia(b); return ds.length ? (ds.reduce((t, x) => t + x[0], 0) / ds.length).toFixed(1).replace(".", ",") : null; };
const chuDiem = (b) => diem(b) ? `<b>${diem(b)}</b>/5 (${danhGia(b).length} đánh giá)` : "Chưa có đánh giá";

// Hình vẽ tạm thay cho ảnh bác sĩ
const khuonMat = (b) => `<svg class="face" viewBox="0 0 240 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path d="M34 200c0-46 32-66 86-66s86 20 86 66z" fill="#fff"/><path d="M96 138l24 44 24-44-10-6h-28z" fill="var(--primary)"/>
  ${b.toc ? '<path d="M72 146c-10-66 6-112 48-112s58 46 48 112c-10 8-22 6-28-2h-40c-6 8-18 10-28 2z" fill="var(--hair)"/>' : ""}
  <path d="M105 112h30v26l-15 18-15-18z" fill="var(--skin2)"/><ellipse cx="120" cy="86" rx="33" ry="39" fill="var(--skin1)"/>
  ${b.toc ? '<path d="M85 84c0-32 14-46 36-46s34 14 34 44c-16-2-30-10-40-22-6 12-16 20-30 24z" fill="var(--hair)"/>'
          : '<path d="M84 84c-6-38 12-54 38-54 24 0 40 16 34 54-4-4-6-12-8-20-18 2-38 0-50-6-6 6-10 16-14 26z" fill="var(--hair)"/>'}
  <circle cx="108" cy="90" r="2.800" fill="var(--hair)"/><circle cx="132" cy="90" r="2.800" fill="var(--hair)"/>
  ${b.kinh ? '<g fill="none" stroke="#33434b" stroke-width="2.200"><circle cx="108" cy="90" r="9.500"/><circle cx="132" cy="90" r="9.500"/><path d="M117.500 90h5"/></g>' : ""}
  <path d="M112 106c5 5 11 5 16 0" fill="none" stroke="#8d4a35" stroke-width="2.600" stroke-linecap="round"/></svg>`;

let hen;
function thongBao(chu) {
  let o = $(".toast");
  if (!o) { o = document.createElement("div"); o.className = "toast"; o.setAttribute("role", "status"); document.body.append(o); }
  o.textContent = chu; clearTimeout(hen); hen = setTimeout(() => (o.textContent = ""), 3500);
}
// Báo lỗi ngay dưới ô nhập. chu rỗng nghĩa là hết lỗi
function loiO(o, chu) {
  const p = $(`#${o.id}-loi`);
  p.textContent = chu; p.hidden = !chu; o.setAttribute("aria-invalid", chu ? "true" : "false");
  return !chu;
}
const sdtDung = (s) => /^0\d{9}$/.test(s.replace(/[\s.]/g, ""));
const sdtDep = (s) => s.replace(/[\s.]/g, "").replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
const loiNgaySinh = (v) => (!v ? "Bạn chưa chọn ngày sinh" : v > HOM_NAY || v < "1900-01-01" ? "Ngày sinh chưa đúng" : "");
const ngayVN = (iso) => iso.split("-").reverse().join("/"), ngayISO = (vn) => (vn ?? "").split("/").reverse().join("-");
// Trang cần quay về sau khi đăng nhập hay bổ sung hồ sơ. Chỉ nhận trang trong thư mục này
function trangVe(macDinh) {
  const ve = new URLSearchParams(location.search).get("ve") ?? "";
  return /^[a-z-]+\.html(\?[\w=&:-]*)?$/.test(ve) ? ve : macDinh;
}
// ----- Xem các lúc trục trặc: thêm ?thu=... vào địa chỉ -----
// loi-tai: tải lỗi, bấm Thử lại thì được. loi-luu: lưu lỗi lần đầu, bấm lại thì được. Các giá trị khác nằm ở từng trang
const XEM_LOI = new URLSearchParams(location.search).get("thu");
let daThu = false;
const biLoi = (loai) => XEM_LOI === loai && !daThu && (daThu = true);
const LOI_LUU = "Chưa lưu được do lỗi kết nối. Thông tin bạn nhập vẫn còn đây, bạn bấm lại nhé.";
// Hiện khung báo lỗi tải vào ô o, bấm Thử lại thì gọi hàm lamLai
function baoLoiTai(o, lamLai) {
  o.innerHTML = `<div class="loi-tai" role="alert"><p>Chưa tải được dữ liệu. Bạn kiểm tra mạng rồi thử lại nhé.</p><button class="btn" type="button">Thử lại</button></div>`;
  $("button", o).addEventListener("click", lamLai);
}
const emailDung = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

const ICONS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="phone" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></symbol>
  <symbol id="plus" viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></symbol>
  <symbol id="pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></symbol>
  <symbol id="clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.5 2"/></symbol>
  <symbol id="mail" viewBox="0 0 24 24"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></symbol>
  <symbol id="cal" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M8 2.5v4M16 2.5v4M3 10h18M9 15.5l2.2 2 4-4"/></symbol>
  <symbol id="list" viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="18" rx="2"/><path d="M9 2h6v3.5H9zM8.5 11h7M8.5 15h7"/></symbol>
  <symbol id="find" viewBox="0 0 24 24"><circle cx="10" cy="7.5" r="4"/><path d="M3 21v-1.500a6 6 0 0 1 6-6h1.500"/><circle cx="16.500" cy="16.500" r="3.200"/><path d="m19 19 2.500 2.500"/></symbol>
  <symbol id="grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7.500" height="7.500" rx="1.500"/><rect x="13.500" y="3" width="7.500" height="7.500" rx="1.500"/><rect x="3" y="13.500" width="7.500" height="7.500" rx="1.500"/><path d="M17.300 13.500v7.500M13.500 17.300H21"/></symbol>
  <symbol id="steth" viewBox="0 0 24 24"><path d="M5 3H3.500v5.500a5 5 0 0 0 10 0V3H12M8.500 13.500V16a5.500 5.500 0 0 0 11 0v-2.500"/><circle cx="19.500" cy="11" r="2.300"/></symbol>
  <symbol id="baby" viewBox="0 0 24 24"><circle cx="12" cy="12.500" r="8.500"/><path d="M9 12h.01M15 12h.01M9.500 15.800c1.500 1.200 3.500 1.200 5 0M12 4c-1.200 1.500-.3 3.200 1.500 2.800"/></symbol>
  <symbol id="drop" viewBox="0 0 24 24"><path d="M12 2.500s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z"/><path d="M8.500 15a3.500 3.500 0 0 0 3.500 3.500"/></symbol>
  <symbol id="brain" viewBox="0 0 24 24"><path d="M12 5a3 3 0 0 0-6 .2A4 4 0 0 0 3.500 11a4 4 0 0 0 .8 6.300A3.800 3.800 0 0 0 12 18zM12 5a3 3 0 0 1 6 .2 4 4 0 0 1 2.500 5.800 4 4 0 0 1-.8 6.300A3.800 3.800 0 0 1 12 18zM8 10.500c1.200 0 2 .8 2 2M16 10.500c-1.200 0-2 .8-2 2"/></symbol>
  <symbol id="talk" viewBox="0 0 24 24"><path d="M21 11.500a8.500 8 0 0 1-12.300 7.200L3 20.500l1.800-5A8 8 0 1 1 21 11.500z"/><path d="M12.500 15s-3.500-2-3.500-4.200c0-2 2.600-2.400 3.500-.7.900-1.700 3.500-1.300 3.500.7 0 2.200-3.500 4.200-3.500 4.200z"/></symbol>
  <symbol id="go" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
  <symbol id="ok" viewBox="0 0 24 24"><path d="m4 12.500 5.500 5.500L20 7"/></symbol>
  <symbol id="moon" viewBox="0 0 24 24"><path d="M20.500 14A8.800 8.800 0 1 1 10 3.500 7 7 0 0 0 20.500 14z"/><path d="M15 4h4l-4 4.500h4"/></symbol>
  <symbol id="temp" viewBox="0 0 24 24"><path d="M14 14.500V5a2.500 2.500 0 0 0-5 0v9.500a4.500 4.500 0 1 0 5 0zM11.500 9v8M17.500 5H20M17.500 9H20"/></symbol>
  <symbol id="heart" viewBox="0 0 24 24"><path d="M12 21S3 15.500 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.500-9 12-9 12z"/><path d="M4 12h4l2-3 3 6 2-3h5"/></symbol>
  <symbol id="logo" viewBox="0 0 48 48"><path d="M13 38a10 10 0 0 1-1.500-19.900A13 13 0 0 1 36.700 20 9.200 9.200 0 0 1 35.500 38z" fill="var(--primary)"/><path d="M21 19.500h6v5h5v6h-5v5h-6v-5h-5v-6h5z" fill="#fff"/></symbol>
  <symbol id="user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.500"/><path d="M3.500 21a8.500 7 0 0 1 17 0"/></symbol>
  <symbol id="star" viewBox="0 0 24 24"><path d="m12 2.800 2.900 5.900 6.500.900-4.700 4.600 1.100 6.500L12 17.600l-5.800 3.100 1.100-6.500L2.600 9.600l6.500-.900z"/></symbol>
  <symbol id="check" viewBox="0 0 24 24"><path d="m4.500 12.500 5 5 10-11"/></symbol>
  <symbol id="chart" viewBox="0 0 24 24"><path d="M4 20.500h16M7 17v-5M12 17V5M17 17V9"/></symbol>
  <symbol id="copy" viewBox="0 0 24 24"><rect x="8.500" y="8.500" width="12" height="12" rx="2"/><path d="M15.500 8.500v-3a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/></symbol>
  <symbol id="back" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></symbol>
  <symbol id="out" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></symbol>
  <symbol id="week" viewBox="0 0 24 24"><rect x="3" y="4.500" width="18" height="17" rx="2"/><path d="M8 2.500v4M16 2.500v4M3 10h18M9 10v11.500M15 10v11.500"/></symbol>
</svg>`;
document.body.insertAdjacentHTML("afterbegin", ICONS);

// ===== KHUNG TRANG CỦA KHÁCH, BỆNH NHÂN =====
// dangO: tên file của mục đang mở. coThanh: có thanh nút dưới đáy màn hình điện thoại hay không
function dungTrang(dangO, coThanh = true) {
  const bn = benhNhan();
  const muc = [["bac-si.html", "Tìm bác sĩ"], ["landing.html#chuyen-khoa", "Chuyên khoa"], ["gioi-thieu.html", "Giới thiệu"], ["landing.html#tin-tuc", "Tin tức"], ["landing.html#lien-he", "Liên hệ"]];
  // Đăng nhập rồi thì thêm mục Lịch hẹn, bớt mục Tin tức cho menu khỏi chật
  if (bn) muc.splice(1, 3, ["lich-cua-toi.html", "Lịch hẹn của tôi"], muc[1], muc[2]);
  const link = muc.map(([h, t]) => `<a href="${h}"${h === dangO ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  $("main").insertAdjacentHTML("beforebegin", `
    <div class="top"><div class="wrap"><span class="place">Mở cửa thứ 2 đến thứ 7, 8:00 – 17:00</span>
      <div class="calls"><a href="tel:02855501234">${icon("phone")}028 5550 1234</a><a class="sos" href="tel:115">${icon("plus")}Cấp cứu 115</a></div></div></div>
    <header class="site"><div class="wrap">
      <a class="logo" href="landing.html"><svg aria-hidden="true"><use href="#logo"/></svg>Phòng khám<br>Mây Xanh</a>
      <button class="btn line menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav class="main" id="nav" aria-label="Menu chính">${link}${bn ? "" : '<a href="dang-nhap.html">Đăng nhập</a>'}</nav>
      ${bn ? `<details class="me"><summary aria-label="Tài khoản của ${sach(bn.ten)}">${icon("user")}<span>${sach(bn.ten)}</span></summary>
        <ul><li><a href="ho-so.html">Hồ sơ cá nhân</a></li><li><a href="lich-cua-toi.html">Lịch hẹn của tôi</a></li><li><button type="button" id="thoat">Đăng xuất</button></li></ul></details>` : ""}
      <a class="btn book" href="bac-si.html">Đặt lịch khám</a>
    </div></header>`);
  $("main").insertAdjacentHTML("afterend", `
    <footer class="site"><div class="wrap"><div class="cols">
      <div><h3>Phòng khám Mây Xanh</h3><p>123 Đường Mẫu, TP. Hồ Chí Minh<br>Thứ 2 đến thứ 7, 8:00 – 17:00</p>
        <div class="sosbox"><a class="btn white" href="tel:02855501234">Hotline 028 5550 1234</a><a class="btn red" href="tel:115">Cấp cứu 115</a></div></div>
      <div><h3>Dành cho bệnh nhân</h3><ul><li><a href="bac-si.html">Đặt lịch khám</a></li><li><a href="lich-cua-toi.html">Lịch hẹn của tôi</a></li><li><a href="tra-cuu.html">Tra cứu lịch đặt nhanh</a></li><li><a href="landing.html#chuyen-khoa">Gợi ý chuyên khoa</a></li></ul></div>
      <div><h3>Phòng khám</h3><ul><li><a href="gioi-thieu.html">Giới thiệu</a></li><li><a href="bac-si.html">Bác sĩ</a></li><li><a href="landing.html#tin-tuc">Tin tức</a></li></ul></div>
    </div><small>Bản thiết kế thử. Tên người, địa chỉ, số điện thoại, đánh giá, tin tức và sự kiện đều là dữ liệu mẫu.</small></div></footer>
    ${coThanh ? `<div class="bar"><a class="btn line" href="tel:02855501234">${icon("phone")}Gọi</a><a class="btn" href="bac-si.html">Đặt lịch khám</a></div>` : ""}`);
  document.body.classList.toggle("has-bar", coThanh);

  const nav = $("#nav"), nut = $(".menu");
  const dong = () => { nav.classList.remove("open"); nut.setAttribute("aria-expanded", "false"); };
  nut.addEventListener("click", () => nut.setAttribute("aria-expanded", nav.classList.toggle("open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && dong());
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (nav.classList.contains("open")) { dong(); nut.focus(); }
    const me = $(".me[open]"); if (me) { me.open = false; $("summary", me).focus(); }
  });
  document.addEventListener("click", (e) => { const me = $(".me[open]"); if (me && !me.contains(e.target)) me.open = false; });
  $("#thoat")?.addEventListener("click", () => { ghi("benh-nhan", null); location.href = "landing.html"; });
}

// ===== KHUNG TRANG CỦA NHÂN VIÊN =====
// vai: "bac-si" hoặc "admin"; dangO: tên file đang mở
function dungTrangNhanVien(vai, dangO) {
  const muc = vai === "admin"
    ? [["admin-lich-hen.html", "Lịch hẹn", "cal"], ["admin-bac-si.html", "Bác sĩ", "steth"], ["admin-chuyen-khoa.html", "Chuyên khoa", "grid"], ["admin-thong-ke.html", "Thống kê", "chart"]]
    : [["bac-si-hom-nay.html", "Lịch khám", "cal"], ["gio-lam-viec.html", "Giờ làm việc", "clock"]];
  const [ten, phu] = vai === "admin" ? ["Lễ tân", "admin@clinic.test"] : [`BS. ${BAC_SI[0].ten}`, BAC_SI[0].khoa];
  document.body.classList.add("nv");
  $("main").insertAdjacentHTML("beforebegin", `<aside class="ben">
    <div class="logo"><svg aria-hidden="true"><use href="#logo"/></svg>Phòng khám<br>Mây Xanh</div>
    <nav aria-label="Menu ${vai === "admin" ? "quản lý" : "bác sĩ"}">${muc.map(([h, t, i]) => `<a href="${h}"${h === dangO ? ' aria-current="page"' : ""}>${icon(i)}${t}</a>`).join("")}</nav>
    <div class="ai-day"><p><b>${sach(ten)}</b><br><span class="muted">${sach(phu)}</span></p><a href="staff-dang-nhap.html">${icon("out")}Đăng xuất</a></div></aside>`);
}
// Nút có data-dong nằm trong hộp thoại thì đóng hộp thoại đó
document.addEventListener("click", (e) => { if (e.target.closest("[data-dong]")) e.target.closest("dialog").close(); });
