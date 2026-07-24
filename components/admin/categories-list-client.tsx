"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import styles from "./admin-shell.module.css";
import { bool, number, text, ToggleBadge, useAdminFetch } from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

function CategoryRow({
  row,
  save,
  remove,
}: {
  row: Row;
  save: (slug: string, data: object) => Promise<void>;
  remove: (slug: string, name: string) => Promise<void>;
}) {
  const [name, setName] = useState(text(row.name));
  const [description, setDescription] = useState(text(row.description));
  const [sortOrder, setSortOrder] = useState(number(row.sortOrder));

  return (
    <tr>
      <td>
        <input className={styles.control} value={name} onChange={(event) => setName(event.target.value)} />
      </td>
      <td>{text(row.slug)}</td>
      <td>
        <input
          className={styles.control}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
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
          onClick={() => void save(text(row.slug), { published: !bool(row.published) })}
        />
      </td>
      <td>
        <div className={styles.rowActions}>
          <button
            className={styles.button}
            onClick={() => void save(text(row.slug), { name, description, sortOrder })}
          >
            Lưu
          </button>
          <button
            type="button"
            className={styles.deleteAction}
            onClick={() => void remove(text(row.slug), text(row.name))}
          >
            Xóa
          </button>
        </div>
      </td>
    </tr>
  );
}

export function CategoriesListClient() {
  const adminFetch = useAdminFetch();
  const [categories, setCategories] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const payload = await adminFetch<{ data: Row[] }>(
        "/api/product-categories?includeUnpublished=true",
      );
      setCategories(payload.data);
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

  const patch = async (slug: string, data: object) => {
    await adminFetch(`/api/product-categories/${slug}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
    await load();
  };

  const remove = async (slug: string, name: string) => {
    if (!window.confirm(`Xóa danh mục "${name}"? Hành động này không thể hoàn tác.`)) return;
    await adminFetch(`/api/product-categories/${slug}`, { method: "DELETE" });
    await load();
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Danh mục</h2>
        <Link className={styles.button} href="/admin/categories/new">+ Thêm danh mục</Link>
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
                  <th>Tên</th>
                  <th>Slug</th>
                  <th>Mô tả</th>
                  <th>Thứ tự</th>
                  <th>Hiển thị</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {categories.map((row) => (
                  <CategoryRow key={row.id} row={row} save={patch} remove={remove} />
                ))}
              </tbody>
            </table>
          </div>
          {!categories.length ? <p className={styles.empty}>Chưa có danh mục nào.</p> : null}
        </section>
      )}
    </>
  );
}
