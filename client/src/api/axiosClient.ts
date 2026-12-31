// Mọi API đều gọi qua axiosClient. Hai việc nó tự làm:
//   1. Gắn access token vào request.
//   2. Token hết hạn (server trả 401) thì xin token mới rồi gửi lại request, người dùng không thấy gì.
import axios, { isAxiosError } from "axios";
import type { ApiSuccess } from "../types/api";
import type { Tokens } from "../types/auth";
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from "./tokenStorage";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api/v1";
const TIMEOUT = 10000; // chờ tối đa 10 giây

export const axiosClient = axios.create({ baseURL: API_URL, timeout: TIMEOUT });

// ===== BÁO HẾT PHIÊN =====
// File này không phải component nên không tự đổi giao diện được.
// AuthProvider đưa vào đây một hàm, lúc hết phiên thì mình gọi hàm đó.
let handleSessionExpired = () => {};
export function setSessionExpiredHandler(handler: () => void) {
  handleSessionExpired = handler;
}

// ===== TRƯỚC KHI GỬI: gắn token =====
axiosClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token && !config.skipAuth) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ===== LÀM MỚI TOKEN =====

// Gọi server đổi token, trả về access token mới.
// Dùng axios thường chứ không dùng axiosClient, để lỗi ở đây không quay lại gọi làm mới lần nữa.
async function requestNewTokens(oldAccessToken: string | null): Promise<string> {
  // Access token khác cái cũ: lúc mình xếp hàng thì tab trước đã đổi xong, dùng luôn, khỏi hỏi server
  const accessToken = getAccessToken();
  if (accessToken && accessToken !== oldAccessToken) return accessToken;

  const refreshToken = getRefreshToken();
  try {
    const res = await axios.post<ApiSuccess<Tokens>>(
      `${API_URL}/auth/refresh`,
      { refreshToken },
      { timeout: TIMEOUT },
    );
    saveTokens(res.data.data);
    return res.data.data.accessToken;
  } catch (error) {
    // Mất mạng hay server lỗi 500 thì giữ token lại, lát nữa thử tiếp. Đừng đăng xuất người ta.
    const status = isAxiosError(error) ? error.response?.status : undefined;
    if (status !== 400 && status !== 401) throw error;

    // Server không nhận token này. Có thể tab khác đã đổi xong nhưng localStorage của tab này
    // chưa kịp thấy. Chờ nửa giây, thấy refresh token đã khác thì làm lại từ đầu với cặp mới
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newRefreshToken = getRefreshToken();
    if (newRefreshToken && newRefreshToken !== refreshToken) return requestNewTokens(oldAccessToken);

    clearTokens();
    handleSessionExpired();
    throw error;
  }
}

// Các tab xếp hàng, mỗi lúc chỉ một tab được đổi token (Web Locks, có sẵn trong trình duyệt).
// Không xếp hàng thì hai tab gửi cùng một refresh token: tab tới sau bị từ chối, mạng chậm thì
// nó không thấy cặp mới kịp, tưởng hết phiên rồi đăng xuất luôn cả hai tab.
function waitTurn(work: () => Promise<string>): Promise<string> {
  // Trình duyệt chỉ cho dùng khóa ở https và localhost. Mở bằng địa chỉ khác thì chạy thẳng
  if (!("locks" in navigator)) return work();
  return navigator.locks.request("refresh-token", work);
}

// Lần làm mới đang chạy, không có thì là null.
// Refresh token chỉ dùng được một lần. Trang gọi 5 API cùng lúc mà cả 5 đều bị 401 thì
// chỉ request đầu gọi làm mới, 4 cái sau chờ chung một kết quả.
let refreshing: Promise<string> | null = null;

function refreshAccessToken(): Promise<string> {
  const oldAccessToken = getAccessToken(); // đọc trước khi xếp hàng, để biết lúc chờ có ai đổi chưa
  refreshing ??= waitTurn(() => requestNewTokens(oldAccessToken)).finally(() => {
    refreshing = null; // xong rồi thì để trống cho lần sau
  });
  return refreshing;
}

// ===== SAU KHI NHẬN =====
axiosClient.interceptors.response.use(
  (response) => response, // thành công thì để nguyên
  async (error) => {
    const config = isAxiosError(error) ? error.config : undefined;
    const canRetry =
      isAxiosError(error) &&
      error.response?.status === 401 &&
      config !== undefined &&
      !config.skipAuth &&
      !config.isRetry &&
      getRefreshToken() !== null;
    if (!canRetry) throw error;

    // Token vừa bị từ chối khác token đang cất: có nơi khác đổi xong rồi, gửi lại luôn
    const usedToken = String(config.headers.Authorization ?? "").replace("Bearer ", "");
    if (usedToken === getAccessToken()) await refreshAccessToken();

    config.isRetry = true;
    return axiosClient(config); // lần gửi lại này tự gắn token mới ở bước "trước khi gửi"
  },
);
