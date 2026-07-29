"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./article-editor.module.css";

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
  const [message, setMessage] = useState("");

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
        if (error.name !== "AbortError") setMessage(error.message);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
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
      setMessage("Đã upload ảnh đại diện.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể upload ảnh.");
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
      setMessage(`Đã thêm ${images.length} ảnh vào album.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể upload ảnh.");
    } finally {
      setUploading(false);
      if (albumImageInput.current) albumImageInput.current.value = "";
    }
  }

  async function saveProduct(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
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
      setMessage("Đã lưu sản phẩm thành công.");
      if (!productSlug) {
        router.replace(`/admin/products/${result.data.slug}`);
      }
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể lưu sản phẩm.");
    } finally {
      setSaving(false);
    }
  }

  const albumUrls = form.images.split("\n").map((line) => line.trim()).filter(Boolean);

  return (
    <main className={styles.adminPage}>
      <form className={styles.editorShell} onSubmit={saveProduct}>
        <header className={styles.adminHeader}>
          <div>
            <span className={styles.eyebrow}>Bún Quê Cô Nga CMS</span>
            <h1>{productSlug ? "Chỉnh sửa sản phẩm" : "Tạo sản phẩm mới"}</h1>
          </div>
          <div className={styles.headerActions}>
            <Link href="/admin/products">← Danh sách sản phẩm</Link>
            {productSlug && (
              <a href={`/san-pham/${form.slug || productSlug}`} target="_blank" rel="noreferrer">
                Xem sản phẩm
              </a>
            )}
            <button type="submit" disabled={saving || loading}>
              {saving ? "Đang lưu…" : "Lưu sản phẩm"}
            </button>
          </div>
        </header>

        {message && <div className={styles.notice}>{message}</div>}

        <div className={styles.workspace}>
          <section className={styles.mainColumn}>
            <input
              className={styles.titleInput}
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Tên món"
              required
            />
            <input
              className={styles.slugInput}
              value={form.slug}
              onChange={(event) => updateField("slug", event.target.value)}
              placeholder="duong-dan-san-pham"
            />

            <label className={styles.field}>
              <span>Mô tả ngắn</span>
              <textarea
                value={form.description}
                onChange={(event) => updateField("description", event.target.value)}
                rows={4}
              />
            </label>

            <label className={styles.field}>
              <span>Mô tả chi tiết</span>
              <textarea
                value={form.content}
                onChange={(event) => updateField("content", event.target.value)}
                rows={10}
              />
            </label>

            <section className={styles.panel} style={{ marginTop: 17, padding: 14 }}>
              <h2>Album ảnh</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 10, marginBottom: 10 }}>
                {albumUrls.map((url, index) => (
                  <div key={`${url}-${index}`} style={{ position: "relative" }}>
                    <img src={url} alt="" style={{ width: "100%", height: 90, objectFit: "cover" }} />
                    <button
                      type="button"
                      aria-label="Xóa ảnh"
                      onClick={() =>
                        updateField(
                          "images",
                          albumUrls.filter((_, itemIndex) => itemIndex !== index).join("\n"),
                        )
                      }
                      style={{ position: "absolute", top: 2, right: 2 }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => albumImageInput.current?.click()}>
                Thêm ảnh vào album
              </button>
              <input
                ref={albumImageInput}
                hidden
                type="file"
                accept="image/*"
                multiple
                onChange={(event) => void addAlbumImages(event.target.files)}
              />
              {uploading ? <p>Đang upload ảnh…</p> : null}
            </section>
          </section>

          <aside className={styles.sidebar}>
            <section className={styles.panel}>
              <h2>Xuất bản</h2>
              <label>
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(event) => updateField("published", event.target.checked)}
                />
                Đang bán
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(event) => updateField("featured", event.target.checked)}
                />
                Nổi bật
              </label>
              <label className={styles.field}>
                <span>Thứ tự hiển thị</span>
                <input
                  type="number"
                  value={form.sortOrder}
                  onChange={(event) => updateField("sortOrder", event.target.value)}
                />
              </label>
            </section>

            <section className={styles.panel}>
              <h2>Danh mục</h2>
              <select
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
              {form.imageUrl && <img className={styles.featuredPreview} src={form.imageUrl} alt="" />}
              <button type="button" onClick={() => featuredImageInput.current?.click()}>Chọn ảnh đại diện</button>
              <input ref={featuredImageInput} hidden type="file" accept="image/*" onChange={(event) => void selectFeaturedImage(event.target.files)} />
              <input value={form.imageUrl} onChange={(event) => updateField("imageUrl", event.target.value)} placeholder="/uploads/anh.jpg" />
            </section>

            <section className={styles.panel}>
              <h2>Giá & kho</h2>
              <label className={styles.field}>
                <span>Giá bán (₫)</span>
                <input
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={(event) => updateField("price", event.target.value)}
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Giá so sánh (₫, để trống nếu không có)</span>
                <input
                  type="number"
                  min="0"
                  value={form.comparePrice}
                  onChange={(event) => updateField("comparePrice", event.target.value)}
                />
              </label>
              <label className={styles.field}>
                <span>SKU</span>
                <input value={form.sku} onChange={(event) => updateField("sku", event.target.value)} />
              </label>
              <label className={styles.field}>
                <span>Tồn kho</span>
                <input
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(event) => updateField("stock", event.target.value)}
                />
              </label>
              <label>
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
    </main>
  );
}
