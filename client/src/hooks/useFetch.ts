import { useCallback, useEffect, useState } from "react";
import { getErrorMessage, getErrorStatus } from "../utils/apiError";

// Lấy dữ liệu từ server khi mở trang, kèm sẵn lúc đang tải và lúc lỗi.
//   const { data, error, loading, reload } = useFetch(getSpecialties);
//
// Tải lại hay qua trang khác thì data cũ vẫn còn cho tới khi có data mới, để trang khỏi nháy.
//
// load phải là hàm cố định: hàm import từ services, hoặc bọc bằng useCallback.
// Viết thẳng useFetch(() => ...) thì mỗi lần vẽ lại là một hàm mới, trang sẽ gọi API mãi không dừng.
export function useFetch<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorStatus, setErrorStatus] = useState<number>(); // mã lỗi, ví dụ 404
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0); // tăng lên 1 là tải lại

  useEffect(() => {
    // Rời trang khi chưa tải xong thì bỏ kết quả đi, không cập nhật nữa
    let ignore = false;

    async function run() {
      setLoading(true);
      setError(null);
      setErrorStatus(undefined);
      try {
        const result = await load();
        if (!ignore) setData(result);
      } catch (err) {
        if (!ignore) {
          setError(getErrorMessage(err));
          setErrorStatus(getErrorStatus(err));
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    run();

    return () => {
      ignore = true;
    };
  }, [load, count]);

  const reload = useCallback(() => setCount((n) => n + 1), []);

  return { data, error, errorStatus, loading, reload };
}
