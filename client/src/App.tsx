import { CssBaseline, ThemeProvider } from "@mui/material";
import { RouterProvider } from "react-router/dom";
import { AuthProvider } from "./context/AuthProvider";
import { router } from "./routes/router";
import { theme } from "./theme";

// Các lớp bọc của cả web, từ ngoài vào: giao diện, người đang đăng nhập, các trang.
// CssBaseline: xóa những kiểu mặc định khác nhau giữa các trình duyệt
export function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  );
}
