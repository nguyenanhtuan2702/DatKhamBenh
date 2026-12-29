import CalendarIcon from "@mui/icons-material/CalendarMonthOutlined";
import { StaffLayout, type StaffMenuItem } from "./StaffLayout";

// Bước 6 thêm mục Giờ làm việc
const menu: StaffMenuItem[] = [{ to: "/doctor", label: "Lịch khám", icon: <CalendarIcon /> }];

export function DoctorLayout() {
  return <StaffLayout menu={menu} roleName="Bác sĩ" />;
}
