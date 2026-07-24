"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import styles from "./admin-shell.module.css";
import { text, useAdminFetch } from "./admin-helpers";

export function SettingsFormClient() {
  const adminFetch = useAdminFetch();
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const payload = await adminFetch<{ data: Record<string, string> }>("/api/site-settings");
      setSettings(payload.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể tải dữ liệu.");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setError("");
    const data = new FormData(event.currentTarget);
    try {
      await adminFetch("/api/site-settings", {
        method: "PATCH",
        body: JSON.stringify({
          shipping_fee: text(data.get("shipping_fee")),
          free_shipping_threshold: text(data.get("free_shipping_threshold")),
          company_phone: text(data.get("company_phone")),
        }),
      });
      await load();
      setMessage("Đã lưu thiết lập.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể lưu thiết lập.");
    }
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Thiết lập bán hàng</h2>
      </div>
      {error ? <div className={styles.notice}>{error}</div> : null}
      {loading ? (
        <div className={styles.loadingState}>Đang tải…</div>
      ) : (
        <section className={styles.panel}>
          <form className={styles.form} onSubmit={(event) => void save(event)}>
            <div className={styles.formRow}>
              <label>
                Phí giao hàng
                <input
                  className={styles.control}
                  name="shipping_fee"
                  defaultValue={settings.shipping_fee ?? "30000"}
                />
              </label>
              <label>
                Miễn phí từ
                <input
                  className={styles.control}
                  name="free_shipping_threshold"
                  defaultValue={settings.free_shipping_threshold ?? "500000"}
                />
              </label>
            </div>
            <label>
              Hotline
              <input
                className={styles.control}
                name="company_phone"
                defaultValue={settings.company_phone ?? ""}
              />
            </label>
            <button className={styles.button}>Lưu thiết lập</button>
          </form>
          {message ? <p className={styles.empty}>{message}</p> : null}
        </section>
      )}
    </>
  );
}
