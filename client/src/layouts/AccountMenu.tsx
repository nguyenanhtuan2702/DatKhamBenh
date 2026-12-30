import PersonIcon from "@mui/icons-material/PersonOutlined";
import { Box, Button, Menu, MenuItem } from "@mui/material";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { HOME_BY_ROLE } from "../constants";
import type { User } from "../types/auth";

// Nút có tên người dùng ở góc phải, bấm vào thì mở menu
export function AccountMenu({ user }: { user: User }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  // MUI cần biết menu bám vào nút nào. null là đang đóng
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const close = () => setAnchor(null);

  async function handleLogout() {
    close();
    // Về trang chủ trước rồi mới đăng xuất. Làm ngược lại mà đang ở trang Hồ sơ
    // thì RequireRole sẽ đẩy qua trang đăng nhập.
    // flushSync: vẽ xong trang chủ mới chạy tiếp dòng dưới
    await navigate("/", { flushSync: true });
    await logout();
  }

  return (
    <>
      <Button
        variant="outlined"
        size="small"
        startIcon={<PersonIcon />}
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-label={`Tài khoản của ${user.fullName}`}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        sx={{
          color: "text.primary",
          borderColor: "divider",
          minWidth: 0,
          px: { xs: 1.5, sm: 2.25 },
          "& .MuiButton-startIcon": { m: { xs: 0, sm: "0 8px 0 -4px" } },
        }}
      >
        {/* Tên dài thì cắt bớt bằng dấu ... */}
        <Box
          component="span"
          sx={{
            display: { xs: "none", sm: "block" }, // điện thoại chỉ để hình người cho vừa
            maxWidth: 220,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {user.fullName}
        </Box>
      </Button>
      <Menu
        anchorEl={anchor}
        open={anchor !== null}
        onClose={close}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ paper: { sx: { mt: 1, width: 230 } } }}
      >
        {user.role === "PATIENT" ? (
          <MenuItem component={Link} to="/profile" onClick={close} sx={{ py: 1.5 }}>
            Hồ sơ cá nhân
          </MenuItem>
        ) : (
          // Bác sĩ, admin cũng xem được trang tìm bác sĩ, bấm đây để về chỗ làm việc
          <MenuItem component={Link} to={HOME_BY_ROLE[user.role]} onClick={close} sx={{ py: 1.5 }}>
            Trang làm việc
          </MenuItem>
        )}
        <MenuItem onClick={handleLogout} sx={{ py: 1.5 }}>
          Đăng xuất
        </MenuItem>
      </Menu>
    </>
  );
}
