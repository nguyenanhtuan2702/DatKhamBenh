import { createBrowserRouter } from "react-router";
import { ScreenMessage } from "../components/ScreenMessage";
import { AdminLayout } from "../layouts/AdminLayout";
import { DoctorLayout } from "../layouts/DoctorLayout";
import { PatientLayout } from "../layouts/PatientLayout";
import { ComingSoonPage } from "../pages/ComingSoonPage";
import { AdminDoctorsPage } from "../pages/admin/AdminDoctorsPage";
import { AdminSpecialtiesPage } from "../pages/admin/AdminSpecialtiesPage";
import { DoctorListPage } from "../pages/DoctorListPage";
import { DoctorPage } from "../pages/DoctorPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { ProfilePage } from "../pages/ProfilePage";
import { RegisterPage } from "../pages/RegisterPage";
import { StaffLoginPage } from "../pages/StaffLoginPage";
import { GuestOnly } from "./GuestOnly";
import { RequireRole } from "./RequireRole";
import { Root } from "./Root";

// Trang nào ở địa chỉ nào. Route lồng nhau: route cha bọc bên ngoài, route con hiện ở chỗ <Outlet />.
// Route không có path thì chỉ để bọc (layout, kiểm tra quyền), không thêm gì vào địa chỉ.
export const router = createBrowserRouter([
  {
    element: <Root />,
    // Trang bị lỗi khi đang vẽ thì hiện câu này thay vì màn hình trắng
    errorElement: (
      <ScreenMessage
        title="Trang bị lỗi"
        text="Bạn tải lại trang, hoặc quay về trang chủ."
        linkText="Về trang chủ"
        to="/"
      />
    ),
    children: [
      // ----- Khách và bệnh nhân -----
      {
        element: <PatientLayout />,
        children: [
          { path: "/", element: <HomePage /> },
          { path: "/doctors", element: <DoctorListPage /> },
          { path: "/doctors/:id", element: <DoctorPage /> }, // :id lấy bằng useParams
          {
            element: <GuestOnly />,
            children: [
              { path: "/login", element: <LoginPage /> },
              { path: "/register", element: <RegisterPage /> },
            ],
          },
          {
            element: <RequireRole role="PATIENT" />,
            children: [{ path: "/profile", element: <ProfilePage /> }],
          },
          {
            path: "*", // địa chỉ không có ở trên
            element: (
              <ScreenMessage
                title="Không có trang này"
                text="Địa chỉ bị sai, hoặc trang đã được chuyển đi."
                linkText="Về trang chủ"
                to="/"
              />
            ),
          },
        ],
      },

      // ----- Nhân viên -----
      {
        element: <GuestOnly />,
        children: [{ path: "/staff/login", element: <StaffLoginPage /> }],
      },
      {
        element: <RequireRole role="DOCTOR" />,
        children: [
          {
            element: <DoctorLayout />,
            children: [{ path: "/doctor", element: <ComingSoonPage title="Lịch khám" /> }],
          },
        ],
      },
      {
        element: <RequireRole role="ADMIN" />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              { path: "/admin", element: <ComingSoonPage title="Lịch hẹn" /> },
              { path: "/admin/doctors", element: <AdminDoctorsPage /> },
              { path: "/admin/specialties", element: <AdminSpecialtiesPage /> },
            ],
          },
        ],
      },
    ],
  },
]);
