import { yupResolver } from "@hookform/resolvers/yup";
import { Alert, Box, Button } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FormField } from "../components/FormField";
import { useAuth } from "../context/AuthContext";
import { type LoginForm as LoginValues, loginSchema } from "../schemas/authSchema";
import { getErrorMessage, getErrorStatus, showFieldErrors } from "../utils/apiError";

interface LoginFormProps {
  onLogin: (email: string, password: string) => Promise<void>;
  disabledHelp: string; // câu hướng dẫn khi tài khoản bị ngừng
  defaultEmail?: string; // vừa đăng ký xong thì điền sẵn email
}

// Form đăng nhập, trang bệnh nhân và trang nhân viên dùng chung
export function LoginForm({ onLogin, disabledHelp, defaultEmail = "" }: LoginFormProps) {
  const { expired } = useAuth();
  const [error, setError] = useState<string | null>(
    expired ? "Phiên đăng nhập đã hết hạn. Bạn đăng nhập lại nhé." : null,
  );
  const form = useForm<LoginValues>({
    resolver: yupResolver(loginSchema), // kiểm tra bằng Yup
    defaultValues: { email: defaultEmail, password: "" },
  });

  // Chỉ chạy khi mọi ô đã đúng. Đăng nhập được thì GuestOnly tự chuyển trang
  async function onSubmit({ email, password }: LoginValues) {
    setError(null);
    try {
      await onLogin(email, password);
    } catch (err) {
      if (showFieldErrors(err, form)) return;
      const message = getErrorMessage(err);
      setError(getErrorStatus(err) === 403 ? `${message}. ${disabledHelp}` : message);
    }
  }

  return (
    // noValidate: tắt câu báo lỗi có sẵn của trình duyệt, dùng của mình
    <Box component="form" noValidate onSubmit={form.handleSubmit(onSubmit)} sx={{ mt: 3 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2.25 }}>
          {error}
        </Alert>
      )}
      <FormField form={form} name="email" label="Email" type="email" autoComplete="email" />
      <FormField
        form={form}
        name="password"
        label="Mật khẩu"
        type="password"
        autoComplete="current-password"
      />
      {/* loading: đang gửi thì khóa nút, bấm hai lần cũng không gửi hai lần */}
      <Button type="submit" variant="contained" fullWidth loading={form.formState.isSubmitting}>
        Đăng nhập
      </Button>
    </Box>
  );
}
