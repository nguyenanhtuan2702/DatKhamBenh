import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { useState } from "react";
import { getErrorMessage } from "../utils/apiError";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  text: string;
  confirmText: string; // chữ trên nút đỏ
  onConfirm: () => Promise<void>; // việc cần làm, báo lỗi thì hộp thoại hiện câu báo và vẫn mở
  onClose: () => void;
}

// Hộp hỏi lại trước khi làm việc khó lấy lại như xóa, ẩn
export function ConfirmDialog(props: ConfirmDialogProps) {
  const { open, title, text, confirmText, onConfirm, onClose } = props;
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    setLoading(true);
    setError(null);
    try {
      await onConfirm();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  function handleClose() {
    if (loading) return; // đang gửi thì đợi xong đã
    setError(null);
    onClose();
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs" aria-labelledby="confirm-title">
      <DialogTitle id="confirm-title" sx={{ fontSize: 24, fontWeight: 700 }}>
        {title}
      </DialogTitle>
      <DialogContent>
        {text}
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1, gap: 1, flexWrap: "wrap" }} disableSpacing>
        <Button variant="outlined" onClick={handleClose} disabled={loading}>
          Quay lại
        </Button>
        <Button variant="contained" color="error" onClick={handleConfirm} loading={loading}>
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
