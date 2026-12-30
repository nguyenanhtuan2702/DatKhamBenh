import { yupResolver } from "@hookform/resolvers/yup";
import { Alert, Box, Button, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { ErrorBox } from "../../components/ErrorBox";
import { FormField } from "../../components/FormField";
import { Loading } from "../../components/Loading";
import { useFetch } from "../../hooks/useFetch";
import {
  createDoctorSchema,
  type DoctorFormValues,
  updateDoctorSchema,
} from "../../schemas/doctorSchema";
import { createDoctor, updateDoctor } from "../../services/doctorService";
import { getAllSpecialties } from "../../services/specialtyService";
import type { AdminDoctor } from "../../types/doctor";
import type { AdminSpecialty } from "../../types/specialty";
import { getErrorMessage, showFieldErrors } from "../../utils/apiError";

interface DoctorFormProps {
  doctor?: AdminDoctor; // không có là đang thêm mới
  onSaved: (id: number) => void;
  onCancel: () => void;
}

// Form thêm và sửa bác sĩ. Phải có danh sách chuyên khoa rồi mới hiện form.
export function DoctorForm(props: DoctorFormProps) {
  const { data: specialties, error, reload } = useFetch(getAllSpecialties);
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!specialties) return <Loading />;
  return <Fields {...props} specialties={specialties} />;
}

function Fields(props: DoctorFormProps & { specialties: AdminSpecialty[] }) {
  const { doctor, onSaved, onCancel, specialties } = props;
  const [error, setError] = useState<string | null>(null);
  const form = useForm<DoctorFormValues>({
    resolver: yupResolver(doctor ? updateDoctorSchema : createDoctorSchema),
    defaultValues: {
      fullName: doctor?.fullName ?? "",
      specialtyId: doctor?.specialty.id ?? 0, // 0 là chưa chọn
      experience: doctor?.experience ?? "",
      bio: doctor?.bio ?? "",
      email: "",
      password: "",
    },
  });

  // Mở form thì đưa con trỏ vào ô đầu tiên
  const { setFocus } = form;
  useEffect(() => setFocus("fullName"), [setFocus]);

  // Khoa đang ẩn thì không cho chọn, trừ khoa bác sĩ này đang thuộc
  const options = specialties
    .filter((item) => item.isActive || item.id === doctor?.specialty.id)
    .map((item) => ({ value: item.id, label: item.name }));
  if (!doctor) options.unshift({ value: 0, label: "Chọn chuyên khoa" });

  async function onSubmit(data: DoctorFormValues) {
    setError(null);
    try {
      if (doctor) {
        await updateDoctor(doctor.id, data);
        onSaved(doctor.id);
      } else {
        onSaved(await createDoctor(data));
      }
    } catch (err) {
      if (!showFieldErrors(err, form)) setError(getErrorMessage(err));
    }
  }

  return (
    <Box component="form" noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <Typography variant="h2" sx={{ fontSize: 24, mb: 2 }}>
        {doctor ? "Sửa thông tin" : "Thêm bác sĩ"}
      </Typography>
      <FormField form={form} name="fullName" label="Họ và tên" autoComplete="off" />
      <FormField form={form} name="specialtyId" label="Chuyên khoa" options={options} />
      <FormField
        form={form}
        name="experience"
        label="Kinh nghiệm"
        autoComplete="off"
        hint="Ví dụ: 10 năm khám nội tổng quát"
      />
      <FormField form={form} name="bio" label="Giới thiệu (không bắt buộc)" multiline />
      {!doctor && (
        <>
          <FormField
            form={form}
            name="email"
            label="Email đăng nhập"
            type="email"
            autoComplete="off"
          />
          {/* Để type chữ thường cho admin nhìn thấy, vì phải đọc lại cho bác sĩ */}
          <FormField
            form={form}
            name="password"
            label="Mật khẩu ban đầu"
            autoComplete="off"
            hint="Ít nhất 8 ký tự. Bạn đưa trực tiếp email và mật khẩu này cho bác sĩ."
          />
        </>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <Button type="submit" variant="contained" fullWidth loading={form.formState.isSubmitting}>
        {doctor ? "Lưu thay đổi" : "Thêm bác sĩ"}
      </Button>
      <Button
        variant="outlined"
        fullWidth
        onClick={onCancel}
        disabled={form.formState.isSubmitting}
        sx={{ mt: 1.25 }}
      >
        Hủy
      </Button>
    </Box>
  );
}
