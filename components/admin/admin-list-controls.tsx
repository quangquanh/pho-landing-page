"use client";

import listStyles from "./admin-list.module.css";

function pageList(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
  const pages = new Set([1, 2, total - 1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
  const result: (number | "…")[] = [];
  sorted.forEach((page, index) => {
    if (index > 0 && page - (sorted[index - 1] as number) > 1) result.push("…");
    result.push(page);
  });
  return result;
}

export function AdminListToolbar({
  total,
  itemLabel,
  search,
  onSearchChange,
  searchPlaceholder,
}: {
  total: number;
  itemLabel: string;
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
}) {
  return (
    <div className={listStyles.toolbar}>
      <span className={listStyles.count}>
        <strong>{total}</strong> {itemLabel}
      </span>
      <div className={listStyles.searchBox}>
        <input
          type="text"
          className={listStyles.searchInput}
          placeholder={searchPlaceholder}
          value={search}
          onChange={(event) => onSearchChange(event.currentTarget.value)}
          aria-label={searchPlaceholder}
        />
      </div>
    </div>
  );
}

export function AdminPagination({
  page,
  pageSize,
  pageSizeOptions,
  total,
  totalPages,
  itemLabel,
  onPageChange,
  onPageSizeChange,
}: {
  page: number;
  pageSize: number;
  pageSizeOptions: readonly number[];
  total: number;
  totalPages: number;
  itemLabel: string;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}) {
  return (
    <div className={listStyles.footer}>
      <span className={listStyles.footerInfo}>
        Hiển thị {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} trong {total}{" "}
        {itemLabel}
      </span>
      <label className={listStyles.pageSizeSelect}>
        Mỗi trang
        <select value={pageSize} onChange={(event) => onPageSizeChange(Number(event.currentTarget.value))}>
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </label>
      {totalPages > 1 ? (
        <div className={listStyles.pager}>
          <button
            type="button"
            className={listStyles.pageButton}
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Trang trước"
          >
            ‹
          </button>
          {pageList(page, totalPages).map((item, index) =>
            item === "…" ? (
              <span className={listStyles.pageEllipsis} key={`ellipsis-${index}`}>
                …
              </span>
            ) : (
              <button
                type="button"
                key={item}
                className={`${listStyles.pageButton} ${
                  item === page ? listStyles.pageButtonActive : ""
                }`}
                onClick={() => onPageChange(item)}
                aria-current={item === page ? "page" : undefined}
              >
                {item}
              </button>
            ),
          )}
          <button
            type="button"
            className={listStyles.pageButton}
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            aria-label="Trang sau"
          >
            ›
          </button>
        </div>
      ) : null}
    </div>
  );
}
