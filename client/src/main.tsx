import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

// Gắn ứng dụng React vào <div id="root"> trong index.html
// StrictMode: lúc dev, React chạy useEffect hai lần để mình sớm thấy lỗi quên dọn dẹp
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
