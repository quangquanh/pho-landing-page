"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import styles from "./admin-shell.module.css";
import { bool, PageControls, text, ToggleBadge, useAdminFetch } from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

const PAGE_SIZE = 20;

export function JobsListClient() {
  const adminFetch = useAdminFetch();
  const [jobs, setJobs] = useState<Row[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async (targetPage: number) => {
    setLoading(true);
    setMessage("");
    try {
      const payload = await adminFetch<{ data: Row[]; meta: { totalPages: number } }>(
        `/api/jobs?limit=${PAGE_SIZE}&page=${targetPage}&includeUnpublished=true`,
      );
      setJobs(payload.data);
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
    await adminFetch(`/api/jobs/${slug}`, { method: "PATCH", body: JSON.stringify(data) });
    await load(page);
  };

  const remove = async (slug: string, title: string) => {
    if (!window.confirm(`Xóa tin tuyển dụng "${title}"? Hành động này không thể hoàn tác.`)) return;
    await adminFetch(`/api/jobs/${slug}`, { method: "DELETE" });
    await load(page);
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Tuyển dụng</h2>
        <Link className={styles.button} href="/admin/jobs/new">+ Đăng tuyển dụng</Link>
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
                  <th>Vị trí</th>
                  <th>Trạng thái</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {jobs.map((row) => (
                  <tr key={row.id}>
                    <td><Link href={`/tuyen-dung/${text(row.slug)}`}>{text(row.title)}</Link></td>
                    <td>
                      <ToggleBadge
                        active={bool(row.published)}
                        onLabel="Hiện"
                        offLabel="Ẩn"
                        onClick={() => void patch(text(row.slug), { published: !bool(row.published) })}
                      />
                    </td>
                    <td>
                      <div className={styles.rowActions}>
                        <Link href={`/admin/jobs/${text(row.slug)}`}>Sửa</Link>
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
          {!jobs.length ? <p className={styles.empty}>Chưa có tin tuyển dụng nào.</p> : null}
          <PageControls page={page} totalPages={totalPages} onChange={setPage} />
        </section>
      )}
    </>
  );
}
