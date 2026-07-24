"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import styles from "./admin-shell.module.css";
import { bool, number, text, ToggleBadge, useAdminFetch } from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

function CouponRow({
  row,
  save,
  remove,
}: {
  row: Row;
  save: (id: number, data: object) => Promise<void>;
  remove: (id: number, code: string) => Promise<void>;
}) {
  const [value, setValue] = useState(number(row.value));
  const [minOrder, setMinOrder] = useState(number(row.minOrder));
  const [maxDiscount, setMaxDiscount] = useState(
    row.maxDiscount == null ? "" : String(number(row.maxDiscount)),
  );
  const [usageLimit, setUsageLimit] = useState(
    row.usageLimit == null ? "" : String(number(row.usageLimit)),
  );
  return (
    <tr>
      <td><b>{text(row.code)}</b></td>
      <td>
        <input
          className={styles.control}
          type="number"
          min="1"
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
        />
      </td>
      <td>
        <input
          className={styles.control}
          type="number"
          min="0"
          value={minOrder}
          onChange={(event) => setMinOrder(Number(event.target.value))}
        />
      </td>
      <td>
        <input
          className={styles.control}
          type="number"
          min="0"
          value={maxDiscount}
          onChange={(event) => setMaxDiscount(event.target.value)}
        />
      </td>
      <td>
        <input
          className={styles.control}
          type="number"
          min="1"
          value={usageLimit}
          onChange={(event) => setUsageLimit(event.target.value)}
        />
      </td>
      <td>{number(row.usedCount)}</td>
      <td>
        <ToggleBadge
          active={bool(row.active)}
          onLabel="Đang bật"
          offLabel="Đã tắt"
          onClick={() => void save(row.id, { active: !bool(row.active) })}
        />
      </td>
      <td>
        <div className={styles.rowActions}>
          <button
            type="button"
            className={styles.button}
            onClick={() =>
              void save(row.id, {
                value,
                minOrder,
                maxDiscount: maxDiscount === "" ? null : Number(maxDiscount),
                usageLimit: usageLimit === "" ? null : Number(usageLimit),
              })
            }
          >
            Lưu
          </button>
          <button
            type="button"
            className={styles.deleteAction}
            onClick={() => void remove(row.id, text(row.code))}
          >
            Xóa
          </button>
        </div>
      </td>
    </tr>
  );
}

export function CouponsListClient() {
  const adminFetch = useAdminFetch();
  const [coupons, setCoupons] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const payload = await adminFetch<{ data: Row[] }>("/api/coupons?limit=100");
      setCoupons(payload.data);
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

  const save = async (id: number, data: object) => {
    await adminFetch(`/api/coupons/${id}`, { method: "PATCH", body: JSON.stringify(data) });
    await load();
  };

  const remove = async (id: number, code: string) => {
    if (!window.confirm(`Xóa mã giảm giá "${code}"? Hành động này không thể hoàn tác.`)) return;
    await adminFetch(`/api/coupons/${id}`, { method: "DELETE" });
    await load();
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Mã giảm giá</h2>
        <Link className={styles.button} href="/admin/coupons/new">+ Tạo mã giảm giá</Link>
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
                  <th>Giá trị</th>
                  <th>Đơn tối thiểu</th>
                  <th>Giảm tối đa</th>
                  <th>Giới hạn lượt</th>
                  <th>Đã dùng</th>
                  <th>Trạng thái</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {coupons.map((row) => (
                  <CouponRow key={row.id} row={row} save={save} remove={remove} />
                ))}
              </tbody>
            </table>
          </div>
          {!coupons.length ? <p className={styles.empty}>Chưa có mã giảm giá nào.</p> : null}
        </section>
      )}
    </>
  );
}
