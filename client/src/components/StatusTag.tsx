import { Box } from "@mui/material";

// Nhãn cho biết đang hoạt động hay đang ẩn
export function StatusTag({ isActive, activeText }: { isActive: boolean; activeText: string }) {
  return (
    <Box
      component="span"
      sx={{
        px: 1.5,
        py: 0.5,
        borderRadius: "8px",
        fontSize: 15,
        fontWeight: 600,
        whiteSpace: "nowrap",
        bgcolor: isActive ? "#dff2e5" : "#e9eef0",
        color: isActive ? "success.main" : "#475a63",
      }}
    >
      {isActive ? activeText : "Đang ẩn"}
    </Box>
  );
}
