"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type FetchPageResult<T> = { items: T[]; total: number; totalPages: number };

export type FetchPage<T> = (params: {
  page: number;
  pageSize: number;
  search: string;
}) => Promise<FetchPageResult<T>>;

/**
 * Trạng thái phân trang + tìm kiếm dùng chung cho các màn danh sách trong
 * admin (sản phẩm, đơn hàng...). `fetchPage` không cần useCallback ở nơi gọi —
 * hook luôn đọc bản mới nhất qua ref nên không gây vòng lặp fetch lại.
 */
export function useAdminListQuery<T>(
  fetchPage: FetchPage<T>,
  options?: { defaultPageSize?: number },
) {
  const fetchPageRef = useRef(fetchPage);
  useEffect(() => {
    fetchPageRef.current = fetchPage;
  });

  const [items, setItems] = useState<T[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(options?.defaultPageSize ?? 10);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const load = useCallback(async (targetPage: number, targetPageSize: number, targetSearch: string) => {
    setLoading(true);
    setMessage("");
    try {
      const result = await fetchPageRef.current({
        page: targetPage,
        pageSize: targetPageSize,
        search: targetSearch,
      });
      setItems(result.items);
      setTotal(result.total);
      setTotalPages(Math.max(1, result.totalPages));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể tải dữ liệu.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(page, pageSize, debouncedSearch), 0);
    return () => window.clearTimeout(timer);
  }, [load, page, pageSize, debouncedSearch]);

  const changePageSize = (nextSize: number) => {
    setPageSize(nextSize);
    setPage(1);
  };

  const reload = useCallback(
    () => load(page, pageSize, debouncedSearch),
    [load, page, pageSize, debouncedSearch],
  );

  return {
    items,
    total,
    page,
    setPage,
    pageSize,
    changePageSize,
    totalPages,
    loading,
    message,
    search,
    setSearch,
    debouncedSearch,
    reload,
  };
}
