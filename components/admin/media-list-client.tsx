"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import styles from "./admin-shell.module.css";
import { text, useAdminFetch } from "./admin-helpers";

type Media = Record<string, unknown> & { id: number };

export function MediaListClient() {
  const adminFetch = useAdminFetch();
  const [media, setMedia] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const payload = await adminFetch<{ data: Media[] }>("/api/uploads?limit=40");
      setMedia(payload.data);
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

  const upload = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      await adminFetch("/api/uploads", { method: "POST", body: new FormData(form) });
      form.reset();
      await load();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể tải ảnh lên.");
    }
  };

  const remove = async (id: number) => {
    try {
      await adminFetch(`/api/uploads/${id}`, { method: "DELETE" });
      await load();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể xóa ảnh.");
    }
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Thư viện ảnh</h2>
      </div>
      {message ? <div className={styles.notice}>{message}</div> : null}
      <section className={styles.panel}>
        <form className={styles.formRow} onSubmit={(event) => void upload(event)}>
          <input className={styles.control} name="file" type="file" accept="image/*" required />
          <input className={styles.control} name="altText" placeholder="Mô tả ảnh cho SEO" />
          <button className={styles.button}>Tải ảnh</button>
        </form>
      </section>
      {loading ? (
        <div className={styles.loadingState}>Đang tải…</div>
      ) : (
        <section className={styles.panel}>
          {media.length ? (
            <div className={styles.mediaGrid}>
              {media.map((row) => (
                <figure className={styles.mediaItem} key={row.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={text(row.url)} alt={text(row.altText) || text(row.originalName)} />
                  <button
                    type="button"
                    aria-label="Xóa ảnh"
                    onClick={() => void remove(row.id)}
                  >
                    ×
                  </button>
                </figure>
              ))}
            </div>
          ) : (
            <p className={styles.empty}>Chưa có ảnh nào.</p>
          )}
        </section>
      )}
    </>
  );
}
