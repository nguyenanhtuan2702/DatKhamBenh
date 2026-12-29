import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import { Box, Button, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { NavLink, Outlet } from "react-router";
import { Logo } from "../components/Logo";
import { useAuth } from "../context/AuthContext";
import { colors } from "../theme";

export interface StaffMenuItem {
  to: string;
  label: string;
  icon: ReactNode;
}

// Khung trang của nhân viên: menu bên trái, nội dung bên phải.
// Bác sĩ và admin dùng chung, chỉ khác danh sách menu.
// Ba cỡ màn hình, giống docs/prototype:
//   xs (dưới 900px): menu nằm ngang ở đầu trang
//   md (từ 900px):   menu trái hẹp, icon nằm trên chữ
//   lg (từ 1200px):  menu trái rộng
export function StaffLayout({ menu, roleName }: { menu: StaffMenuItem[]; roleName: string }) {
  const { user, logout } = useAuth();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: { xs: "block", md: "grid" },
        gridTemplateColumns: { md: "108px 1fr", lg: "250px 1fr" },
      }}
    >
      <Box
        component="aside"
        sx={{
          bgcolor: "background.paper",
          borderColor: "divider",
          borderStyle: "solid",
          borderWidth: { xs: "0 0 1px", md: "0 1px 0 0" },
          display: "flex",
          flexDirection: { xs: "row", md: "column" },
          flexWrap: { xs: "wrap", md: "nowrap" },
          alignItems: { xs: "center", md: "stretch" },
          position: { md: "sticky" },
          top: 0,
          height: { md: "100vh" },
          p: { xs: "12px 20px", md: "20px 8px", lg: "24px 16px" },
        }}
      >
        <Box sx={{ mr: { xs: "auto", md: 0 }, alignSelf: { md: "center", lg: "flex-start" } }}>
          {/* Menu hẹp thì chỉ để hình, không để tên */}
          <Box sx={{ display: { xs: "block", md: "none", lg: "block" } }}>
            <Logo />
          </Box>
          <Box sx={{ display: { xs: "none", md: "block", lg: "none" } }}>
            <Logo hideName />
          </Box>
        </Box>

        <Box
          component="nav"
          aria-label="Menu chính"
          sx={{
            display: "flex",
            flexDirection: { xs: "row", md: "column" },
            flexWrap: "wrap",
            gap: 0.75,
            mt: { xs: 1, md: 3 },
            order: { xs: 3, md: 0 }, // điện thoại: menu xuống hàng dưới, sau nút Đăng xuất
            width: "100%",
          }}
        >
          {menu.map((item) => (
            // NavLink tự gắn aria-current="page" khi đang ở trang đó. end: phải đúng y địa chỉ này
            <Box key={item.to} component={NavLink} to={item.to} end sx={menuItem}>
              {item.icon}
              {item.label}
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            mt: { md: "auto" },
            pt: { md: 2 },
            borderTop: { md: `1px solid ${colors.line}` },
          }}
        >
          <Box sx={{ display: { xs: "none", lg: "block" }, px: 1.75, mb: 1 }}>
            <Typography sx={{ fontWeight: 700, overflowWrap: "anywhere" }}>
              {user?.fullName}
            </Typography>
            <Typography color="textSecondary" variant="body2">
              {roleName}
            </Typography>
          </Box>
          {/* Đăng xuất xong RequireRole tự đưa về /staff/login */}
          <Button
            onClick={logout}
            startIcon={<LogoutIcon />}
            sx={{
              width: { md: "100%" },
              // Menu hẹp: icon nằm trên chữ, giống các mục menu
              flexDirection: { md: "column", lg: "row" },
              gap: { md: 0.5, lg: 0 },
              "& .MuiButton-startIcon": { m: { md: 0, lg: "0 8px 0 -4px" } },
              color: "text.primary",
              fontWeight: 500,
              justifyContent: { lg: "flex-start" },
              px: { xs: 1, lg: 1.75 },
              fontSize: { md: 15, lg: 17 },
            }}
          >
            Đăng xuất
          </Button>
        </Box>
      </Box>

      <Box component="main" sx={{ p: { xs: "24px 20px 56px", lg: "32px 48px 64px" }, minWidth: 0 }}>
        <Outlet />
      </Box>
    </Box>
  );
}

const menuItem = {
  display: "flex",
  flexDirection: { xs: "row", md: "column", lg: "row" },
  alignItems: "center",
  gap: { xs: 1, md: 0.5, lg: 1.5 },
  minHeight: { xs: 48, md: 72, lg: 52 },
  px: { xs: 1.75, md: 0.5, lg: 1.75 },
  justifyContent: { md: "center", lg: "flex-start" },
  fontSize: { xs: 16, md: 15, lg: 17 },
  fontWeight: 500,
  textAlign: "center",
  color: "text.primary",
  textDecoration: "none",
  borderRadius: "12px",
  "&:hover": { bgcolor: "background.default" },
  "&[aria-current=page]": { bgcolor: colors.soft, color: colors.deep, fontWeight: 600 },
};
