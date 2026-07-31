"use client";

import { useState } from "react";
import styles from "./admin-shell.module.css";

/**
 * Thông báo dùng chung cho các form/list trong admin — tách rõ thành công
 * (xanh) và lỗi (đỏ) thay vì luôn hiển thị cùng một màu.
 */
export function useAdminMessage() {
  const [message, setMessageText] = useState("");
  const [isError, setIsError] = useState(false);

  return {
    message,
    isError,
    setSuccess(text: string) {
      setMessageText(text);
      setIsError(false);
    },
    setError(text: string) {
      setMessageText(text);
      setIsError(true);
    },
    clear() {
      setMessageText("");
    },
  };
}

export function AdminMessage({ message, isError }: { message: string; isError: boolean }) {
  if (!message) return null;
  return <div className={isError ? styles.notice : styles.noticeSuccess}>{message}</div>;
}

export function text(value: unknown) {
  return typeof value === "string" ? value : "";
}

export function number(value: unknown) {
  return typeof value === "number" ? value : 0;
}

export function bool(value: unknown) {
  return value === true;
}

export function formatMoney(value: unknown) {
  return `${new Intl.NumberFormat("vi-VN").format(number(value))} ₫`;
}

export const statusLabels: Record<string, string> = {
  pending: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  preparing: "Đang chuẩn bị",
  completed: "Hoàn tất",
  cancelled: "Đã hủy",
};

const statusBadgeClass: Record<string, string> = {
  pending: styles.badgeWarn,
  confirmed: styles.badgeGood,
  preparing: styles.badgeWarn,
  completed: styles.badgeGood,
  cancelled: styles.badgeMuted,
};

export function StatusBadge({ status }: { status: string }) {
  const label = statusLabels[status] ?? status;
  const className = statusBadgeClass[status] ?? styles.badgeMuted;
  return <span className={`${styles.badge} ${className}`}>{label}</span>;
}

export function ToggleBadge({
  active,
  onLabel,
  offLabel,
  onClick,
}: {
  active: boolean;
  onLabel: string;
  offLabel: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`${styles.badge} ${active ? styles.badgeGood : styles.badgeMuted}`}
      style={{ border: 0, cursor: "pointer" }}
      onClick={onClick}
    >
      {active ? onLabel : offLabel}
    </button>
  );
}

export function PageControls({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;
  return (
    <div className={styles.pageControls}>
      <button
        type="button"
        className={styles.buttonGhost}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        ← Trước
      </button>
      <span>
        Trang {page} / {totalPages}
      </span>
      <button
        type="button"
        className={styles.buttonGhost}
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Sau →
      </button>
    </div>
  );
}

export function useAdminFetch() {
  const adminFetch = async <T,>(url: string, init?: RequestInit): Promise<T> => {
    const response = await fetch(url, {
      ...init,
      credentials: "include",
      headers: {
        ...(!(init?.body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
        ...init?.headers,
      },
    });
    if (response.status === 401) {
      window.location.href = "/admin/login";
      throw new Error("Phiên đăng nhập đã hết hạn.");
    }
    const payload = response.status === 204 ? null : await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(payload?.error?.message ?? "Không thể tải dữ liệu quản trị.");
    }
    return payload as T;
  };
  return adminFetch;
}
