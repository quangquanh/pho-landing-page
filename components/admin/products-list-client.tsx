"use client";

import Link from "next/link";
import styles from "./admin-shell.module.css";
import productStyles from "./products-list.module.css";
import { AdminListToolbar, AdminPagination } from "./admin-list-controls";
import { useAdminListQuery } from "./use-admin-list-query";
import { bool, formatMoney, number, text, ToggleBadge, useAdminFetch } from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;
const LOW_STOCK_THRESHOLD = 10;

export function ProductsListClient() {
  const adminFetch = useAdminFetch();

  const {
    items: products,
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
      `/api/products?${params}`,
    );
    return { items: payload.data, total: payload.meta.total, totalPages: payload.meta.totalPages };
  });

  const patch = async (slug: string, data: object) => {
    await adminFetch(`/api/products/${slug}`, { method: "PATCH", body: JSON.stringify(data) });
    await reload();
  };

  const remove = async (slug: string, name: string) => {
    if (!window.confirm(`Xóa sản phẩm "${name}"? Hành động này không thể hoàn tác.`)) return;
    await adminFetch(`/api/products/${slug}`, { method: "DELETE" });
    await reload();
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Sản phẩm</h2>
        <Link className={styles.button} href="/admin/products/new">+ Sản phẩm mới</Link>
      </div>
      {message ? <div className={styles.notice}>{message}</div> : null}
      <section className={styles.panel}>
        <AdminListToolbar
          total={total}
          itemLabel="sản phẩm"
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Tìm theo tên món…"
        />
        {loading ? (
          <div className={styles.loadingState}>Đang tải…</div>
        ) : (
          <>
            <div className={productStyles.list}>
              {products.map((row) => {
                const slug = text(row.slug);
                const stock = number(row.stock);
                const trackInventory = bool(row.trackInventory);
                const isLowStock = trackInventory && stock <= LOW_STOCK_THRESHOLD;
                const comparePrice = number(row.comparePrice);
                const category = text(row.category);
                const imageUrl = text(row.imageUrl);

                return (
                  <div className={productStyles.row} key={row.id}>
                    <div className={productStyles.thumb}>
                      {imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={imageUrl} alt="" />
                      ) : (
                        <span className={productStyles.thumbFallback}>—</span>
                      )}
                    </div>

                    <div className={productStyles.info}>
                      <Link className={productStyles.name} href={`/san-pham/${slug}`}>
                        {text(row.name)}
                      </Link>
                      <div className={productStyles.meta}>
                        {category ? <span className={productStyles.tag}>{category}</span> : null}
                        {bool(row.featured) ? (
                          <span className={`${productStyles.tag} ${productStyles.tagFeatured}`}>
                            ★ Nổi bật
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <span className={productStyles.sku}>{text(row.sku) || "—"}</span>

                    <div className={productStyles.price}>
                      <span className={productStyles.priceNow}>{formatMoney(row.price)}</span>
                      {comparePrice > 0 ? (
                        <span className={productStyles.priceWas}>{formatMoney(comparePrice)}</span>
                      ) : null}
                    </div>

                    <div className={productStyles.stock}>
                      <input
                        className={`${productStyles.stockInput} ${isLowStock ? productStyles.stockLow : ""}`}
                        type="number"
                        min="0"
                        defaultValue={stock}
                        onBlur={(event) => {
                          const nextStock = Number(event.currentTarget.value);
                          if (nextStock !== stock) void patch(slug, { stock: nextStock });
                        }}
                      />
                      {isLowStock ? <div className={productStyles.stockHint}>Sắp hết</div> : null}
                    </div>

                    <div className={productStyles.status}>
                      <ToggleBadge
                        active={bool(row.published)}
                        onLabel="Đang bán"
                        offLabel="Đã ẩn"
                        onClick={() => void patch(slug, { published: !bool(row.published) })}
                      />
                    </div>

                    <div className={productStyles.actions}>
                      <Link className={productStyles.iconButton} href={`/admin/products/${slug}`}>
                        Sửa
                      </Link>
                      <button
                        type="button"
                        className={`${productStyles.iconButton} ${productStyles.iconButtonDanger}`}
                        onClick={() => void remove(slug, text(row.name))}
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            {!products.length ? (
              <p className={styles.empty}>
                {debouncedSearch
                  ? `Không tìm thấy sản phẩm nào khớp với "${debouncedSearch}".`
                  : "Chưa có sản phẩm nào."}
              </p>
            ) : null}
            {products.length ? (
              <AdminPagination
                page={page}
                pageSize={pageSize}
                pageSizeOptions={PAGE_SIZE_OPTIONS}
                total={total}
                totalPages={totalPages}
                itemLabel="sản phẩm"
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
