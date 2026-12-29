import { Outlet, ScrollRestoration } from "react-router";

// Bọc ngoài mọi trang. ScrollRestoration: qua trang mới thì cuộn lên đầu, bấm Back thì về chỗ cũ
export function Root() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  );
}
