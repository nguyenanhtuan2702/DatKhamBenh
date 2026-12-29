import { yupResolver } from "@hookform/resolvers/yup";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  Link as MuiLink,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import { FormField } from "../components/FormField";
import { type RegisterForm, registerSchema } from "../schemas/authSchema";
import * as authService from "../services/authService";
import { getErrorMessage, showFieldErrors } from "../utils/apiError";
import { getToday } from "../utils/format";

// Trang đăng ký của bệnh nhân (UC01)
export function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm<RegisterForm>({
    resolver: yupResolver(registerSchema),
    defaultValues: { fullName: "", phone: "", dateOfBirth: "", email: "", password: "" },
  });

  async function onSubmit(data: RegisterForm) {
    setError(null);
    try {
      await authService.register(data);
      // Qua trang đăng nhập, điền sẵn email. replace: bấm Back không quay lại form đã gửi
      await navigate("/login", {
        state: { ...location.state, registeredEmail: data.email },
        replace: true,
      });
    } catch (err) {
      // Email trùng thì server báo riêng cho ô email, lỗi khác thì hiện chung phía trên nút
      if (!showFieldErrors(err, form)) setError(getErrorMessage(err));
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 6 } }}>
      <title>Đăng ký – Phòng khám Mây Xanh</title>
      <Typography variant="h1">Đăng ký</Typography>
      <Typography color="textSecondary" sx={{ mt: 1.25 }}>
        Tạo tài khoản một lần, những lần sau chỉ cần chọn giờ là đặt được.
      </Typography>

      <Box component="form" noValidate onSubmit={form.handleSubmit(onSubmit)} sx={{ mt: 3.5 }}>
        <FormField form={form} name="fullName" label="Họ và tên" autoComplete="name" />
        <Box
          sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, columnGap: 2.25 }}
        >
          <FormField
            form={form}
            name="phone"
            label="Số điện thoại"
            type="tel"
            autoComplete="tel"
          />
          <FormField
            form={form}
            name="dateOfBirth"
            label="Ngày sinh"
            type="date"
            autoComplete="bday"
            max={getToday()}
          />
        </Box>
        <FormField form={form} name="email" label="Email" type="email" autoComplete="email" />
        <FormField
          form={form}
          name="password"
          label="Mật khẩu"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          hint="Ít nhất 8 ký tự."
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={showPassword}
              onChange={(event) => setShowPassword(event.target.checked)}
            />
          }
          label="Hiện mật khẩu"
          sx={{ mt: -1 }}
        />
        {error && (
          <Alert severity="error" sx={{ mt: 1.5 }}>
            {error}
          </Alert>
        )}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          loading={form.formState.isSubmitting}
          sx={{ mt: 2 }}
        >
          Tạo tài khoản
        </Button>
      </Box>

      <Typography sx={{ mt: 3 }}>
        Đã có tài khoản?{" "}
        <MuiLink component={Link} to="/login" state={location.state}>
          Đăng nhập
        </MuiLink>
      </Typography>
    </Container>
  );
}
