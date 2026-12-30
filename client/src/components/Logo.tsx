import { Box } from "@mui/material";

// Hình đám mây có dấu cộng, kèm tên phòng khám
export function Logo({ hideName = false }: { hideName?: boolean }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: { xs: 1, md: 1.5 },
        fontSize: { xs: 17, md: 20 },
        fontWeight: 700,
        lineHeight: 1.2,
        whiteSpace: "nowrap",
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 48 48"
        aria-hidden
        sx={{ width: { xs: 36, md: 44 }, height: { xs: 36, md: 44 }, flex: "none" }}
      >
        <path
          d="M13 38a10 10 0 0 1-1.500-19.900A13 13 0 0 1 36.700 20 9.200 9.200 0 0 1 35.500 38z"
          fill="#0b6b74"
        />
        <path d="M21 19.500h6v5h5v6h-5v5h-6v-5h-5v-6h5z" fill="#fff" />
      </Box>
      {!hideName && (
        // Điện thoại rất hẹp thì chỉ còn hình, chừa chỗ cho nút Đăng nhập và nút menu
        <Box component="span" sx={{ "@media (max-width: 359px)": { display: "none" } }}>
          Phòng khám
          <br />
          Mây Xanh
        </Box>
      )}
    </Box>
  );
}
