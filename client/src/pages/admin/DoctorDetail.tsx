import { Alert, Box, Button, Typography } from "@mui/material";
import { useCallback, useState } from "react";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import { ErrorBox } from "../../components/ErrorBox";
import { Loading } from "../../components/Loading";
import { useFetch } from "../../hooks/useFetch";
import { deleteDoctor, getDoctorForAdmin, setDoctorStatus } from "../../services/doctorService";
import { getErrorMessage } from "../../utils/apiError";
import { DoctorForm } from "./DoctorForm";

interface DoctorDetailProps {
  id: number;
  onChanged: (message: string) => void; // vừa sửa, ẩn hoặc hiện lại
  onDeleted: () => void;
}

// Khung bên phải: xem thông tin một bác sĩ, bấm Sửa thì đổi thành form
export function DoctorDetail({ id, onChanged, onDeleted }: DoctorDetailProps) {
  const load = useCallback(() => getDoctorForAdmin(id), [id]);
  const { data: doctor, error, reload } = useFetch(load);
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false); // đang mở hộp hỏi lại
  const [actionError, setActionError] = useState<string | null>(null);
  const [showing, setShowing] = useState(false); // đang gửi yêu cầu hiện lại

  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!doctor) return <Loading />;

  // Có lịch cũ thì chỉ ẩn được, chưa có lịch nào thì xóa hẳn
  const canDelete = doctor.appointmentCount === 0;

  function handleChanged(message: string) {
    reload();
    onChanged(message);
  }

  // Bấm "Xóa hoặc ẩn". Còn lịch sắp tới thì báo luôn, khỏi hỏi lại
  function handleRemove() {
    if (doctor && doctor.upcomingCount > 0) {
      setActionError(
        `Còn ${doctor.upcomingCount} lịch sắp tới. Phải hủy hết các lịch này thì mới ẩn được.`,
      );
      return;
    }
    setActionError(null);
    setConfirming(true);
  }

  async function handleConfirm() {
    if (canDelete) {
      await deleteDoctor(id);
      onDeleted();
    } else {
      await setDoctorStatus(id, false);
      setConfirming(false);
      handleChanged("Đã ẩn bác sĩ");
    }
  }

  async function handleShow() {
    setActionError(null);
    setShowing(true);
    try {
      await setDoctorStatus(id, true);
      handleChanged("Bác sĩ đã nhận lịch lại");
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setShowing(false);
    }
  }

  if (editing) {
    return (
      <DoctorForm
        doctor={doctor}
        onSaved={() => {
          setEditing(false);
          handleChanged("Đã lưu");
        }}
        onCancel={() => setEditing(false)}
      />
    );
  }

  const rows = [
    ["Chuyên khoa", doctor.specialty.name],
    ["Kinh nghiệm", doctor.experience ?? "Chưa ghi"],
    ["Giới thiệu", doctor.bio ?? "Chưa ghi"],
    ["Email đăng nhập", doctor.email],
    ["Lịch sắp tới", `${doctor.upcomingCount} lịch`],
  ];

  return (
    <>
      <Typography variant="h2" sx={{ fontSize: 24 }}>
        BS. {doctor.fullName}
      </Typography>
      {/* dl, dt, dd: thẻ HTML dành cho danh sách "tên mục: nội dung" */}
      <Box component="dl" sx={{ my: 2 }}>
        {rows.map(([label, value]) => (
          <Box key={label} sx={{ py: 1.25, borderTop: 1, borderColor: "divider" }}>
            <Typography component="dt" color="textSecondary" variant="body2">
              {label}
            </Typography>
            <Box component="dd" sx={{ m: 0, fontWeight: 600, whiteSpace: "pre-line" }}>
              {value}
            </Box>
          </Box>
        ))}
      </Box>

      <Button variant="contained" fullWidth onClick={() => setEditing(true)}>
        Sửa thông tin
      </Button>
      {doctor.isActive ? (
        <Button variant="outlined" fullWidth onClick={handleRemove} sx={{ mt: 1.25 }}>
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
      {actionError && (
        <Alert severity="error" sx={{ mt: 1.75 }}>
          {actionError}
        </Alert>
      )}

      <ConfirmDialog
        open={confirming}
        title={canDelete ? "Xóa hẳn bác sĩ này?" : "Ẩn bác sĩ này?"}
        text={
          canDelete
            ? `BS. ${doctor.fullName} chưa có lịch nào. Xóa thì mất luôn tài khoản và không lấy lại được.`
            : `BS. ${doctor.fullName} đã có lịch cũ nên chỉ ẩn được. Bệnh nhân không tìm thấy bác sĩ này nữa, bạn hiện lại lúc nào cũng được.`
        }
        confirmText={canDelete ? "Xóa hẳn" : "Ẩn bác sĩ"}
        onConfirm={handleConfirm}
        onClose={() => {
          setConfirming(false);
          reload(); // vừa bị server từ chối thì lấy lại số lịch mới nhất
        }}
      />
    </>
  );
}
