"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import styles from "./admin-shell.module.css";
import { bool, PageControls, text, ToggleBadge, useAdminFetch } from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

const PAGE_SIZE = 20;

export function ArticlesListClient() {
  const adminFetch = useAdminFetch();
  const [articles, setArticles] = useState<Row[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async (targetPage: number) => {
    setLoading(true);
    setMessage("");
    try {
      const payload = await adminFetch<{ data: Row[]; meta: { totalPages: number } }>(
        `/api/articles?limit=${PAGE_SIZE}&page=${targetPage}&includeUnpublished=true`,
      );
      setArticles(payload.data);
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
    await adminFetch(`/api/articles/${slug}`, { method: "PATCH", body: JSON.stringify(data) });
    await load(page);
  };

  const remove = async (slug: string, title: string) => {
    if (!window.confirm(`Xóa bài viết "${title}"? Hành động này không thể hoàn tác.`)) return;
    await adminFetch(`/api/articles/${slug}`, { method: "DELETE" });
    await load(page);
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Bài viết</h2>
        <Link className={styles.button} href="/admin/articles/new">+ Viết bài</Link>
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
                  <th>Tiêu đề</th>
                  <th>Trạng thái</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {articles.map((row) => (
                  <tr key={row.id}>
                    <td>{text(row.title)}</td>
                    <td>
                      <ToggleBadge
                        active={bool(row.published)}
                        onLabel="Đã đăng"
                        offLabel="Bản nháp"
                        onClick={() => void patch(text(row.slug), { published: !bool(row.published) })}
                      />
                    </td>
                    <td>
                      <div className={styles.rowActions}>
                        <Link href={`/admin/articles/${text(row.slug)}`}>Sửa</Link>
                        <button
                          type="button"
                          className={styles.deleteAction}
                          onClick={() => void remove(text(row.slug), text(row.title))}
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
          {!articles.length ? <p className={styles.empty}>Chưa có bài viết nào.</p> : null}
          <PageControls page={page} totalPages={totalPages} onChange={setPage} />
        </section>
      )}
    </>
  );
}
