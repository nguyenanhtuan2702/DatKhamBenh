import { Box, Button, Container, Paper, Typography } from "@mui/material";
import { useCallback } from "react";
import { Link, Navigate, useSearchParams } from "react-router";
import { DoctorAvatar } from "../components/DoctorAvatar";
import { ErrorBox } from "../components/ErrorBox";
import { Loading } from "../components/Loading";
import { Pager } from "../components/Pager";
import { useFetch } from "../hooks/useFetch";
import { getDoctors } from "../services/doctorService";
import { getSpecialties } from "../services/specialtyService";
import type { DoctorSummary } from "../types/doctor";

// Địa chỉ của trang này khi lọc theo khoa và ở trang số mấy
function buildUrl(specialtyId: number | undefined, page = 1) {
  const params = new URLSearchParams();
  if (specialtyId) params.set("specialtyId", String(specialtyId));
  if (page > 1) params.set("page", String(page));
  return `/doctors?${params}`;
}

// Đọc một số nguyên dương trên địa chỉ. Không có hoặc gõ bậy thì trả về undefined
function readNumber(value: string | null) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : undefined;
}

// Trang tìm bác sĩ (UC05).
// Khoa và số trang nằm trên địa chỉ chứ không để trong useState, nhờ vậy F5, bấm Back
// hay gửi link cho người khác vẫn ra đúng danh sách đang xem.
export function DoctorListPage() {
  const [params, setParams] = useSearchParams();
  const specialtyId = readNumber(params.get("specialtyId"));
  const page = readNumber(params.get("page")) ?? 1;

  const load = useCallback(() => getDoctors({ page, specialtyId }), [page, specialtyId]);
  const { data, error, loading, reload } = useFetch(load);
  const { data: specialties } = useFetch(getSpecialties);

  // Gõ số trang lớn quá thì đưa về trang cuối.
  // So với data.meta.page để chắc đây là kết quả của trang đang mở, không phải của trang trước đó
  const lastPage = data?.meta.totalPages || 1;
  if (data?.meta.page === page && page > lastPage) {
    return <Navigate to={buildUrl(specialtyId, lastPage)} replace />;
  }

  function goToPage(newPage: number) {
    // Đổi địa chỉ là đủ: page đổi thì load đổi, useFetch tự tải lại
    setParams(new URL(buildUrl(specialtyId, newPage), location.origin).searchParams);
  }

  const specialtyName = specialties?.find((item) => item.id === specialtyId)?.name;

  return (
    <Container sx={{ py: { xs: 4, md: 6 } }}>
      <title>Tìm bác sĩ – Phòng khám Mây Xanh</title>
      <Typography variant="h1">Tìm bác sĩ</Typography>
      <Typography color="textSecondary" sx={{ mt: 1.25 }}>
        Chọn chuyên khoa để lọc.
      </Typography>

      {/* Danh sách khoa tải lỗi thì chỉ mất phần lọc, vẫn xem được bác sĩ */}
      <Box
        component="nav"
        aria-label="Lọc theo chuyên khoa"
        sx={{ display: "flex", flexWrap: "wrap", gap: { xs: 1, sm: 1.25 }, my: 3.5 }}
      >
        <FilterButton label="Tất cả" selected={!specialtyId} />
        {specialties?.map((item) => (
          <FilterButton
            key={item.id}
            label={item.name}
            specialtyId={item.id}
            selected={item.id === specialtyId}
          />
        ))}
      </Box>

      {error ? (
        <ErrorBox message={error} onRetry={reload} />
      ) : !data ? (
        <Loading />
      ) : (
        // Đang tải danh sách khác thì làm mờ danh sách cũ
        <Box aria-busy={loading} sx={{ opacity: loading ? 0.5 : 1 }}>
          <Typography color="textSecondary" aria-live="polite" sx={{ mb: 2 }}>
            {data.meta.total} bác sĩ{specialtyName && ` khoa ${specialtyName}`}
          </Typography>
          {data.items.length === 0 ? (
            <Paper variant="outlined" sx={{ p: 3.5 }}>
              {specialtyId
                ? "Khoa này chưa có bác sĩ. Bạn chọn khoa khác nhé."
                : "Phòng khám chưa có bác sĩ nào."}
            </Paper>
          ) : (
            <Box
              component="ul"
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: { xs: 2, md: 3 },
                m: 0,
                p: 0,
                listStyle: "none",
              }}
            >
              {data.items.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </Box>
          )}
          <Pager meta={data.meta} onChange={goToPage} />
        </Box>
      )}
    </Container>
  );
}

interface FilterButtonProps {
  label: string;
  specialtyId?: number; // không có là nút Tất cả
  selected: boolean;
}

// Nút lọc thật ra là một link đổi địa chỉ
function FilterButton({ label, specialtyId, selected }: FilterButtonProps) {
  return (
    <Button
      component={Link}
      to={buildUrl(specialtyId)}
      replace // bấm qua nhiều khoa rồi Back thì về thẳng trang trước
      preventScrollReset // giữ nguyên chỗ đang cuộn
      variant={selected ? "contained" : "outlined"}
      size="small"
      aria-current={selected || undefined}
    >
      {label}
    </Button>
  );
}

function DoctorCard({ doctor }: { doctor: DoctorSummary }) {
  return (
    <Paper
      component="li"
      variant="outlined"
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "88px 1fr", md: "150px 1fr" },
        borderRadius: "16px",
        overflow: "hidden",
      }}
    >
      <DoctorAvatar name={doctor.fullName} sx={{ fontSize: { xs: 26, md: 40 } }} />
      <Box
        sx={{
          p: { xs: 2, md: 2.75 },
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          minWidth: 0,
          overflowWrap: "anywhere",
        }}
      >
        <Typography variant="h3" component="h2">
          BS. {doctor.fullName}
        </Typography>
        <Typography color="primary" sx={{ fontWeight: 600 }}>
          {doctor.specialty.name}
        </Typography>
        <Typography sx={{ mb: 2 }}>{doctor.experience}</Typography>
        <Button
          component={Link}
          to={`/doctors/${doctor.id}`}
          variant="contained"
          size="small"
          aria-label={`Xem hồ sơ bác sĩ ${doctor.fullName}`}
          sx={{ mt: "auto" }}
        >
          Xem hồ sơ
        </Button>
      </Box>
    </Paper>
  );
}
