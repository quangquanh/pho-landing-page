"use client";

import { useEffect } from "react";

/**
 * Theme công khai đặt `html { overflow-x: hidden }` toàn site (nạp global
 * trong app/layout.tsx) — điều này vô hiệu hoá `position: sticky` của sidebar
 * admin (sidebar cuộn theo trang thay vì dính lại). Ghi đè lại chỉ khi vào
 * trang admin, khôi phục lại giá trị cũ khi rời trang.
 */
export function useAdminOverflowFix() {
  useEffect(() => {
    const previous = document.documentElement.style.overflowX;
    document.documentElement.style.overflowX = "visible";

    return () => {
      document.documentElement.style.overflowX = previous;
    };
  }, []);
}
