"use client";

import styles from "./admin-shell.module.css";
import reservationStyles from "./reservations-list.module.css";
import { AdminListToolbar, AdminPagination } from "./admin-list-controls";
import { useAdminListQuery } from "./use-admin-list-query";
import { number, StatusBadge, statusLabels, text, useAdminFetch } from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

export function ReservationsListClient() {
  const adminFetch = useAdminFetch();

  const {
    items: reservations,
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
      `/api/reservations?${params}`,
    );
    return { items: payload.data, total: payload.meta.total, totalPages: payload.meta.totalPages };
  });

  const patch = async (id: number, data: object) => {
    await adminFetch(`/api/reservations/${id}`, { method: "PATCH", body: JSON.stringify(data) });
    await reload();
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Đặt bàn</h2>
      </div>
      {message ? <div className={styles.notice}>{message}</div> : null}
      <section className={styles.panel}>
        <AdminListToolbar
          total={total}
          itemLabel="lượt đặt bàn"
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Tìm theo tên khách, SĐT, chi nhánh…"
        />
        {loading ? (
          <div className={styles.loadingState}>Đang tải…</div>
        ) : (
          <>
            <div className={reservationStyles.list}>
              {reservations.map((row) => (
                <div className={reservationStyles.row} key={row.id}>
                  <div className={reservationStyles.customer}>
                    <span className={reservationStyles.customerName}>{text(row.fullName)}</span>
                    <div className={reservationStyles.customerPhone}>{text(row.phone)}</div>
                  </div>

                  <span className={reservationStyles.branch}>{text(row.branch)}</span>

                  <div className={reservationStyles.dateTime}>
                    <div className={reservationStyles.date}>{text(row.reservationDate)}</div>
                    <div className={reservationStyles.time}>{text(row.reservationTime)}</div>
                  </div>

                  <span className={reservationStyles.guestCount}>{number(row.guestCount)} khách</span>

                  <div className={reservationStyles.statusGroup}>
                    <StatusBadge status={text(row.status)} />
                    <select
                      className={reservationStyles.statusSelect}
                      value={text(row.status)}
                      onChange={(event) => void patch(row.id, { status: event.target.value })}
                    >
                      {["pending", "confirmed", "completed", "cancelled"].map((status) => (
                        <option key={status} value={status}>
                          {statusLabels[status]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
            {!reservations.length ? (
              <p className={styles.empty}>
                {debouncedSearch
                  ? `Không tìm thấy lượt đặt bàn nào khớp với "${debouncedSearch}".`
                  : "Chưa có đặt bàn nào."}
              </p>
            ) : null}
            {reservations.length ? (
              <AdminPagination
                page={page}
                pageSize={pageSize}
                pageSizeOptions={PAGE_SIZE_OPTIONS}
                total={total}
                totalPages={totalPages}
                itemLabel="lượt đặt bàn"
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
