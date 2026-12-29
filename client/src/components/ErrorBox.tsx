import { Button, Paper, Typography } from "@mui/material";

interface ErrorBoxProps {
  message: string;
  onRetry: () => void; // chạy khi bấm "Thử lại"
}

// Lúc tải dữ liệu bị lỗi
export function ErrorBox({ message, onRetry }: ErrorBoxProps) {
  return (
    <Paper variant="outlined" role="alert" sx={{ p: 3, my: 3 }}>
      <Typography>{message}</Typography>
      <Button variant="contained" onClick={onRetry} sx={{ mt: 2 }}>
        Thử lại
      </Button>
    </Paper>
  );
}
