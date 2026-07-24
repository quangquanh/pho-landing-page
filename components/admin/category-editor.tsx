"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import styles from "./admin-shell.module.css";
import { text, useAdminFetch } from "./admin-helpers";

export function CategoryEditor() {
  const router = useRouter();
  const adminFetch = useAdminFetch();
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const create = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setSaving(true);
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      await adminFetch("/api/product-categories", {
        method: "POST",
        body: JSON.stringify({
          name: text(data.get("name")),
          description: text(data.get("description")),
        }),
      });
      router.push("/admin/categories");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể tạo danh mục.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Thêm danh mục</h2>
        <Link className={styles.buttonGhost} href="/admin/categories">← Danh sách danh mục</Link>
      </div>
      {message ? <div className={styles.notice}>{message}</div> : null}
      <section className={styles.panel}>
        <form className={styles.formRow} onSubmit={(event) => void create(event)}>
          <input className={styles.control} name="name" placeholder="Tên danh mục" required />
          <input className={styles.control} name="description" placeholder="Mô tả" />
          <button className={styles.button} disabled={saving}>
            {saving ? "Đang lưu…" : "Thêm danh mục"}
          </button>
        </form>
      </section>
    </>
  );
}
