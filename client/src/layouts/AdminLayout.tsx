import CategoryIcon from "@mui/icons-material/CategoryOutlined";
import CalendarIcon from "@mui/icons-material/CalendarMonthOutlined";
import DoctorIcon from "@mui/icons-material/MedicalServicesOutlined";
import { StaffLayout, type StaffMenuItem } from "./StaffLayout";

// Bước 9 thêm Thống kê
const menu: StaffMenuItem[] = [
  { to: "/admin", label: "Lịch hẹn", icon: <CalendarIcon /> },
  { to: "/admin/doctors", label: "Bác sĩ", icon: <DoctorIcon /> },
  { to: "/admin/specialties", label: "Chuyên khoa", icon: <CategoryIcon /> },
];

export function AdminLayout() {
  return <StaffLayout menu={menu} roleName="Admin / Lễ tân" />;
}
