"use client";

import Link from "next/link";
import styles from "./admin-shell.module.css";
import articleStyles from "./articles-list.module.css";
import { AdminListToolbar, AdminPagination } from "./admin-list-controls";
import { useAdminListQuery } from "./use-admin-list-query";
import { bool, text, ToggleBadge, useAdminFetch } from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

function formatArticleDate(value: unknown) {
  if (typeof value !== "string") return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function ArticlesListClient() {
  const adminFetch = useAdminFetch();

  const {
    items: articles,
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
      includeUnpublished: "true",
    });
    if (targetSearch) params.set("q", targetSearch);
    const payload = await adminFetch<{ data: Row[]; meta: { total: number; totalPages: number } }>(
      `/api/articles?${params}`,
    );
    return { items: payload.data, total: payload.meta.total, totalPages: payload.meta.totalPages };
  });

  const patch = async (slug: string, data: object) => {
    await adminFetch(`/api/articles/${slug}`, { method: "PATCH", body: JSON.stringify(data) });
    await reload();
  };

  const remove = async (slug: string, title: string) => {
    if (!window.confirm(`Xóa bài viết "${title}"? Hành động này không thể hoàn tác.`)) return;
    await adminFetch(`/api/articles/${slug}`, { method: "DELETE" });
    await reload();
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Bài viết</h2>
        <Link className={styles.button} href="/admin/articles/new">+ Viết bài</Link>
      </div>
      {message ? <div className={styles.notice}>{message}</div> : null}
      <section className={styles.panel}>
        <AdminListToolbar
          total={total}
          itemLabel="bài viết"
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Tìm theo tiêu đề bài viết…"
        />
        {loading ? (
          <div className={styles.loadingState}>Đang tải…</div>
        ) : (
          <>
            <div className={articleStyles.list}>
              {articles.map((row) => {
                const slug = text(row.slug);
                const imageUrl = text(row.imageUrl);

                return (
                  <div className={articleStyles.row} key={row.id}>
                    <div className={articleStyles.thumb}>
                      {imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={imageUrl} alt="" />
                      ) : (
                        <span className={articleStyles.thumbFallback}>—</span>
                      )}
                    </div>

                    <div className={articleStyles.info}>
                      <Link className={articleStyles.title} href={`/${slug}/`}>
                        {text(row.title)}
                      </Link>
                      {text(row.excerpt) ? (
                        <p className={articleStyles.excerpt}>{text(row.excerpt)}</p>
                      ) : null}
                    </div>

                    <span className={articleStyles.date}>
                      {formatArticleDate(row.publishedAt ?? row.createdAt)}
                    </span>

                    <div className={articleStyles.status}>
                      <ToggleBadge
                        active={bool(row.published)}
                        onLabel="Đã đăng"
                        offLabel="Bản nháp"
                        onClick={() => void patch(slug, { published: !bool(row.published) })}
                      />
                    </div>

                    <div className={articleStyles.actions}>
                      <Link className={articleStyles.iconButton} href={`/admin/articles/${slug}`}>
                        Sửa
                      </Link>
                      <button
                        type="button"
                        className={`${articleStyles.iconButton} ${articleStyles.iconButtonDanger}`}
                        onClick={() => void remove(slug, text(row.title))}
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            {!articles.length ? (
              <p className={styles.empty}>
                {debouncedSearch
                  ? `Không tìm thấy bài viết nào khớp với "${debouncedSearch}".`
                  : "Chưa có bài viết nào."}
              </p>
            ) : null}
            {articles.length ? (
              <AdminPagination
                page={page}
                pageSize={pageSize}
                pageSizeOptions={PAGE_SIZE_OPTIONS}
                total={total}
                totalPages={totalPages}
                itemLabel="bài viết"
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
