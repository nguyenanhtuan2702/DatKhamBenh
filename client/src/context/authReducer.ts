import type { User } from "../types/auth";
import type { AuthState } from "./AuthContext";

// Những việc có thể xảy ra với phiên đăng nhập
export type AuthAction =
  | { type: "loading" }
  | { type: "loggedIn"; user: User }
  | { type: "loggedOut" }
  | { type: "expired" }
  | { type: "failed" }
  | { type: "nameChanged"; fullName: string };

export const initialAuthState: AuthState = { status: "loading", user: null, expired: false };

// Reducer: nhận state cũ và việc vừa xảy ra, trả về state mới.
// Mọi thay đổi về đăng nhập đều nằm ở đây nên dễ theo dõi.
export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "loading":
      return { ...state, status: "loading" };
    case "loggedIn":
      return { status: "ready", user: action.user, expired: false };
    case "loggedOut":
      return { status: "ready", user: null, expired: state.expired };
    case "expired":
      return { status: "ready", user: null, expired: true };
    case "failed":
      // Đang dùng mà mất mạng thì vẫn giữ người dùng, đừng thay cả trang bằng câu báo lỗi
      return state.user ? state : { ...state, status: "error" };
    case "nameChanged":
      return state.user ? { ...state, user: { ...state.user, fullName: action.fullName } } : state;
  }
}
