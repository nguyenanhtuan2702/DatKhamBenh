import MenuIcon from "@mui/icons-material/Menu";
import { Box, Button, IconButton, Menu, MenuItem } from "@mui/material";
import { useState } from "react";
import { Link, useLocation } from "react-router";

// Các mục trên menu, làm tới bước nào thì thêm bước đó
const items = [
  { to: "/doctors", label: "Tìm bác sĩ" },
  { to: "/#specialties", label: "Chuyên khoa" },
];

// Menu của khách và bệnh nhân. Màn hình rộng thì xếp ngang, điện thoại và máy tính bảng thì gom vào một nút.
export function MainNav() {
  const { pathname } = useLocation();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null); // null là menu đang đóng
  // aria-current: trình đọc màn hình biết đang ở trang nào, mình cũng dựa vào đó để tô màu
  const current = (to: string) => (pathname === to ? "page" : undefined);

  return (
    <>
      <Box component="nav" aria-label="Menu chính" sx={{ display: { xs: "none", md: "flex" } }}>
        {items.map((item) => (
          <Button
            key={item.to}
            component={Link}
            to={item.to}
            size="small"
            aria-current={current(item.to)}
            sx={{
              px: 1.5,
              fontWeight: 500,
              color: "text.primary",
              whiteSpace: "nowrap",
              "&[aria-current]": { color: "primary.main", fontWeight: 600 },
            }}
          >
            {item.label}
          </Button>
        ))}
      </Box>

      <IconButton
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-label="Mở menu"
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        sx={{ display: { md: "none" }, order: 1, width: 46, height: 46, color: "text.primary" }}
      >
        <MenuIcon />
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={anchor !== null}
        onClose={() => setAnchor(null)}
        slotProps={{ paper: { sx: { mt: 1, width: 230 } } }}
      >
        {items.map((item) => (
          <MenuItem
            key={item.to}
            component={Link}
            to={item.to}
            onClick={() => setAnchor(null)}
            aria-current={current(item.to)}
            sx={{ py: 1.5 }}
          >
            {item.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
