import { yupResolver } from "@hookform/resolvers/yup";
import { Alert, Box, Button, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import { FormField } from "../../components/FormField";
import { type SpecialtyFormValues, specialtySchema } from "../../schemas/doctorSchema";
import {
  createSpecialty,
  deleteSpecialty,
  setSpecialtyStatus,
  updateSpecialty,
} from "../../services/specialtyService";
import type { AdminSpecialty } from "../../types/specialty";
import { getErrorMessage, showFieldErrors } from "../../utils/apiError";

interface SpecialtyFormProps {
  specialty?: AdminSpecialty; // không có là đang thêm mới
  // id: mở khoa nào sau khi lưu, null là khoa đầu tiên (vì vừa xóa khoa đang mở)
  onSaved: (id: number | null, message: string) => void;
  onCancel: () => void;
}

// Form thêm, sửa chuyên khoa, kèm nút xóa, ẩn, hiện lại
export function SpecialtyForm({ specialty, onSaved, onCancel }: SpecialtyFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [showing, setShowing] = useState(false);
  const form = useForm<SpecialtyFormValues>({
    resolver: yupResolver(specialtySchema),
    defaultValues: { name: specialty?.name ?? "", description: specialty?.description ?? "" },
  });

  // Đang thêm mới thì đưa con trỏ vào ô tên. Đang xem thì thôi, khỏi bật bàn phím điện thoại
  const { setFocus } = form;
  const isNew = !specialty;
  useEffect(() => {
    if (isNew) setFocus("name");
  }, [isNew, setFocus]);

  async function onSubmit(data: SpecialtyFormValues) {
    setError(null);
    try {
      if (specialty) {
        await updateSpecialty(specialty.id, data);
        onSaved(specialty.id, "Đã lưu");
      } else {
        onSaved(await createSpecialty(data), "Đã thêm chuyên khoa");
      }
    } catch (err) {
      if (!showFieldErrors(err, form)) setError(getErrorMessage(err));
    }
  }

  // Khoa đang có bác sĩ thì chỉ ẩn được, chưa có thì xóa hẳn
  const canDelete = specialty?.doctorCount === 0;

  async function handleConfirm() {
    if (!specialty) return;
    if (canDelete) {
      await deleteSpecialty(specialty.id);
      onSaved(null, "Đã xóa chuyên khoa");
    } else {
      await setSpecialtyStatus(specialty.id, false);
      setConfirming(false);
      onSaved(specialty.id, "Đã ẩn chuyên khoa");
    }
  }

  async function handleShow() {
    if (!specialty) return;
    setError(null);
    setShowing(true);
    try {
      await setSpecialtyStatus(specialty.id, true);
      onSaved(specialty.id, "Đã hiện lại");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setShowing(false);
    }
  }

  return (
    <Box component="form" noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <Typography variant="h2" sx={{ fontSize: 24, mb: 2 }}>
        {specialty ? "Sửa chuyên khoa" : "Thêm chuyên khoa"}
      </Typography>
      <FormField form={form} name="name" label="Tên chuyên khoa" autoComplete="off" />
      <FormField
        form={form}
        name="description"
        label="Mô tả"
        multiline
        hint="Ghi các triệu chứng hay gặp để bệnh nhân dễ chọn."
      />
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <Button type="submit" variant="contained" fullWidth loading={form.formState.isSubmitting}>
        {specialty ? "Lưu thay đổi" : "Thêm chuyên khoa"}
      </Button>
      {!specialty ? (
        <Button variant="outlined" fullWidth onClick={onCancel} sx={{ mt: 1.25 }}>
          Hủy
        </Button>
      ) : specialty.isActive ? (
        <Button variant="outlined" fullWidth onClick={() => setConfirming(true)} sx={{ mt: 1.25 }}>
          Xóa hoặc ẩn
        </Button>
      ) : (
        <Button
          variant="outlined"
          fullWidth
          onClick={handleShow}
          loading={showing}
          sx={{ mt: 1.25 }}
        >
          Hiện lại
        </Button>
      )}

      {specialty && (
        <ConfirmDialog
          open={confirming}
          title={canDelete ? "Xóa hẳn chuyên khoa này?" : "Ẩn chuyên khoa này?"}
          text={
            canDelete
              ? `Khoa ${specialty.name} chưa có bác sĩ nào. Xóa rồi thì không lấy lại được.`
              : `Khoa ${specialty.name} đang có ${specialty.doctorCount} bác sĩ nên chỉ ẩn được. Bạn hiện lại lúc nào cũng được.`
          }
          confirmText={canDelete ? "Xóa hẳn" : "Ẩn chuyên khoa"}
          onConfirm={handleConfirm}
          onClose={() => setConfirming(false)}
        />
      )}
    </Box>
  );
}
