import "axios";

// Thêm hai thuộc tính riêng của mình vào cấu hình một request của Axios
declare module "axios" {
  export interface AxiosRequestConfig {
    skipAuth?: boolean; // true: không gắn token và không tự làm mới, dùng cho đăng nhập, đăng ký
    isRetry?: boolean; // true: request này đã gửi lại một lần rồi, bị 401 nữa thì thôi
  }
}
