// Giao diện chung của cả web: theme Biển sớm, lấy từ docs/prototype/style.css.
// Muốn đổi màu, đổi cỡ nút thì sửa ở đây, đừng sửa ở từng trang.
import { createTheme } from "@mui/material/styles";
import { viVN } from "@mui/material/locale"; // chữ có sẵn trong MUI chuyển sang tiếng Việt

// Mấy màu MUI không có chỗ để, file nào cần thì import
export const colors = {
  soft: "#d9eeee", // nền nhạt
  deep: "#0a4a51", // nền đậm: đầu trang, chân trang
  field: "#7d959e", // viền ô nhập
  line: "#d5e2e5", // đường kẻ
};

export const theme = createTheme(
  {
    palette: {
      primary: { main: "#0b6b74", dark: "#084f56" },
      error: { main: "#b3261e", dark: "#8f1d17" },
      warning: { main: "#7a4b00" },
      success: { main: "#1d6b3f" },
      text: { primary: "#17303a", secondary: "#4b616b" },
      background: { default: "#f6fbfb", paper: "#ffffff" },
      divider: colors.line,
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      // clamp(nhỏ nhất, theo bề ngang màn hình, lớn nhất): chữ tự co lại trên điện thoại
      h1: { fontSize: "clamp(30px, 3.6vw, 42px)", lineHeight: 1.2, fontWeight: 700 },
      h2: { fontSize: "clamp(25px, 2.6vw, 32px)", lineHeight: 1.25, fontWeight: 700 },
      h3: { fontSize: 20, lineHeight: 1.35, fontWeight: 700 },
      body1: { fontSize: 17, lineHeight: 1.6 },
      body2: { fontSize: 16, lineHeight: 1.5 },
      button: { fontSize: 17, fontWeight: 600, lineHeight: 1.3, textTransform: "none" }, // không viết hoa hết
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true }, // nút phẳng, không đổ bóng
        styleOverrides: {
          root: { minHeight: 54, padding: "10px 26px", borderWidth: 2, "&:hover": { borderWidth: 2 } },
          sizeSmall: { minHeight: 46, padding: "8px 18px", fontSize: 16 },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: { backgroundColor: "#fff" },
          input: { height: "auto", padding: "12px 16px", minHeight: 30, boxSizing: "content-box" },
          notchedOutline: { borderColor: colors.field },
        },
      },
      MuiFormHelperText: {
        styleOverrides: { root: { marginInline: 0, fontSize: 16, lineHeight: 1.5 } },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            fontSize: 16,
            alignItems: "center",
            // variants: mỗi loại thông báo một màu
            variants: [
              { props: { severity: "error" }, style: { backgroundColor: "#fbe9e7", color: "#b3261e" } },
              { props: { severity: "warning" }, style: { backgroundColor: "#fdf0d2", color: "#7a4b00" } },
              { props: { severity: "success" }, style: { backgroundColor: "#dff2e5", color: "#1d6b3f" } },
              { props: { severity: "info" }, style: { backgroundColor: colors.soft, color: "#17303a" } },
            ],
          },
        },
      },
      MuiLink: {
        defaultProps: { underline: "always" },
        styleOverrides: { root: { fontWeight: 600, textUnderlineOffset: 4 } },
      },
    },
  },
  viVN,
);
