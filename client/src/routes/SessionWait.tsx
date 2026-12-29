import { Container } from "@mui/material";
import { ErrorBox } from "../components/ErrorBox";
import { Loading } from "../components/Loading";
import { useAuth } from "../context/AuthContext";

// Hiện trong lúc chưa biết người dùng là ai: đang hỏi server, hoặc hỏi không được
export function SessionWait() {
  const { status, reloadSession } = useAuth();
  return (
    <Container>
      {status === "error" ? (
        <ErrorBox
          message="Không kết nối được tới phòng khám. Bạn kiểm tra mạng rồi thử lại nhé."
          onRetry={reloadSession}
        />
      ) : (
        <Loading />
      )}
    </Container>
  );
}
