import { Typography } from "@mui/material";

// Trang tạm cho mục chưa làm, để thử đăng nhập và menu. Bước 8, 9 thay bằng trang thật
export function ComingSoonPage({ title }: { title: string }) {
  return (
    <>
      <title>{`${title} – Phòng khám Mây Xanh`}</title>
      <Typography variant="h1">{title}</Typography>
      <Typography color="textSecondary" sx={{ mt: 1.25 }}>
        Trang này đang làm.
      </Typography>
    </>
  );
}
