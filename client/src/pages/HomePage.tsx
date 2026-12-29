import { Alert, Box, Button, Container, List, ListItem, ListItemText, Typography } from "@mui/material";
import { Link } from "react-router";
import heroImage from "../assets/home-hero.svg";
import { ErrorBox } from "../components/ErrorBox";
import { Loading } from "../components/Loading";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";
import { getSpecialties } from "../services/specialtyService";
import { colors } from "../theme";

// Trang chủ. Mới có phần mở đầu và danh sách chuyên khoa,
// các phần còn lại trong docs/prototype/landing.html thêm dần ở những bước sau.
export function HomePage() {
  const { status, user } = useAuth();

  return (
    <>
      <title>Phòng khám Mây Xanh</title>
      <Box sx={{ bgcolor: colors.soft }}>
        <Container
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: { xs: 2, md: 5 },
            alignItems: "center",
            pt: { xs: 4, sm: 3 },
          }}
        >
          <Box>
            <Typography
              variant="h1"
              sx={{ fontSize: "clamp(32px, 4.6vw, 54px)", lineHeight: 1.15, textWrap: "balance" }}
            >
              Đặt lịch khám theo giờ bạn rảnh
            </Typography>
            <Typography sx={{ fontSize: { xs: 18, md: 20 }, my: 2.5, maxWidth: "44ch" }}>
              Chọn bác sĩ, xem ca còn trống và giữ chỗ ngay trên web. Đến đúng giờ là được khám.
            </Typography>
            {status !== "loading" && (
              <Button
                component={Link}
                to={user ? "/profile" : "/register"}
                variant="contained"
                sx={{ mb: { sm: 3 } }}
              >
                {user ? "Xem hồ sơ của tôi" : "Tạo tài khoản"}
              </Button>
            )}
          </Box>
          {/* alt rỗng: hình chỉ để trang trí, trình đọc màn hình bỏ qua */}
          <Box
            component="img"
            src={heroImage}
            alt=""
            sx={{ display: "block", width: "100%", aspectRatio: "640 / 520", alignSelf: "end" }}
          />
        </Container>
      </Box>

      <Container component="section" sx={{ py: { xs: 6, md: 9 } }}>
        <Typography variant="h2">Các chuyên khoa</Typography>
        <SpecialtyList />
      </Container>
    </>
  );
}

// Danh sách chuyên khoa, có đủ bốn trường hợp: đang tải, lỗi, không có gì, có dữ liệu
function SpecialtyList() {
  const { data: specialties, error, loading, reload } = useFetch(getSpecialties);

  if (loading) return <Loading />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!specialties || specialties.length === 0) {
    return (
      <Alert severity="info" sx={{ mt: 3 }}>
        Phòng khám chưa có chuyên khoa nào.
      </Alert>
    );
  }

  return (
    <List sx={{ mt: 2, borderTop: 1, borderColor: "divider" }}>
      {specialties.map((item) => (
        <ListItem key={item.id} divider disableGutters sx={{ py: 1.5 }}>
          <ListItemText
            primary={item.name}
            secondary={item.description}
            slotProps={{ primary: { sx: { fontWeight: 700 } }, secondary: { variant: "body2" } }}
          />
        </ListItem>
      ))}
    </List>
  );
}
