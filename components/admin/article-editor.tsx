"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import FileHandler from "@tiptap/extension-file-handler";
import styles from "./admin-shell.module.css";
import commonStyles from "./admin-editor-controls.module.css";
import editorStyles from "./article-editor.module.css";
import { AdminMessage, useAdminMessage } from "./admin-helpers";

type ArticleForm = {
  title: string;
  slug: string;
  excerpt: string;
  imageUrl: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  ogImageUrl: string;
  noIndex: boolean;
  published: boolean;
  publishedAt: string;
};

const emptyForm: ArticleForm = {
  title: "",
  slug: "",
  excerpt: "",
  imageUrl: "",
  seoTitle: "",
  seoDescription: "",
  canonicalUrl: "",
  ogImageUrl: "",
  noIndex: false,
  published: true,
  publishedAt: "",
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

function ToolbarButton({
  active,
  title,
  onClick,
  children,
}: {
  active?: boolean;
  title: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      className={active ? editorStyles.activeTool : undefined}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function ArticleEditor({ articleSlug }: { articleSlug?: string }) {
  const router = useRouter();
  const inlineImageInput = useRef<HTMLInputElement>(null);
  const featuredImageInput = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<ArticleForm>(emptyForm);
  const [loading, setLoading] = useState(Boolean(articleSlug));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { message, isError, setSuccess, setError, clear } = useAdminMessage();

  const editor = useEditor({
    immediatelyRender: false,
    content: "<p>Bắt đầu viết bài tại đây…</p>",
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4, 5, 6] } }),
      TextStyleKit,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Image.configure({ allowBase64: false, inline: false }),
      FileHandler.configure({
        allowedMimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"],
        consumePasteEvent: true,
        onPaste: (currentEditor, files) => {
          setUploading(true);
          void Promise.all(files.map((file) => uploadImage(file)))
            .then((images) => {
              for (const image of images) {
                currentEditor
                  .chain()
                  .focus()
                  .setImage({ src: image.url, alt: image.altText })
                  .run();
              }
              setSuccess(`Đã chèn ${images.length} ảnh.`);
            })
            .catch((error: Error) => setError(error.message))
            .finally(() => setUploading(false));
        },
        onDrop: (currentEditor, files, pos) => {
          setUploading(true);
          void Promise.all(files.map((file) => uploadImage(file)))
            .then((images) => {
              currentEditor
                .chain()
                .insertContentAt(
                  pos,
                  images.map((image) => ({
                    type: "image",
                    attrs: { src: image.url, alt: image.altText },
                  })),
                )
                .run();
              setSuccess(`Đã chèn ${images.length} ảnh.`);
            })
            .catch((error: Error) => setError(error.message))
            .finally(() => setUploading(false));
        },
      }),
    ],
  });

  useEffect(() => {
    if (!articleSlug || !editor) return;
    const controller = new AbortController();
    fetch(`/api/articles/${articleSlug}?includeUnpublished=true`, {
      credentials: "include",
      signal: controller.signal,
    })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload?.error?.message || "Không thể tải bài viết.");
        return payload.data;
      })
      .then((article) => {
        setForm({
          title: article.title,
          slug: article.slug,
          excerpt: article.excerpt,
          imageUrl: article.imageUrl,
          seoTitle: article.seoTitle,
          seoDescription: article.seoDescription,
          canonicalUrl: article.canonicalUrl,
          ogImageUrl: article.ogImageUrl,
          noIndex: article.noIndex,
          published: article.published,
          publishedAt: article.publishedAt
            ? new Date(article.publishedAt).toISOString().slice(0, 16)
            : "",
        });
        editor.commands.setContent(article.content || "<p></p>");
      })
      .catch((error: Error) => {
        if (error.name !== "AbortError") setError(error.message);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [articleSlug, editor]);

  function updateField<K extends keyof ArticleForm>(key: K, value: ArticleForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function insertSelectedImages(files: FileList | null) {
    if (!files?.length || !editor) return;
    setUploading(true);
    try {
      const images = await Promise.all(Array.from(files).map((file) => uploadImage(file)));
      for (const image of images) {
        editor.chain().focus().setImage({ src: image.url, alt: image.altText }).run();
      }
      setSuccess(`Đã chèn ${images.length} ảnh.`);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Không thể upload ảnh.");
    } finally {
      setUploading(false);
      if (inlineImageInput.current) inlineImageInput.current.value = "";
    }
  }

  async function selectFeaturedImage(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const image = await uploadImage(file);
      updateField("imageUrl", image.url);
      if (!form.ogImageUrl) updateField("ogImageUrl", image.url);
      setSuccess("Đã upload ảnh đại diện.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Không thể upload ảnh.");
    } finally {
      setUploading(false);
      if (featuredImageInput.current) featuredImageInput.current.value = "";
    }
  }

  function setLink() {
    if (!editor) return;
    const current = editor.getAttributes("link").href as string | undefined;
    const href = window.prompt("Nhập đường dẫn liên kết:", current ?? "https://");
    if (href === null) return;
    if (!href.trim()) {
      editor.chain().focus().unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: href.trim() }).run();
  }

  async function saveArticle(event: React.FormEvent) {
    event.preventDefault();
    if (!editor) return;
    setSaving(true);
    clear();
    try {
      const payload = {
        ...form,
        content: editor.getHTML(),
        publishedAt: form.publishedAt
          ? new Date(form.publishedAt).toISOString()
          : null,
      };
      const response = await fetch(
        articleSlug ? `/api/articles/${articleSlug}` : "/api/articles",
        {
          method: articleSlug ? "PATCH" : "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error?.message || "Không thể lưu bài viết.");
      }
      setSuccess("Đã lưu bài viết thành công.");
      if (!articleSlug) {
        router.replace(`/admin/articles/${result.data.slug}`);
      }
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Không thể lưu bài viết.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className={styles.loadingState}>Đang tải…</div>;
  }

  return (
    <form onSubmit={saveArticle}>
      <div className={styles.sectionTitle}>
        <h2>{articleSlug ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>
        <div className={styles.rowActions}>
          <Link className={styles.buttonGhost} href="/admin/articles">
            ← Danh sách bài viết
          </Link>
          {articleSlug ? (
            <a className={styles.buttonGhost} href={`/${form.slug || articleSlug}`} target="_blank" rel="noreferrer">
              Xem bài
            </a>
          ) : null}
          <button className={styles.button} type="submit" disabled={saving || !editor}>
            {saving ? "Đang lưu…" : "Lưu bài viết"}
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
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="Thêm tiêu đề"
              required
            />
            <input
              className={commonStyles.slugInput}
              value={form.slug}
              onChange={(event) => updateField("slug", event.target.value)}
              placeholder="duong-dan-bai-viet"
            />
          </section>

          <section className={styles.panel}>
            <h2>Nội dung</h2>
            <div className={editorStyles.editorCard}>
              <div className={editorStyles.toolbar}>
                <select
                  aria-label="Kiểu đoạn"
                  defaultValue="paragraph"
                  onChange={(event) => {
                    const value = event.target.value;
                    if (value === "paragraph") editor?.chain().focus().setParagraph().run();
                    else editor?.chain().focus().toggleHeading({
                      level: Number(value) as 2 | 3 | 4 | 5 | 6,
                    }).run();
                  }}
                >
                  <option value="paragraph">Đoạn văn</option>
                  <option value="2">Tiêu đề H2</option>
                  <option value="3">Tiêu đề H3</option>
                  <option value="4">Tiêu đề H4</option>
                </select>
                <select
                  aria-label="Font chữ"
                  defaultValue=""
                  onChange={(event) =>
                    event.target.value
                      ? editor?.chain().focus().setFontFamily(event.target.value).run()
                      : editor?.chain().focus().unsetFontFamily().run()
                  }
                >
                  <option value="">Font mặc định</option>
                  <option value="RobotoMono-Regular">Roboto Mono</option>
                  <option value="iCielBCPortico-Regular">Portico</option>
                  <option value="iCielBCGrindstone-Regular">Grindstone</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Arial">Arial</option>
                </select>
                <select
                  aria-label="Cỡ chữ"
                  defaultValue=""
                  onChange={(event) =>
                    event.target.value
                      ? editor?.chain().focus().setFontSize(event.target.value).run()
                      : editor?.chain().focus().unsetFontSize().run()
                  }
                >
                  <option value="">Cỡ chữ</option>
                  <option value="12px">12</option>
                  <option value="14px">14</option>
                  <option value="16px">16</option>
                  <option value="18px">18</option>
                  <option value="24px">24</option>
                  <option value="32px">32</option>
                  <option value="48px">48</option>
                </select>
                <ToolbarButton title="In đậm" active={editor?.isActive("bold")} onClick={() => editor?.chain().focus().toggleBold().run()}>B</ToolbarButton>
                <ToolbarButton title="In nghiêng" active={editor?.isActive("italic")} onClick={() => editor?.chain().focus().toggleItalic().run()}><em>I</em></ToolbarButton>
                <ToolbarButton title="Gạch chân" active={editor?.isActive("underline")} onClick={() => editor?.chain().focus().toggleUnderline().run()}><u>U</u></ToolbarButton>
                <ToolbarButton title="Gạch ngang" active={editor?.isActive("strike")} onClick={() => editor?.chain().focus().toggleStrike().run()}><s>S</s></ToolbarButton>
                <label className={editorStyles.colorTool} title="Màu chữ">
                  A
                  <input type="color" defaultValue="#38260e" onChange={(event) => editor?.chain().focus().setColor(event.target.value).run()} />
                </label>
                <label className={editorStyles.colorTool} title="Màu nền chữ">
                  ▰
                  <input type="color" defaultValue="#f0c215" onChange={(event) => editor?.chain().focus().setBackgroundColor(event.target.value).run()} />
                </label>
                <ToolbarButton title="Căn trái" onClick={() => editor?.chain().focus().setTextAlign("left").run()}>≡</ToolbarButton>
                <ToolbarButton title="Căn giữa" onClick={() => editor?.chain().focus().setTextAlign("center").run()}>≣</ToolbarButton>
                <ToolbarButton title="Căn phải" onClick={() => editor?.chain().focus().setTextAlign("right").run()}>≡</ToolbarButton>
                <ToolbarButton title="Danh sách chấm" onClick={() => editor?.chain().focus().toggleBulletList().run()}>• List</ToolbarButton>
                <ToolbarButton title="Danh sách số" onClick={() => editor?.chain().focus().toggleOrderedList().run()}>1. List</ToolbarButton>
                <ToolbarButton title="Trích dẫn" onClick={() => editor?.chain().focus().toggleBlockquote().run()}>❝</ToolbarButton>
                <ToolbarButton title="Thêm liên kết" onClick={setLink}>🔗</ToolbarButton>
                <ToolbarButton title="Chèn ảnh" onClick={() => inlineImageInput.current?.click()}>Ảnh</ToolbarButton>
                <ToolbarButton title="Hoàn tác" onClick={() => editor?.chain().focus().undo().run()}>↶</ToolbarButton>
                <ToolbarButton title="Làm lại" onClick={() => editor?.chain().focus().redo().run()}>↷</ToolbarButton>
                <input
                  ref={inlineImageInput}
                  hidden
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                  multiple
                  onChange={(event) => void insertSelectedImages(event.target.files)}
                />
              </div>
              <EditorContent editor={editor} className={editorStyles.editorContent} />
              <div className={editorStyles.editorHint}>
                {uploading
                  ? "Đang upload ảnh…"
                  : "Có thể paste hoặc kéo thả ảnh trực tiếp vào nội dung."}
              </div>
            </div>
          </section>

          <section className={styles.panel}>
            <h2>Mô tả ngắn</h2>
            <textarea
              className={styles.control}
              style={{ width: "100%" }}
              value={form.excerpt}
              onChange={(event) => updateField("excerpt", event.target.value)}
              rows={4}
            />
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
              Công khai
            </label>
            <div className={styles.form}>
              <label>
                Ngày đăng
                <input
                  className={styles.control}
                  type="datetime-local"
                  value={form.publishedAt}
                  onChange={(event) => updateField("publishedAt", event.target.value)}
                />
              </label>
            </div>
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
            <h2>SEO</h2>
            <div className={styles.form}>
              <label>
                SEO title
                <input
                  className={styles.control}
                  value={form.seoTitle}
                  onChange={(event) => updateField("seoTitle", event.target.value)}
                />
              </label>
              <label>
                Meta description
                <textarea
                  className={styles.control}
                  rows={4}
                  value={form.seoDescription}
                  onChange={(event) => updateField("seoDescription", event.target.value)}
                />
              </label>
              <label>
                Canonical URL
                <input
                  className={styles.control}
                  value={form.canonicalUrl}
                  onChange={(event) => updateField("canonicalUrl", event.target.value)}
                />
              </label>
              <label>
                Ảnh Open Graph
                <input
                  className={styles.control}
                  value={form.ogImageUrl}
                  onChange={(event) => updateField("ogImageUrl", event.target.value)}
                />
              </label>
            </div>
            <label className={commonStyles.checkboxRow}>
              <input
                type="checkbox"
                checked={form.noIndex}
                onChange={(event) => updateField("noIndex", event.target.checked)}
              />
              Không index bài viết
            </label>
          </section>
        </aside>
      </div>
    </form>
  );
}
