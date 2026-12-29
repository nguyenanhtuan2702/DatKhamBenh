import { yupResolver } from "@hookform/resolvers/yup";
import { Alert, Box, Button, Container, Snackbar, Typography } from "@mui/material";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { ErrorBox } from "../components/ErrorBox";
import { FormField } from "../components/FormField";
import { Loading } from "../components/Loading";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";
import { type ProfileForm as ProfileValues, profileSchema } from "../schemas/patientSchema";
import { getPatient, updatePatient } from "../services/patientService";
import type { Patient } from "../types/patient";
import { getErrorMessage, showFieldErrors } from "../utils/apiError";
import { formatPhone, getToday } from "../utils/format";

// Trang hồ sơ cá nhân của bệnh nhân (UC04)
export function ProfilePage() {
  const { user } = useAuth();
  const patientId = user?.patientId ?? 0; // RequireRole đã chặn, vào được đây chắc chắn có mã
  // useCallback: giữ nguyên một hàm giữa các lần vẽ lại, useFetch cần vậy
  const load = useCallback(() => getPatient(patientId), [patientId]);
  const { data: patient, error, loading, reload } = useFetch(load);

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 6 } }}>
      <title>Hồ sơ cá nhân – Phòng khám Mây Xanh</title>
      <Typography variant="h1">Hồ sơ cá nhân</Typography>
      <Typography color="textSecondary" sx={{ mt: 1.25 }}>
        Bác sĩ và lễ tân dùng thông tin này để liên hệ khi bạn có lịch khám.
      </Typography>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {/* Có dữ liệu rồi mới hiện form, để các ô có sẵn thông tin ngay từ đầu */}
      {!loading && patient && <ProfileForm patient={patient} />}
    </Container>
  );
}

// Đổi hồ sơ server trả về thành giá trị cho các ô nhập. Ô nhập không nhận null nên đổi thành ""
const toFormValues = (patient: Patient): ProfileValues => ({
  fullName: patient.fullName,
  phone: formatPhone(patient.phone ?? ""),
  dateOfBirth: patient.dateOfBirth ?? "",
});

function ProfileForm({ patient }: { patient: Patient }) {
  const { changeName } = useAuth();
  const [saved, setSaved] = useState(patient); // hồ sơ đang lưu ở server
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState(""); // câu báo nhỏ dưới đáy màn hình, rỗng là không hiện
  const form = useForm<ProfileValues>({
    resolver: yupResolver(profileSchema),
    defaultValues: toFormValues(patient),
  });

  async function onSubmit(data: ProfileValues) {
    setError(null);
    try {
      const updated = await updatePatient(patient.id, data);
      setSaved(updated);
      form.reset(toFormValues(updated)); // lấy đúng dữ liệu server vừa lưu
      changeName(updated.fullName);
      setNotice("Đã lưu hồ sơ");
    } catch (err) {
      // Lỗi thì giữ nguyên những gì đang gõ để bấm lại
      if (!showFieldErrors(err, form)) setError(getErrorMessage(err));
    }
  }

  // Bấm Hủy: trả các ô về thông tin đang lưu
  function handleCancel() {
    form.reset(toFormValues(saved));
    setError(null);
    setNotice("Đã giữ thông tin cũ");
  }

  return (
    <Box component="form" noValidate onSubmit={form.handleSubmit(onSubmit)} sx={{ mt: 3.5 }}>
      {(!saved.phone || !saved.dateOfBirth) && (
        <Alert severity="warning" sx={{ mb: 2.5 }}>
          Cần có số điện thoại và ngày sinh thì mới đặt lịch được.
        </Alert>
      )}
      <Typography sx={{ fontWeight: 600 }}>Email đăng nhập</Typography>
      <Typography sx={{ overflowWrap: "anywhere" }}>{saved.email}</Typography>
      <Typography color="textSecondary" variant="body2" sx={{ mb: 2.25 }}>
        Email không đổi được.
      </Typography>
      <FormField form={form} name="fullName" label="Họ và tên" autoComplete="name" />
      <Box
        sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, columnGap: 2.25 }}
      >
        <FormField form={form} name="phone" label="Số điện thoại" type="tel" autoComplete="tel" />
        <FormField
          form={form}
          name="dateOfBirth"
          label="Ngày sinh"
          type="date"
          autoComplete="bday"
          max={getToday()}
        />
      </Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 1.5, mt: 1 }}>
        <Button type="submit" variant="contained" loading={form.formState.isSubmitting}>
          Lưu thay đổi
        </Button>
        <Button variant="outlined" onClick={handleCancel} disabled={form.formState.isSubmitting}>
          Hủy
        </Button>
      </Box>
      <Snackbar
        open={notice !== ""}
        message={notice}
        autoHideDuration={3500}
        onClose={() => setNotice("")}
      />
    </Box>
  );
}
