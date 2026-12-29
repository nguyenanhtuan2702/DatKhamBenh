import { Button, Container, Typography } from "@mui/material";
import { Link } from "react-router";

interface ScreenMessageProps {
  title: string;
  text: string;
  linkText: string;
  to: string;
}

// Trang chỉ có một câu báo và một nút, dùng cho lỗi 403, 404
export function ScreenMessage({ title, text, linkText, to }: ScreenMessageProps) {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <title>{`${title} – Phòng khám Mây Xanh`}</title>
      <Typography variant="h1">{title}</Typography>
      <Typography color="textSecondary" sx={{ my: 2 }}>
        {text}
      </Typography>
      <Button variant="contained" component={Link} to={to}>
        {linkText}
      </Button>
    </Container>
  );
}
