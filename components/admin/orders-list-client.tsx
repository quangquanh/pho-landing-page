"use client";

import styles from "./admin-shell.module.css";
import orderStyles from "./orders-list.module.css";
import { AdminListToolbar, AdminPagination } from "./admin-list-controls";
import { useAdminListQuery } from "./use-admin-list-query";
import { formatMoney, StatusBadge, statusLabels, text, useAdminFetch } from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

function formatOrderDate(value: unknown) {
  if (typeof value !== "string") return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function OrdersListClient() {
  const adminFetch = useAdminFetch();

  const {
    items: orders,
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
  } = useAdminListQuery<Row>(async ({ page: targetPage, pageSize: targetPageSize, search: targetSearch }) => {
    const params = new URLSearchParams({
      limit: String(targetPageSize),
      page: String(targetPage),
    });
    if (targetSearch) params.set("q", targetSearch);
    const payload = await adminFetch<{ data: Row[]; meta: { total: number; totalPages: number } }>(
      `/api/orders?${params}`,
    );
    return { items: payload.data, total: payload.meta.total, totalPages: payload.meta.totalPages };
  });

  const patch = async (id: number, data: object) => {
    await adminFetch(`/api/orders/${id}`, { method: "PATCH", body: JSON.stringify(data) });
    await reload();
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Đơn hàng</h2>
      </div>
      {message ? <div className={styles.notice}>{message}</div> : null}
      <section className={styles.panel}>
        <AdminListToolbar
          total={total}
          itemLabel="đơn hàng"
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Tìm theo mã đơn, tên khách, SĐT…"
        />
        {loading ? (
          <div className={styles.loadingState}>Đang tải…</div>
        ) : (
          <>
            <div className={orderStyles.list}>
              {orders.map((row) => (
                <div className={orderStyles.row} key={row.id}>
                  <div className={orderStyles.orderInfo}>
                    <span className={orderStyles.orderNumber}>{text(row.orderNumber)}</span>
                    <div className={orderStyles.orderDate}>{formatOrderDate(row.createdAt)}</div>
                  </div>

                  <div className={orderStyles.customer}>
                    <span className={orderStyles.customerName}>{text(row.fullName)}</span>
                    <div className={orderStyles.customerPhone}>{text(row.phone)}</div>
                  </div>

                  <div className={orderStyles.shipping}>
                    <span className={orderStyles.tag}>
                      {text(row.shippingMethod) === "pickup" ? "Tự đến nhận" : "Giao tận nơi"}
                    </span>
                  </div>

                  <span className={orderStyles.total}>{formatMoney(row.total)}</span>

                  <div className={orderStyles.statusGroup}>
                    <StatusBadge status={text(row.status)} />
                    <select
                      className={orderStyles.statusSelect}
                      value={text(row.status)}
                      onChange={(event) => void patch(row.id, { status: event.target.value })}
                    >
                      {["pending", "confirmed", "preparing", "completed", "cancelled"].map(
                        (status) => (
                          <option key={status} value={status}>
                            {statusLabels[status]}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                </div>
              ))}
            </div>
            {!orders.length ? (
              <p className={styles.empty}>
                {debouncedSearch
                  ? `Không tìm thấy đơn hàng nào khớp với "${debouncedSearch}".`
                  : "Chưa có đơn hàng nào."}
              </p>
            ) : null}
            {orders.length ? (
              <AdminPagination
                page={page}
                pageSize={pageSize}
                pageSizeOptions={PAGE_SIZE_OPTIONS}
                total={total}
                totalPages={totalPages}
                itemLabel="đơn hàng"
                onPageChange={setPage}
                onPageSizeChange={changePageSize}
              />
            ) : null}
          </>
        )}
      </section>
    </>
  );
}
