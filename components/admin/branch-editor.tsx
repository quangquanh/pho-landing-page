"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import styles from "./admin-shell.module.css";
import { AdminMessage, text, useAdminFetch, useAdminMessage } from "./admin-helpers";

export function BranchEditor() {
  const router = useRouter();
  const adminFetch = useAdminFetch();
  const { message, isError, setError, clear } = useAdminMessage();
  const [saving, setSaving] = useState(false);

  const create = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clear();
    setSaving(true);
    const data = new FormData(event.currentTarget);
    try {
      await adminFetch("/api/branches", {
        method: "POST",
        body: JSON.stringify({
          name: text(data.get("name")),
          slug: text(data.get("slug")),
          address: text(data.get("address")),
          phone: text(data.get("phone")),
          latitude: Number(data.get("latitude")),
          longitude: Number(data.get("longitude")),
        }),
      });
      router.push("/admin/branches");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Không thể tạo chi nhánh.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Thêm chi nhánh</h2>
        <Link className={styles.buttonGhost} href="/admin/branches">← Danh sách chi nhánh</Link>
      </div>
      <AdminMessage message={message} isError={isError} />
      <section className={styles.panel}>
        <form className={styles.form} onSubmit={(event) => void create(event)}>
          <div className={styles.formRow}>
            <label>
              Tên chi nhánh
              <input className={styles.control} name="name" required />
            </label>
            <label>
              Slug
              <input className={styles.control} name="slug" required />
            </label>
          </div>
          <label>
            Địa chỉ
            <input className={styles.control} name="address" required />
          </label>
          <div className={styles.formRow}>
            <label>
              Điện thoại
              <input className={styles.control} name="phone" />
            </label>
            <label>
              Vĩ độ
              <input className={styles.control} name="latitude" type="number" step="any" required />
            </label>
          </div>
          <div className={styles.formRow}>
            <label>
              Kinh độ
              <input className={styles.control} name="longitude" type="number" step="any" required />
            </label>
            <div />
          </div>
          <button className={styles.button} disabled={saving}>
            {saving ? "Đang lưu…" : "Thêm chi nhánh"}
          </button>
        </form>
      </section>
    </>
  );
}
