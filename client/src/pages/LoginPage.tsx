import { Alert, Container, Link as MuiLink, Typography } from "@mui/material";
import { Link, useLocation } from "react-router";
import { CLINIC } from "../constants";
import { useAuth } from "../context/AuthContext";
import { LoginForm } from "./LoginForm";

// Trang đăng nhập của bệnh nhân (UC02). Nút Google thêm ở Bước 12
export function LoginPage() {
  const { loginPatient } = useAuth();
  const location = useLocation();
  // Trang đăng ký gửi email qua đây sau khi tạo tài khoản xong
  const registeredEmail: string | undefined = location.state?.registeredEmail;

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 6 } }}>
      <title>Đăng nhập – Phòng khám Mây Xanh</title>
      <Typography variant="h1">Đăng nhập</Typography>
      <Typography color="textSecondary" sx={{ mt: 1.25 }}>
        Đăng nhập để đặt lịch và xem lịch hẹn của bạn.
      </Typography>
      {registeredEmail && (
        <Alert severity="success" sx={{ mt: 3 }}>
          Tạo tài khoản xong rồi. Bạn đăng nhập để bắt đầu.
        </Alert>
      )}
      <LoginForm
        onLogin={loginPatient}
        defaultEmail={registeredEmail}
        disabledHelp={`Cần hỗ trợ thì gọi ${CLINIC.phone}.`}
      />
      <Typography sx={{ mt: 3, textAlign: "center" }}>
        Chưa có tài khoản?{" "}
        {/* state: mang theo trang cần quay lại qua trang đăng ký */}
        <MuiLink component={Link} to="/register" state={location.state}>
          Đăng ký
        </MuiLink>
      </Typography>
    </Container>
  );
}
