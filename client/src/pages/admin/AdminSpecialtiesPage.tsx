import { Box, Button, Snackbar, Typography } from "@mui/material";
import { useState } from "react";
import { ErrorBox } from "../../components/ErrorBox";
import { ListBox, ListDetail, ListRow } from "../../components/ListDetail";
import { Loading } from "../../components/Loading";
import { StatusTag } from "../../components/StatusTag";
import { useFetch } from "../../hooks/useFetch";
import { getAllSpecialties } from "../../services/specialtyService";
import { SpecialtyForm } from "./SpecialtyForm";

// Trang quản lý chuyên khoa (UC22): danh sách bên trái, form sửa bên phải
export function AdminSpecialtiesPage() {
  // Đang mở khoa nào: mã khoa, "new" là đang thêm mới, null là chưa chọn thì mở khoa đầu tiên
  const [selected, setSelected] = useState<number | "new" | null>(null);
  const [notice, setNotice] = useState("");
  const { data: specialties, error, loading, reload } = useFetch(getAllSpecialties);

  const current =
    selected === "new"
      ? undefined
      : (specialties?.find((item) => item.id === selected) ?? specialties?.[0]);

  function renderList() {
    if (error) return <ErrorBox message={error} onRetry={reload} />;
    if (!specialties) return <Loading />;
    if (specialties.length === 0) return <Typography>Chưa có chuyên khoa nào.</Typography>;
    return (
      <Box aria-busy={loading} sx={{ opacity: loading ? 0.6 : 1 }}>
        <ListBox>
          {specialties.map((item) => (
            <ListRow
              key={item.id}
              title={item.name}
              subtitle={`${item.doctorCount} bác sĩ`}
              tag={!item.isActive && <StatusTag isActive={false} activeText="" />}
              dimmed={!item.isActive}
              selected={item.id === current?.id}
              onClick={() => setSelected(item.id)}
            />
          ))}
        </ListBox>
      </Box>
    );
  }

  const hiddenCount = specialties?.filter((item) => !item.isActive).length ?? 0;

  return (
    <>
      <ListDetail
        title="Chuyên khoa"
        summary={
          specialties
            ? `${specialties.length} chuyên khoa${hiddenCount > 0 ? `, ${hiddenCount} đang ẩn` : ""}`
            : undefined
        }
        action={
          <Button variant="contained" onClick={() => setSelected("new")}>
            Thêm chuyên khoa
          </Button>
        }
        list={renderList()}
        detail={
          (selected === "new" || current) && (
            <SpecialtyForm
              key={current?.id ?? "new"}
              specialty={current}
              onSaved={(id, message) => {
                setSelected(id);
                reload();
                setNotice(message);
              }}
              onCancel={() => setSelected(null)}
            />
          )
        }
      />
      <Snackbar
        open={notice !== ""}
        message={notice}
        autoHideDuration={3500}
        onClose={() => setNotice("")}
      />
    </>
  );
}
