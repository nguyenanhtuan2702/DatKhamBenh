import PlusIcon from "@mui/icons-material/Add";
import PhoneIcon from "@mui/icons-material/LocalPhoneOutlined";
import { Box, Button, Container, Link as MuiLink, Typography } from "@mui/material";
import { Link, Outlet, useLocation } from "react-router";
import { Logo } from "../components/Logo";
import { CLINIC } from "../constants";
import { useAuth } from "../context/AuthContext";
import { colors } from "../theme";
import { AccountMenu } from "./AccountMenu";
import { MainNav } from "./MainNav";

// Khung trang của khách và bệnh nhân: đầu trang, nội dung (Outlet), chân trang.
// Menu nằm ở MainNav.tsx.
export function PatientLayout() {
  const { status, user } = useAuth();
  // Nhớ trang đang xem, đăng nhập xong thì quay lại (xem GuestOnly).
  // Đang ở sẵn trang đăng nhập hay đăng ký thì giữ trang đã nhớ từ trước
  const location = useLocation();
  const isGuestPage = location.pathname === "/login" || location.pathname === "/register";
  const state = isGuestPage ? location.state : { from: location.pathname + location.search };

  return (
    // Cột cao bằng màn hình, nội dung ngắn thì chân trang vẫn nằm ở đáy
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <TopBar />

      <Box
        component="header"
        sx={{
          position: "sticky", // cuộn trang thì vẫn dính ở trên
          top: 0,
          zIndex: "appBar",
          bgcolor: "background.paper",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container
          sx={{ display: "flex", alignItems: "center", gap: 1.5, minHeight: { xs: 68, md: 80 } }}
        >
          <MuiLink
            component={Link}
            to="/"
            underline="none"
            sx={{ color: "inherit", mr: "auto" }}
            aria-label="Phòng khám Mây Xanh, về trang chủ"
          >
            <Logo />
          </MuiLink>

          <MainNav />

          {/* Đang hỏi server thì để trống, khỏi hiện nút Đăng nhập rồi giật qua tên người dùng */}
          {status !== "loading" &&
            (user ? (
              <AccountMenu user={user} />
            ) : (
              <>
                <Button
                  component={Link}
                  to="/login"
                  state={state}
                  variant="outlined"
                  size="small"
                  sx={navButton}
                >
                  Đăng nhập
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  state={state}
                  variant="contained"
                  size="small"
                  // Điện thoại không đủ chỗ cho hai nút, trang đăng nhập đã có link đăng ký
                  sx={{ ...navButton, display: { xs: "none", sm: "inline-flex" } }}
                >
                  Đăng ký
                </Button>
              </>
            ))}
        </Container>
      </Box>

      <Box component="main" sx={{ flex: 1 }}>
        <Outlet />
      </Box>

      <Footer />
    </Box>
  );
}

const navButton = { flex: "none", whiteSpace: "nowrap" };

// Dải trên cùng: giờ mở cửa và số điện thoại
function TopBar() {
  const callLink = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 1,
    px: 1.75,
    fontWeight: 600,
    whiteSpace: "nowrap",
    flex: { xs: 1, sm: "none" }, // điện thoại: hai số chia đôi bề ngang
  };
  return (
    <Box sx={{ bgcolor: colors.deep, color: "#fff", fontSize: { xs: 15, md: 16 } }}>
      <Container sx={{ display: "flex", minHeight: 48, px: { xs: 0, sm: 3 } }}>
        <Box sx={{ display: { xs: "none", sm: "flex" }, alignItems: "center", mr: "auto" }}>
          Mở cửa {CLINIC.openTime.replace("Thứ", "thứ")}
        </Box>
        <MuiLink href={CLINIC.phoneLink} color="inherit" underline="none" sx={callLink}>
          <PhoneIcon fontSize="small" />
          {CLINIC.phone}
        </MuiLink>
        <MuiLink
          href="tel:115"
          color="inherit"
          underline="none"
          sx={{ ...callLink, bgcolor: "error.main" }}
        >
          <PlusIcon fontSize="small" />
          Cấp cứu 115
        </MuiLink>
      </Container>
    </Box>
  );
}

function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: colors.deep, color: "#fff", py: 5 }}>
      <Container>
        <Typography variant="h3" component="p">
          Phòng khám Mây Xanh
        </Typography>
        <Typography sx={{ mt: 1 }}>
          {CLINIC.address}
          <br />
          {CLINIC.openTime}
        </Typography>
        <Typography
          variant="body2"
          sx={{ mt: 3, pt: 2.5, borderTop: "1px solid rgb(255 255 255 / .25)" }}
        >
          Đồ án tốt nghiệp. Tên người, địa chỉ, số điện thoại đều là dữ liệu mẫu.
        </Typography>
      </Container>
    </Box>
  );
}
