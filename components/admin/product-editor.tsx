"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./admin-shell.module.css";
import commonStyles from "./admin-editor-controls.module.css";
import editorStyles from "./product-editor.module.css";
import { AdminMessage, useAdminMessage } from "./admin-helpers";

type ProductForm = {
  name: string;
  slug: string;
  description: string;
  content: string;
  price: string;
  comparePrice: string;
  sku: string;
  categorySlug: string;
  imageUrl: string;
  images: string;
  featured: boolean;
  published: boolean;
  sortOrder: string;
  stock: string;
  trackInventory: boolean;
};

const emptyForm: ProductForm = {
  name: "",
  slug: "",
  description: "",
  content: "",
  price: "",
  comparePrice: "",
  sku: "",
  categorySlug: "",
  imageUrl: "",
  images: "",
  featured: false,
  published: true,
  sortOrder: "0",
  stock: "100",
  trackInventory: true,
};

async function uploadImage(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("altText", file.name.replace(/\.[^.]+$/, ""));
  const response = await fetch("/api/uploads", {
    method: "POST",
    credentials: "include",
    body: formData,
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload?.error?.message || "Không thể upload ảnh.");
  }
  return payload.data as { url: string; altText: string };
}

export function ProductEditor({ productSlug }: { productSlug?: string }) {
  const router = useRouter();
  const featuredImageInput = useRef<HTMLInputElement>(null);
  const albumImageInput = useRef<HTMLInputElement>(null);
  const [categories, setCategories] = useState<{ slug: string; name: string }[]>([]);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [loading, setLoading] = useState(Boolean(productSlug));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { message, isError, setSuccess, setError, clear } = useAdminMessage();

  useEffect(() => {
    fetch("/api/product-categories?includeUnpublished=true", { credentials: "include" })
      .then((response) => response.json())
      .then((payload) => setCategories(payload?.data ?? []))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!productSlug) return;
    const controller = new AbortController();
    fetch(`/api/products/${productSlug}?includeUnpublished=true`, {
      credentials: "include",
      signal: controller.signal,
    })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload?.error?.message || "Không thể tải sản phẩm.");
        return payload.data;
      })
      .then((product) => {
        setForm({
          name: product.name,
          slug: product.slug,
          description: product.description ?? "",
          content: product.content ?? "",
          price: String(product.price ?? ""),
          comparePrice: product.comparePrice != null ? String(product.comparePrice) : "",
          sku: product.sku ?? "",
          categorySlug: product.categoryRecord?.slug ?? "",
          imageUrl: product.imageUrl ?? "",
          images: Array.isArray(product.images) ? product.images.join("\n") : "",
          featured: Boolean(product.featured),
          published: Boolean(product.published),
          sortOrder: String(product.sortOrder ?? 0),
          stock: String(product.stock ?? 0),
          trackInventory: Boolean(product.trackInventory),
        });
      })
      .catch((error: Error) => {
        if (error.name !== "AbortError") setError(error.message);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSlug]);

  function updateField<K extends keyof ProductForm>(key: K, value: ProductForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function selectFeaturedImage(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const image = await uploadImage(file);
      updateField("imageUrl", image.url);
      setSuccess("Đã upload ảnh đại diện.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Không thể upload ảnh.");
    } finally {
      setUploading(false);
      if (featuredImageInput.current) featuredImageInput.current.value = "";
    }
  }

  async function addAlbumImages(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    try {
      const images = await Promise.all(Array.from(files).map((file) => uploadImage(file)));
      const existing = form.images.split("\n").map((line) => line.trim()).filter(Boolean);
      updateField("images", [...existing, ...images.map((image) => image.url)].join("\n"));
      setSuccess(`Đã thêm ${images.length} ảnh vào album.`);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Không thể upload ảnh.");
    } finally {
      setUploading(false);
      if (albumImageInput.current) albumImageInput.current.value = "";
    }
  }

  async function saveProduct(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    clear();
    try {
      const payload = {
        name: form.name,
        slug: form.slug || undefined,
        description: form.description,
        content: form.content,
        price: Number(form.price),
        comparePrice: form.comparePrice ? Number(form.comparePrice) : null,
        sku: form.sku,
        categorySlug: form.categorySlug || undefined,
        category: categories.find((category) => category.slug === form.categorySlug)?.name ?? "",
        imageUrl: form.imageUrl,
        images: form.images.split("\n").map((line) => line.trim()).filter(Boolean),
        featured: form.featured,
        published: form.published,
        sortOrder: Number(form.sortOrder) || 0,
        stock: Number(form.stock) || 0,
        trackInventory: form.trackInventory,
      };
      const response = await fetch(
        productSlug ? `/api/products/${productSlug}` : "/api/products",
        {
          method: productSlug ? "PATCH" : "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error?.message || "Không thể lưu sản phẩm.");
      }
      setSuccess("Đã lưu sản phẩm thành công.");
      if (!productSlug) {
        router.replace(`/admin/products/${result.data.slug}`);
      }
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Không thể lưu sản phẩm.");
    } finally {
      setSaving(false);
    }
  }

  const albumUrls = form.images.split("\n").map((line) => line.trim()).filter(Boolean);

  if (loading) {
    return <div className={styles.loadingState}>Đang tải…</div>;
  }

  return (
    <form onSubmit={saveProduct}>
      <div className={styles.sectionTitle}>
        <h2>{productSlug ? "Chỉnh sửa sản phẩm" : "Tạo sản phẩm mới"}</h2>
        <div className={styles.rowActions}>
          <Link className={styles.buttonGhost} href="/admin/products">
            ← Danh sách sản phẩm
          </Link>
          {productSlug ? (
            <a
              className={styles.buttonGhost}
              href={`/san-pham/${form.slug || productSlug}`}
              target="_blank"
              rel="noreferrer"
            >
              Xem sản phẩm
            </a>
          ) : null}
          <button className={styles.button} type="submit" disabled={saving}>
            {saving ? "Đang lưu…" : "Lưu sản phẩm"}
          </button>
        </div>
      </div>

      <AdminMessage message={message} isError={isError} />

      <div className={commonStyles.workspace}>
        <div className={commonStyles.mainColumn}>
          <section className={styles.panel}>
            <h2>Thông tin cơ bản</h2>
            <input
              className={commonStyles.titleInput}
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Tên món"
              required
            />
            <input
              className={commonStyles.slugInput}
              value={form.slug}
              onChange={(event) => updateField("slug", event.target.value)}
              placeholder="duong-dan-san-pham"
            />
          </section>

          <section className={styles.panel}>
            <h2>Mô tả</h2>
            <div className={styles.form}>
              <label>
                Mô tả ngắn
                <textarea
                  className={styles.control}
                  value={form.description}
                  onChange={(event) => updateField("description", event.target.value)}
                  rows={3}
                />
              </label>
              <label>
                Mô tả chi tiết
                <textarea
                  className={styles.control}
                  value={form.content}
                  onChange={(event) => updateField("content", event.target.value)}
                  rows={8}
                />
              </label>
            </div>
          </section>

          <section className={styles.panel}>
            <h2>Album ảnh</h2>
            <div className={editorStyles.albumGrid}>
              {albumUrls.map((url, index) => (
                <div className={editorStyles.albumItem} key={`${url}-${index}`}>
                  <img src={url} alt="" />
                  <button
                    type="button"
                    className={editorStyles.albumRemove}
                    aria-label="Xóa ảnh"
                    onClick={() =>
                      updateField(
                        "images",
                        albumUrls.filter((_, itemIndex) => itemIndex !== index).join("\n"),
                      )
                    }
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className={styles.buttonGhost}
              onClick={() => albumImageInput.current?.click()}
            >
              + Thêm ảnh vào album
            </button>
            <input
              ref={albumImageInput}
              hidden
              type="file"
              accept="image/*"
              multiple
              onChange={(event) => void addAlbumImages(event.target.files)}
            />
            {uploading ? <p className={editorStyles.uploadHint}>Đang upload ảnh…</p> : null}
          </section>
        </div>

        <aside className={commonStyles.sidebar}>
          <section className={styles.panel}>
            <h2>Xuất bản</h2>
            <label className={commonStyles.checkboxRow}>
              <input
                type="checkbox"
                checked={form.published}
                onChange={(event) => updateField("published", event.target.checked)}
              />
              Đang bán
            </label>
            <label className={commonStyles.checkboxRow}>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => updateField("featured", event.target.checked)}
              />
              Nổi bật
            </label>
            <div className={styles.form}>
              <label>
                Thứ tự hiển thị
                <input
                  className={styles.control}
                  type="number"
                  value={form.sortOrder}
                  onChange={(event) => updateField("sortOrder", event.target.value)}
                />
              </label>
            </div>
          </section>

          <section className={styles.panel}>
            <h2>Danh mục</h2>
            <select
              className={styles.control}
              value={form.categorySlug}
              onChange={(event) => updateField("categorySlug", event.target.value)}
            >
              <option value="">Chưa phân loại</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </section>

          <section className={styles.panel}>
            <h2>Ảnh đại diện</h2>
            {form.imageUrl ? (
              <img className={commonStyles.featuredPreview} src={form.imageUrl} alt="" />
            ) : (
              <div className={commonStyles.featuredEmpty}>Chưa có ảnh</div>
            )}
            <button
              type="button"
              className={styles.buttonGhost}
              style={{ width: "100%", marginBottom: 8 }}
              onClick={() => featuredImageInput.current?.click()}
            >
              Chọn ảnh đại diện
            </button>
            <input
              ref={featuredImageInput}
              hidden
              type="file"
              accept="image/*"
              onChange={(event) => void selectFeaturedImage(event.target.files)}
            />
            <input
              className={styles.control}
              style={{ width: "100%" }}
              value={form.imageUrl}
              onChange={(event) => updateField("imageUrl", event.target.value)}
              placeholder="/uploads/anh.jpg"
            />
          </section>

          <section className={styles.panel}>
            <h2>Giá &amp; kho</h2>
            <div className={styles.form}>
              <div className={styles.formRow}>
                <label>
                  Giá bán (₫)
                  <input
                    className={styles.control}
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(event) => updateField("price", event.target.value)}
                    required
                  />
                </label>
                <label>
                  Giá so sánh (₫)
                  <input
                    className={styles.control}
                    type="number"
                    min="0"
                    value={form.comparePrice}
                    onChange={(event) => updateField("comparePrice", event.target.value)}
                  />
                </label>
              </div>
              <div className={styles.formRow}>
                <label>
                  SKU
                  <input
                    className={styles.control}
                    value={form.sku}
                    onChange={(event) => updateField("sku", event.target.value)}
                  />
                </label>
                <label>
                  Tồn kho
                  <input
                    className={styles.control}
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={(event) => updateField("stock", event.target.value)}
                  />
                </label>
              </div>
            </div>
            <label className={commonStyles.checkboxRow}>
              <input
                type="checkbox"
                checked={form.trackInventory}
                onChange={(event) => updateField("trackInventory", event.target.checked)}
              />
              Theo dõi tồn kho
            </label>
          </section>
        </aside>
      </div>
    </form>
  );
}
