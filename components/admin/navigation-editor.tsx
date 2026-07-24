"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import styles from "./admin-shell.module.css";
import { text, useAdminFetch } from "./admin-helpers";

export function NavigationEditor() {
  const router = useRouter();
  const adminFetch = useAdminFetch();
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const create = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setSaving(true);
    const data = new FormData(event.currentTarget);
    try {
      await adminFetch("/api/navigation", {
        method: "POST",
        body: JSON.stringify({
          label: text(data.get("label")),
          href: text(data.get("href")),
          placement: text(data.get("placement")),
        }),
      });
      router.push("/admin/navigation");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể thêm mục menu.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Thêm mục menu</h2>
        <Link className={styles.buttonGhost} href="/admin/navigation">← Danh sách menu</Link>
      </div>
      {message ? <div className={styles.notice}>{message}</div> : null}
      <section className={styles.panel}>
        <form className={styles.formRow} onSubmit={(event) => void create(event)}>
          <input className={styles.control} name="label" placeholder="Nhãn menu" required />
          <input className={styles.control} name="href" placeholder="/duong-dan/" required />
          <select className={styles.control} name="placement">
            <option value="primary">Menu chính</option>
            <option value="footer">Chân trang</option>
          </select>
          <button className={styles.button} disabled={saving}>
            {saving ? "Đang lưu…" : "Thêm mục"}
          </button>
        </form>
      </section>
    </>
  );
}
