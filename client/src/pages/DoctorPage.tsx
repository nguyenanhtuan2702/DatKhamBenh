import BackIcon from "@mui/icons-material/ArrowBack";
import { Alert, Box, Button, Container, Link as MuiLink, Typography } from "@mui/material";
import { useCallback } from "react";
import { Link, useParams } from "react-router";
import { DoctorAvatar } from "../components/DoctorAvatar";
import { ErrorBox } from "../components/ErrorBox";
import { Loading } from "../components/Loading";
import { ScreenMessage } from "../components/ScreenMessage";
import { CLINIC } from "../constants";
import { useFetch } from "../hooks/useFetch";
import { getDoctor } from "../services/doctorService";

// Trang hồ sơ bác sĩ (UC06). Bước 6 thêm phần chọn giờ khám, Bước 10 thêm đánh giá.
export function DoctorPage() {
  const { id = "" } = useParams(); // phần :id trên địa chỉ
  const load = useCallback(() => getDoctor(id), [id]);
  const { data: doctor, error, errorStatus, reload } = useFetch(load);

  // 404: đã ẩn hoặc không có. 400: gõ bậy trên địa chỉ. Bấm thử lại cũng vậy nên cho đi chỗ khác
  if (errorStatus === 404 || errorStatus === 400) {
    return (
      <ScreenMessage
        title="Bác sĩ này không còn nhận lịch"
        text="Có thể bác sĩ đã nghỉ, hoặc đường dẫn chưa đúng. Bạn chọn bác sĩ khác nhé."
        linkText="Tìm bác sĩ khác"
        to="/doctors"
      />
    );
  }

  return (
    <Container sx={{ py: { xs: 4, md: 5 } }}>
      <Button component={Link} to="/doctors" startIcon={<BackIcon />} sx={{ px: 0.5, mb: 1 }}>
        Danh sách bác sĩ
      </Button>
      {error ? (
        <ErrorBox message={error} onRetry={reload} />
      ) : !doctor ? (
        <Loading />
      ) : (
        <>
          <title>{`BS. ${doctor.fullName} – Phòng khám Mây Xanh`}</title>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "88px 1fr", sm: "150px 1fr" },
              gap: { xs: 2, sm: 3 },
              alignItems: { xs: "start", sm: "center" },
              overflowWrap: "anywhere",
            }}
          >
            <DoctorAvatar
              name={doctor.fullName}
              sx={{
                height: { xs: 100, sm: 150 },
                borderRadius: "16px",
                fontSize: { xs: 28, sm: 46 },
              }}
            />
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h1" sx={{ fontSize: { xs: 25, sm: 34, md: 40 } }}>
                BS. {doctor.fullName}
              </Typography>
              <Typography color="primary" sx={{ fontWeight: 600, mt: 0.5 }}>
                {doctor.specialty.name}
              </Typography>
              <Typography>{doctor.experience}</Typography>
            </Box>
          </Box>

          {doctor.bio && (
            <Box component="section" sx={{ mt: 4, maxWidth: "66ch" }}>
              <Typography variant="h2" sx={{ fontSize: 23, mb: 1 }}>
                Giới thiệu
              </Typography>
              {/* pre-line: giữ những chỗ xuống dòng admin đã gõ */}
              <Typography sx={{ whiteSpace: "pre-line", overflowWrap: "anywhere" }}>
                {doctor.bio}
              </Typography>
            </Box>
          )}

          <Alert severity="info" sx={{ mt: 4, maxWidth: 680 }}>
            Phần chọn giờ khám trên web đang làm. Bạn cần đặt lịch thì gọi{" "}
            <MuiLink href={CLINIC.phoneLink} sx={{ whiteSpace: "nowrap" }}>
              {CLINIC.phone}
            </MuiLink>
            .
          </Alert>
        </>
      )}
    </Container>
  );
}
