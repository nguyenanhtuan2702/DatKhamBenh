import { type ReactNode, useCallback, useEffect, useMemo, useReducer } from "react";
import { setSessionExpiredHandler } from "../api/axiosClient";
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  onTokensChangedInOtherTab,
  saveTokens,
} from "../api/tokenStorage";
import * as authService from "../services/authService";
import { AuthContext } from "./AuthContext";
import { authReducer, initialAuthState } from "./authReducer";

// Giữ người đang đăng nhập cho cả web dùng chung. Bọc ngoài cùng, ở App.tsx.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  // Khôi phục phiên: có token thì hỏi server xem token này của ai.
  // Token hết hạn thì axiosClient tự làm mới, ở đây không phải lo.
  const loadSession = useCallback(async () => {
    if (!getAccessToken()) {
      dispatch({ type: "loggedOut" });
      return;
    }
    try {
      const user = await authService.getMe();
      // Đang chờ server mà người dùng bấm Đăng xuất thì token đã xóa, bỏ kết quả này đi
      if (getAccessToken()) dispatch({ type: "loggedIn", user });
    } catch {
      // Còn token mà vẫn lỗi là do mạng hoặc server. Mất token là đã hết phiên,
      // lúc đó axiosClient báo qua setSessionExpiredHandler ở dưới rồi
      if (getAccessToken()) dispatch({ type: "failed" });
    }
  }, []);

  useEffect(() => {
    setSessionExpiredHandler(() => dispatch({ type: "expired" }));
    loadSession();

    // Đăng nhập hay đăng xuất ở tab khác thì tab này cập nhật theo
    const stopListening = onTokensChangedInOtherTab(loadSession);
    // Quay lại cửa sổ web thì hỏi server lần nữa. Nhờ vậy tài khoản đã đăng nhập ở máy khác
    // mà token ở đây hết hạn rồi thì ra trang đăng nhập luôn, không đợi tới lúc bấm nút nào đó
    window.addEventListener("focus", loadSession);

    // React gọi hàm này lúc dọn dẹp, để ngừng nghe
    return () => {
      stopListening();
      window.removeEventListener("focus", loadSession);
    };
  }, [loadSession]);

  // useMemo: chỉ tạo object mới khi state đổi, để các component dùng useAuth không vẽ lại thừa
  const value = useMemo(
    () => ({
      ...state,
      loginPatient: async (email: string, password: string) => {
        const { user, ...tokens } = await authService.loginPatient(email, password);
        saveTokens(tokens);
        dispatch({ type: "loggedIn", user });
      },
      loginStaff: async (email: string, password: string) => {
        const { user, ...tokens } = await authService.loginStaff(email, password);
        saveTokens(tokens);
        dispatch({ type: "loggedIn", user });
      },
      logout: async () => {
        const refreshToken = getRefreshToken();
        clearTokens();
        dispatch({ type: "loggedOut" });
        // Báo server sau cùng. Mất mạng thì thôi, trên máy này đã đăng xuất rồi
        if (refreshToken) await authService.logout(refreshToken).catch(() => {});
      },
      changeName: (fullName: string) => dispatch({ type: "nameChanged", fullName }),
      reloadSession: () => {
        dispatch({ type: "loading" });
        loadSession();
      },
    }),
    [state, loadSession],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}
