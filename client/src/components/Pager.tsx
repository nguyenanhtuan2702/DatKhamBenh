import { Box, Button, Typography } from "@mui/material";
import type { PaginationMeta } from "../types/api";

interface PagerProps {
  meta: PaginationMeta;
  onChange: (page: number) => void;
}

// Hai nút qua trang, danh sách nào cũng dùng được. Chỉ có một trang thì không hiện gì.
export function Pager({ meta, onChange }: PagerProps) {
  const { page, totalPages } = meta;
  if (totalPages <= 1) return null;

  return (
    <Box
      component="nav"
      aria-label="Phân trang"
      sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, mt: 2 }}
    >
      <Button
        variant="outlined"
        size="small"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        sx={{ px: { xs: 1.25, sm: 2.25 } }}
      >
        Trang trước
      </Button>
      <Typography variant="body2" aria-live="polite" sx={{ whiteSpace: "nowrap" }}>
        Trang {page} / {totalPages}
      </Typography>
      <Button
        variant="outlined"
        size="small"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        sx={{ px: { xs: 1.25, sm: 2.25 } }}
      >
        Trang sau
      </Button>
    </Box>
  );
}
