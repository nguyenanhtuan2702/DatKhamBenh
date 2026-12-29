import CalendarIcon from "@mui/icons-material/CalendarMonthOutlined";
import { StaffLayout, type StaffMenuItem } from "./StaffLayout";

// Bước 5 thêm Bác sĩ, Chuyên khoa; Bước 9 thêm Thống kê
const menu: StaffMenuItem[] = [{ to: "/admin", label: "Lịch hẹn", icon: <CalendarIcon /> }];

export function AdminLayout() {
  return <StaffLayout menu={menu} roleName="Admin / Lễ tân" />;
}
