"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import styles from "./admin-shell.module.css";
import {
  bool,
  formatMoney,
  number,
  PageControls,
  text,
  ToggleBadge,
  useAdminFetch,
} from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

const PAGE_SIZE = 20;

export function ProductsListClient() {
  const adminFetch = useAdminFetch();
  const [products, setProducts] = useState<Row[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async (targetPage: number) => {
    setLoading(true);
    setMessage("");
    try {
      const payload = await adminFetch<{ data: Row[]; meta: { totalPages: number } }>(
        `/api/products?limit=${PAGE_SIZE}&page=${targetPage}&includeUnpublished=true`,
      );
      setProducts(payload.data);
      setTotalPages(Math.max(1, payload.meta.totalPages));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể tải dữ liệu.");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(page), 0);
    return () => window.clearTimeout(timer);
  }, [load, page]);

  const patch = async (slug: string, data: object) => {
    await adminFetch(`/api/products/${slug}`, { method: "PATCH", body: JSON.stringify(data) });
    await load(page);
  };

  const remove = async (slug: string, name: string) => {
    if (!window.confirm(`Xóa sản phẩm "${name}"? Hành động này không thể hoàn tác.`)) return;
    await adminFetch(`/api/products/${slug}`, { method: "DELETE" });
    await load(page);
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Sản phẩm</h2>
        <Link className={styles.button} href="/admin/products/new">+ Sản phẩm mới</Link>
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
                  <th>Sản phẩm</th>
                  <th>SKU</th>
                  <th>Giá</th>
                  <th>Tồn</th>
                  <th>Hiển thị</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {products.map((row) => (
                  <tr key={row.id}>
                    <td><Link href={`/san-pham/${text(row.slug)}`}>{text(row.name)}</Link></td>
                    <td>{text(row.sku) || "—"}</td>
                    <td>{formatMoney(row.price)}</td>
                    <td>
                      <input
                        className={styles.control}
                        type="number"
                        min="0"
                        defaultValue={number(row.stock)}
                        onBlur={(event) => {
                          const stock = Number(event.currentTarget.value);
                          if (stock !== number(row.stock)) {
                            void patch(text(row.slug), { stock });
                          }
                        }}
                      />
                    </td>
                    <td>
                      <ToggleBadge
                        active={bool(row.published)}
                        onLabel="Đang bán"
                        offLabel="Đã ẩn"
                        onClick={() => void patch(text(row.slug), { published: !bool(row.published) })}
                      />
                    </td>
                    <td>
                      <div className={styles.rowActions}>
                        <Link href={`/admin/products/${text(row.slug)}`}>Sửa</Link>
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
                ))}
              </tbody>
            </table>
          </div>
          {!products.length ? <p className={styles.empty}>Chưa có sản phẩm nào.</p> : null}
          <PageControls page={page} totalPages={totalPages} onChange={setPage} />
        </section>
      )}
    </>
  );
}
