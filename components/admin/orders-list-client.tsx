"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "./admin-shell.module.css";
import {
  formatMoney,
  number,
  StatusBadge,
  statusLabels,
  text,
  useAdminFetch,
} from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

export function OrdersListClient() {
  const adminFetch = useAdminFetch();
  const [orders, setOrders] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const payload = await adminFetch<{ data: Row[] }>("/api/orders?limit=50");
      setOrders(payload.data);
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
    await adminFetch(`/api/orders/${id}`, { method: "PATCH", body: JSON.stringify(data) });
    await load();
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Đơn hàng</h2>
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
                  <th>Mã</th>
                  <th>Khách</th>
                  <th>Nhận món</th>
                  <th>Tổng</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((row) => (
                  <tr key={row.id}>
                    <td><b>{text(row.orderNumber)}</b></td>
                    <td>{text(row.fullName)}<br />{text(row.phone)}</td>
                    <td>{text(row.shippingMethod) === "pickup" ? "Tự đến nhận" : "Giao tận nơi"}</td>
                    <td>{formatMoney(row.total)}</td>
                    <td>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <StatusBadge status={text(row.status)} />
                        <select
                          className={styles.status}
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!orders.length ? <p className={styles.empty}>Chưa có đơn hàng nào.</p> : null}
        </section>
      )}
    </>
  );
}
