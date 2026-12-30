import { Box, ButtonBase, Paper, Typography } from "@mui/material";
import { type ReactNode, useRef } from "react";
import { colors } from "../theme";

interface ListDetailProps {
  title: string;
  summary?: string; // dòng nhỏ dưới tiêu đề, ví dụ "7 bác sĩ"
  action?: ReactNode; // nút ở góc phải, ví dụ Thêm bác sĩ
  list: ReactNode;
  detail: ReactNode; // không có thì ẩn khung bên phải
}

// Khung trang của nhân viên: danh sách bên trái, chi tiết bên phải.
// Màn hình hẹp thì chi tiết nằm dưới danh sách, bấm một dòng sẽ cuộn xuống đó.
export function ListDetail({ title, summary, action, list, detail }: ListDetailProps) {
  // ref: giữ thẻ HTML thật để gọi được hàm cuộn của trình duyệt
  const detailRef = useRef<HTMLDivElement>(null);

  function scrollToDetail() {
    // Chờ React vẽ xong chi tiết mới rồi hãy cuộn
    setTimeout(() => {
      // Từ 900px trở lên hai khung nằm cạnh nhau, không cần cuộn
      if (window.innerWidth < 900) detailRef.current?.scrollIntoView({ behavior: "smooth" });
    });
  }

  return (
    <>
      <title>{`${title} – Phòng khám Mây Xanh`}</title>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <div>
          <Typography variant="h1" sx={{ fontSize: { xs: 28, md: 32 } }}>
            {title}
          </Typography>
          {summary && <Typography color="textSecondary">{summary}</Typography>}
        </div>
        <Box onClick={scrollToDetail}>{action}</Box>
      </Box>

      <Box
        sx={{
          display: "grid",
          // minmax(0, 1fr): cho cột co lại được, chữ dài không đẩy trang tràn ngang
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1fr) 312px",
            lg: "minmax(0, 1fr) 360px",
          },
          gap: { xs: 3, lg: 4 },
          alignItems: "start",
          mt: 3,
        }}
      >
        {/* Bấm vào một dòng (nút có aria-pressed) thì cuộn, bấm nút qua trang thì không */}
        <Box
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("[aria-pressed]")) scrollToDetail();
          }}
        >
          {list}
        </Box>
        {detail && (
          <Paper
            ref={detailRef}
            component="section"
            variant="outlined"
            sx={{
              p: { xs: 2.75, lg: 3.25 },
              borderRadius: "16px",
              position: { md: "sticky" },
              top: 24,
              // Đủ cao để lúc chi tiết còn đang tải, trang vẫn cuộn xuống tới đây được
              minHeight: { xs: "80vh", md: "auto" },
              scrollMarginTop: 20,
              overflowWrap: "anywhere",
            }}
          >
            {detail}
          </Paper>
        )}
      </Box>
    </>
  );
}

interface ListRowProps {
  title: string;
  subtitle: string;
  tag?: ReactNode;
  dimmed?: boolean; // chữ nhạt, dùng cho dòng đang ẩn
  selected: boolean;
  onClick: () => void;
}

// Một dòng bấm được trong danh sách bên trái
export function ListRow({ title, subtitle, tag, dimmed, selected, onClick }: ListRowProps) {
  return (
    <Box component="li" sx={{ "& + &": { borderTop: 1, borderColor: "divider" } }}>
      <ButtonBase
        onClick={onClick}
        aria-pressed={selected}
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "4px 16px",
          width: "100%",
          minHeight: 70,
          px: { xs: 2, lg: 2.5 },
          py: 1.5,
          textAlign: "left",
          fontFamily: "inherit", // nút của trình duyệt có phông riêng, phải bảo nó dùng phông của trang
          fontSize: 17,
          color: dimmed ? "text.secondary" : "text.primary",
          bgcolor: selected ? colors.soft : undefined,
          "&:hover": { bgcolor: selected ? colors.soft : "background.default" },
          "&:focus-visible": { outline: "3px solid", outlineColor: "primary.main", outlineOffset: -4 },
        }}
      >
        <Box component="span" sx={{ fontWeight: 700, minWidth: 0, overflowWrap: "anywhere" }}>
          {title}
          <Typography component="span" color="textSecondary" variant="body2" sx={{ display: "block" }}>
            {subtitle}
          </Typography>
        </Box>
        {tag}
      </ButtonBase>
    </Box>
  );
}

// Khung trắng bọc các ListRow
export function ListBox({ children }: { children: ReactNode }) {
  return (
    <Paper
      component="ul"
      variant="outlined"
      sx={{ m: 0, p: 0, listStyle: "none", borderRadius: "16px", overflow: "hidden" }}
    >
      {children}
    </Paper>
  );
}
