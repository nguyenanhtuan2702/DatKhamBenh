# Báo cáo lỗi

Các lỗi đã gặp khi làm đồ án. Lỗi mới nhất ở trên cùng.

## Lỗi 01. Mở hai tab, tự nhiên bị đăng xuất

Ngày sửa: 31/12/2026. Mức độ: vừa (hiếm gặp, nhưng mất phiên đang làm). File: `client/src/api/axiosClient.ts`

**Triệu chứng.** Đang đăng nhập, mở web ở hai tab. Để hơn 15 phút rồi dùng tiếp thì có lúc cả hai tab bị đưa về trang đăng nhập, báo "Phiên đăng nhập đã hết hạn", dù phiên vẫn còn hạn 7 ngày. Cũng có lúc không bị đăng xuất mà trang báo lỗi không tải được. Mạng càng chậm càng dễ gặp.

**Nguyên nhân.**

1. Access token sống 15 phút, hai tab dùng chung một cặp token trong `localStorage` nên hết hạn cùng lúc.
2. Cả hai tab cùng gửi một refresh token để xin cặp mới. Refresh token chỉ dùng được một lần, nên tab tới sau bị server từ chối. Server làm vậy là đúng.
3. Tab bị từ chối chỉ chờ đúng nửa giây rồi xem tab kia đã lưu cặp mới chưa. Mạng chậm hơn nửa giây thì nó chưa thấy, tưởng hết phiên thật, xóa token. Hai tab dùng chung `localStorage` nên tab kia mất theo.

**Nên kiểm tra gì.**

- Mở DevTools, tab Network, lọc chữ `refresh`. Hai tab cùng gửi `POST /auth/refresh`, một cái 200, một cái 401 ngay trước lúc bị đăng xuất là đúng lỗi này.
- Tab Application, mục Local Storage: xem `accessToken` và `refreshToken` có bị xóa không.
- Chỉ mở một tab mà vẫn bị đăng xuất thì là chuyện khác: tài khoản vừa đăng nhập ở máy khác, đã quá 7 ngày, hoặc server đổi khóa JWT.
- Muốn làm lại lỗi thì cho tab 1 nhận trả lời của `/auth/refresh` trễ 1,5 giây, rồi cho tab 2 gọi API.

**Cách sửa.** Cho các tab xếp hàng bằng Web Locks, thứ có sẵn trong trình duyệt. Mỗi lúc chỉ một tab được xin token, tab sau tới lượt thì thấy cặp mới đã có, dùng luôn, thường không phải hỏi server nữa. Nửa giây chờ vẫn giữ, vì `localStorage` của tab này có thể thấy thay đổi trễ một chút. Chờ xong mà thấy refresh token đã khác thì thử lại bằng cái mới, không vội kết luận là hết phiên.

```diff
-async function requestNewTokens(): Promise<string> {
+async function requestNewTokens(oldAccessToken: string | null): Promise<string> {
+  const accessToken = getAccessToken();
+  if (accessToken && accessToken !== oldAccessToken) return accessToken;
+
   const refreshToken = getRefreshToken();
   ...
     await new Promise((resolve) => setTimeout(resolve, 500));
-    const accessToken = getAccessToken();
-    if (accessToken && getRefreshToken() !== refreshToken) return accessToken;
+    const newRefreshToken = getRefreshToken();
+    if (newRefreshToken && newRefreshToken !== refreshToken) return requestNewTokens(oldAccessToken);
   ...
+function waitTurn(work: () => Promise<string>): Promise<string> {
+  if (!("locks" in navigator)) return work();
+  return navigator.locks.request("refresh-token", work);
+}
   ...
-  refreshing ??= requestNewTokens().finally(() => {
+  const oldAccessToken = getAccessToken();
+  refreshing ??= waitTurn(() => requestNewTokens(oldAccessToken)).finally(() => {
```

**Chặn gặp lại.** Có bài kiểm tra cho server trả lời trễ 0,3 giây, 1,5 giây và 4 giây: hai tab đều phải chạy tiếp, không ai bị đăng xuất, còn hết phiên thật thì vẫn phải báo trong 3 giây. Code cũ hỏng 6 trên 11 mục, code mới đạt hết.
