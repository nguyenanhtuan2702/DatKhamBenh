import { Box, Button, Snackbar, Typography } from "@mui/material";
import { useCallback, useState } from "react";
import { ErrorBox } from "../../components/ErrorBox";
import { ListBox, ListDetail, ListRow } from "../../components/ListDetail";
import { Loading } from "../../components/Loading";
import { Pager } from "../../components/Pager";
import { StatusTag } from "../../components/StatusTag";
import { useFetch } from "../../hooks/useFetch";
import { getAllDoctors } from "../../services/doctorService";
import { DoctorDetail } from "./DoctorDetail";
import { DoctorForm } from "./DoctorForm";

// Trang quản lý bác sĩ (UC21): danh sách bên trái, xem hoặc sửa bên phải
export function AdminDoctorsPage() {
  const [page, setPage] = useState(1);
  // Đang mở ai: mã bác sĩ, "new" là đang thêm mới, null là chưa chọn thì mở người đầu tiên
  const [selected, setSelected] = useState<number | "new" | null>(null);
  const [notice, setNotice] = useState(""); // câu báo nhỏ dưới đáy màn hình

  const load = useCallback(() => getAllDoctors(page), [page]);
  const { data, error, loading, reload } = useFetch(load);

  // Xóa người cuối cùng của trang cuối thì trang đó không còn, lùi về trang trước.
  const lastPage = data?.meta.totalPages || 1;
  if (data?.meta.page === page && page > lastPage) setPage(lastPage);

  const current = selected ?? data?.items[0]?.id;

  function renderList() {
    if (error) return <ErrorBox message={error} onRetry={reload} />;
    if (!data) return <Loading />;
    if (data.items.length === 0) return <Typography>Chưa có bác sĩ nào.</Typography>;
    return (
      <Box aria-busy={loading} sx={{ opacity: loading ? 0.6 : 1 }}>
        <ListBox>
          {data.items.map((doctor) => (
            <ListRow
              key={doctor.id}
              title={`BS. ${doctor.fullName}`}
              subtitle={doctor.specialty.name}
              tag={<StatusTag isActive={doctor.isActive} activeText="Đang nhận lịch" />}
              dimmed={!doctor.isActive}
              selected={doctor.id === current}
              onClick={() => setSelected(doctor.id)}
            />
          ))}
        </ListBox>
        <Pager
          meta={data.meta}
          onChange={(newPage) => {
            setPage(newPage);
            setSelected(null); // qua trang khác thì mở người đầu tiên của trang đó
          }}
        />
      </Box>
    );
  }

  function renderDetail() {
    if (current === "new") {
      return (
        <DoctorForm
          onSaved={(id) => {
            setSelected(id);
            reload();
            setNotice("Đã thêm bác sĩ");
          }}
          onCancel={() => setSelected(null)}
        />
      );
    }
    if (current === undefined) return null;
    return (
      // key: đổi bác sĩ thì React làm lại component từ đầu, không giữ dữ liệu của người trước
      <DoctorDetail
        key={current}
        id={current}
        onChanged={(message) => {
          reload();
          setNotice(message);
        }}
        onDeleted={() => {
          setSelected(null);
          reload();
          setNotice("Đã xóa bác sĩ");
        }}
      />
    );
  }

  return (
    <>
      <ListDetail
        title="Bác sĩ"
        summary={data ? `${data.meta.total} bác sĩ` : undefined}
        action={
          <Button variant="contained" onClick={() => setSelected("new")}>
            Thêm bác sĩ
          </Button>
        }
        list={renderList()}
        detail={renderDetail()}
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
