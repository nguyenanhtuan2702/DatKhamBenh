import { Box, type SxProps } from "@mui/material";
import { colors } from "../theme";

// Ô vuông có chữ cái đầu của tên, vì chưa có ảnh bác sĩ.
// "Trần Quang Minh" thì lấy QM, là tên lót và tên
export function DoctorAvatar({ name, sx }: { name: string; sx?: SxProps }) {
  const letters = name
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    // aria-hidden: tên đã ghi ngay bên cạnh, trình đọc màn hình khỏi đọc hai lần
    <Box
      aria-hidden
      sx={{
        display: "grid",
        placeItems: "center",
        bgcolor: colors.soft,
        color: colors.deep,
        fontWeight: 700,
        ...(sx as object),
      }}
    >
      {letters}
    </Box>
  );
}
