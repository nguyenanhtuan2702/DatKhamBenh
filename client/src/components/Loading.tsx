import { Box, CircularProgress, Typography } from "@mui/material";

// Lúc đang tải dữ liệu
export function Loading() {
  return (
    <Box role="status" sx={{ display: "flex", alignItems: "center", gap: 2, py: 6 }}>
      <CircularProgress size={28} aria-hidden />
      <Typography color="textSecondary">Đang tải...</Typography>
    </Box>
  );
}
