// Cất token vào localStorage, F5 hay tắt trình duyệt mở lại vẫn còn đăng nhập.
// Chỉ file này đụng tới localStorage, sau này muốn đổi chỗ cất thì sửa một nơi.
import type { Tokens } from "../types/auth";

const ACCESS_KEY = "accessToken";
const REFRESH_KEY = "refreshToken";

export const getAccessToken = () => localStorage.getItem(ACCESS_KEY);
export const getRefreshToken = () => localStorage.getItem(REFRESH_KEY);

export function saveTokens(tokens: Tokens) {
  // Lưu refresh token trước: tab khác nghe thấy accessToken đổi thì lúc đó đã đủ cặp mới
  localStorage.setItem(REFRESH_KEY, tokens.refreshToken);
  localStorage.setItem(ACCESS_KEY, tokens.accessToken);
}

export function clearTokens() {
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(ACCESS_KEY);
}

// Gọi hàm này khi tab khác đăng nhập, đăng xuất hoặc đổi token.
// Sự kiện "storage" chỉ báo cho các tab khác, không báo cho chính tab vừa sửa.
// Trả về hàm để ngừng nghe.
export function onTokensChangedInOtherTab(callback: () => void) {
  const listener = (event: StorageEvent) => {
    if (event.key === ACCESS_KEY || event.key === null) callback(); // null: xóa sạch localStorage
  };
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}
