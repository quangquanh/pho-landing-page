"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import styles from "./admin-shell.module.css";
import { AdminMessage, text, useAdminFetch, useAdminMessage } from "./admin-helpers";

export function CouponEditor() {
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
      await adminFetch("/api/coupons", {
        method: "POST",
        body: JSON.stringify({
          code: text(data.get("code")).toUpperCase(),
          description: text(data.get("description")),
          discountType: text(data.get("discountType")),
          value: Number(data.get("value")),
          minOrder: Number(data.get("minOrder")),
          maxDiscount: data.get("maxDiscount") ? Number(data.get("maxDiscount")) : null,
          usageLimit: data.get("usageLimit") ? Number(data.get("usageLimit")) : null,
          active: true,
          startsAt: null,
          endsAt: null,
        }),
      });
      router.push("/admin/coupons");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Không thể tạo mã giảm giá.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Tạo mã giảm giá</h2>
        <Link className={styles.buttonGhost} href="/admin/coupons">← Danh sách mã giảm giá</Link>
      </div>
      <AdminMessage message={message} isError={isError} />
      <section className={styles.panel}>
        <form className={styles.form} onSubmit={(event) => void create(event)}>
          <div className={styles.formRow}>
            <label>
              Mã
              <input className={styles.control} name="code" required placeholder="CHAONHADAU" />
            </label>
            <label>
              Kiểu
              <select className={styles.control} name="discountType">
                <option value="percent">Phần trăm</option>
                <option value="fixed">Số tiền</option>
              </select>
            </label>
          </div>
          <label>
            Mô tả
            <input className={styles.control} name="description" />
          </label>
          <div className={styles.formRow}>
            <label>
              Giá trị
              <input className={styles.control} name="value" type="number" min="1" required />
            </label>
            <label>
              Đơn tối thiểu
              <input className={styles.control} name="minOrder" type="number" min="0" defaultValue="0" />
            </label>
          </div>
          <div className={styles.formRow}>
            <label>
              Giảm tối đa
              <input className={styles.control} name="maxDiscount" type="number" min="0" />
            </label>
            <label>
              Lượt dùng tối đa
              <input className={styles.control} name="usageLimit" type="number" min="1" />
            </label>
          </div>
          <button className={styles.button} disabled={saving}>
            {saving ? "Đang lưu…" : "Tạo mã"}
          </button>
        </form>
      </section>
    </>
  );
}
