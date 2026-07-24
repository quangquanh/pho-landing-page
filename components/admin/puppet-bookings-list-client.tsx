"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "./admin-shell.module.css";
import {
  number,
  StatusBadge,
  statusLabels,
  text,
  useAdminFetch,
} from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

export function PuppetBookingsListClient() {
  const adminFetch = useAdminFetch();
  const [bookings, setBookings] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const payload = await adminFetch<{ data: Row[] }>("/api/puppet-bookings?limit=50");
      setBookings(payload.data);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể tải dữ liệu.");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const patch = async (id: number, data: object) => {
    await adminFetch(`/api/puppet-bookings/${id}`, { method: "PATCH", body: JSON.stringify(data) });
    await load();
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Đăng ký múa rối</h2>
      </div>
      {message ? <div className={styles.notice}>{message}</div> : null}
      {loading ? (
        <div className={styles.loadingState}>Đang tải…</div>
      ) : (
        <section className={styles.panel}>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Khách</th>
                  <th>Chi nhánh</th>
                  <th>Ngày</th>
                  <th>Số khách</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((row) => (
                  <tr key={row.id}>
                    <td>{text(row.fullName)}<br />{text(row.phone)}</td>
                    <td>{text(row.branch)}</td>
                    <td>{text(row.visitDate)}</td>
                    <td>{number(row.guestCount)}</td>
                    <td>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <StatusBadge status={text(row.status)} />
                        <select
                          className={styles.status}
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!bookings.length ? <p className={styles.empty}>Chưa có đăng ký múa rối nào.</p> : null}
        </section>
      )}
    </>
  );
}
