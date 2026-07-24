"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import styles from "./admin-shell.module.css";
import { bool, number, text, ToggleBadge, useAdminFetch } from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

function NavigationRow({
  row,
  save,
  remove,
}: {
  row: Row;
  save: (id: number, data: object) => Promise<void>;
  remove: (id: number, label: string) => Promise<void>;
}) {
  const [label, setLabel] = useState(text(row.label));
  const [href, setHref] = useState(text(row.href));
  const [sortOrder, setSortOrder] = useState(number(row.sortOrder));
  const [placement, setPlacement] = useState(text(row.placement) || "primary");
  return (
    <tr>
      <td>
        <input
          className={styles.control}
          value={label}
          onChange={(event) => setLabel(event.target.value)}
        />
      </td>
      <td>
        <input
          className={styles.control}
          value={href}
          onChange={(event) => setHref(event.target.value)}
        />
      </td>
      <td>
        <select
          className={styles.control}
          value={placement}
          onChange={(event) => setPlacement(event.target.value)}
        >
          <option value="primary">Menu chính</option>
          <option value="footer">Chân trang</option>
        </select>
      </td>
      <td>
        <input
          className={styles.control}
          type="number"
          value={sortOrder}
          onChange={(event) => setSortOrder(Number(event.target.value))}
        />
      </td>
      <td>
        <ToggleBadge
          active={bool(row.published)}
          onLabel="Đang hiện"
          offLabel="Đã ẩn"
          onClick={() => void save(row.id, { published: !bool(row.published) })}
        />
      </td>
      <td>
        <div className={styles.rowActions}>
          <button
            type="button"
            className={styles.button}
            onClick={() => void save(row.id, { label, href, sortOrder, placement })}
          >
            Lưu
          </button>
          <button
            type="button"
            className={styles.deleteAction}
            onClick={() => void remove(row.id, text(row.label))}
          >
            Xóa
          </button>
        </div>
      </td>
    </tr>
  );
}

export function NavigationListClient() {
  const adminFetch = useAdminFetch();
  const [navigation, setNavigation] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const [primary, footer] = await Promise.all([
        adminFetch<{ data: Row[] }>("/api/navigation?placement=primary&includeUnpublished=true"),
        adminFetch<{ data: Row[] }>("/api/navigation?placement=footer&includeUnpublished=true"),
      ]);
      setNavigation([...primary.data, ...footer.data]);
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
    await adminFetch(`/api/navigation/${id}`, { method: "PATCH", body: JSON.stringify(data) });
    await load();
  };

  const remove = async (id: number, label: string) => {
    if (!window.confirm(`Xóa mục menu "${label}"? Hành động này không thể hoàn tác.`)) return;
    await adminFetch(`/api/navigation/${id}`, { method: "DELETE" });
    await load();
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Menu điều hướng</h2>
        <Link className={styles.button} href="/admin/navigation/new">+ Thêm mục menu</Link>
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
                  <th>Nhãn</th>
                  <th>Đường dẫn</th>
                  <th>Vị trí</th>
                  <th>Thứ tự</th>
                  <th>Hiển thị</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {navigation.map((row) => (
                  <NavigationRow key={row.id} row={row} save={save} remove={remove} />
                ))}
              </tbody>
            </table>
          </div>
          {!navigation.length ? <p className={styles.empty}>Chưa có mục menu nào.</p> : null}
        </section>
      )}
    </>
  );
}
