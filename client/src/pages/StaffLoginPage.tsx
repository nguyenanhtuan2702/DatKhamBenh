import { Box, Paper, Typography } from "@mui/material";
import background from "../assets/staff-login-bg.svg";
import { Logo } from "../components/Logo";
import { useAuth } from "../context/AuthContext";
import { LoginForm } from "./LoginForm";

// Trang đăng nhập của bác sĩ và lễ tân, địa chỉ /staff/login. Trang chủ không có link tới đây.
export function StaffLoginPage() {
  const { loginStaff } = useAuth();

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        p: "24px 16px",
        // Hình phòng khám trong mây nằm trên nền chuyển màu
        background: `url(${background}) center / cover no-repeat, linear-gradient(#0a4a51, #0b6b74)`,
      }}
    >
      <title>Đăng nhập nhân viên – Phòng khám Mây Xanh</title>
      <meta name="robots" content="noindex" /> {/* không cho Google đưa trang này lên kết quả tìm */}
      <Paper
        sx={{
          width: "min(460px, 100%)",
          p: { xs: "28px 22px", sm: 5 },
          borderRadius: "16px",
          boxShadow: "0 24px 60px rgb(4 34 38 / .35)",
        }}
      >
        <Logo />
        <Typography variant="h1" sx={{ fontSize: 29, mt: 3.5 }}>
          Đăng nhập nhân viên
        </Typography>
        <Typography color="textSecondary">Dành cho bác sĩ và lễ tân.</Typography>
        <LoginForm onLogin={loginStaff} disabledHelp="Bạn liên hệ quản lý phòng khám." />
        <Typography
          color="textSecondary"
          variant="body2"
          sx={{ mt: 2.75, pt: 2.5, borderTop: 1, borderColor: "divider" }}
        >
          Chưa có tài khoản? Lễ tân sẽ tạo tài khoản và đưa mật khẩu ban đầu cho bạn.
        </Typography>
      </Paper>
    </Box>
  );
}
