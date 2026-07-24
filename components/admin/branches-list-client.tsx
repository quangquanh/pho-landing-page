"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import styles from "./admin-shell.module.css";
import { bool, number, text, ToggleBadge, useAdminFetch } from "./admin-helpers";

type Row = Record<string, unknown> & { id: number };

function BranchCard({
  row,
  save,
  remove,
}: {
  row: Row;
  save: (slug: string, data: object) => Promise<void>;
  remove: (slug: string, name: string) => Promise<void>;
}) {
  const [name, setName] = useState(text(row.name));
  const [address, setAddress] = useState(text(row.address));
  const [phone, setPhone] = useState(text(row.phone));
  const [latitude, setLatitude] = useState(number(row.latitude));
  const [longitude, setLongitude] = useState(number(row.longitude));
  const [capacity, setCapacity] = useState(number(row.capacity));
  const [slotMinutes, setSlotMinutes] = useState(number(row.slotMinutes));
  const [openingTime, setOpeningTime] = useState(text(row.openingTime));
  const [closingTime, setClosingTime] = useState(text(row.closingTime));

  return (
    <article className={styles.recordCard}>
      <div className={styles.recordRow}>
        <label>
          Tên chi nhánh
          <input className={styles.control} value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Địa chỉ
          <input className={styles.control} value={address} onChange={(event) => setAddress(event.target.value)} />
        </label>
        <label>
          Điện thoại
          <input className={styles.control} value={phone} onChange={(event) => setPhone(event.target.value)} />
        </label>
      </div>
      <div className={styles.recordRow}>
        <label>
          Vĩ độ
          <input
            className={styles.control}
            type="number"
            step="any"
            value={latitude}
            onChange={(event) => setLatitude(Number(event.target.value))}
          />
        </label>
        <label>
          Kinh độ
          <input
            className={styles.control}
            type="number"
            step="any"
            value={longitude}
            onChange={(event) => setLongitude(Number(event.target.value))}
          />
        </label>
        <label>
          Sức chứa/khung
          <input
            className={styles.control}
            type="number"
            min="1"
            value={capacity}
            onChange={(event) => setCapacity(Number(event.target.value))}
          />
        </label>
        <label>
          Bước giờ (phút)
          <input
            className={styles.control}
            type="number"
            min="15"
            value={slotMinutes}
            onChange={(event) => setSlotMinutes(Number(event.target.value))}
          />
        </label>
        <label>
          Giờ mở
          <input
            className={styles.control}
            type="time"
            value={openingTime}
            onChange={(event) => setOpeningTime(event.target.value)}
          />
        </label>
        <label>
          Giờ đóng
          <input
            className={styles.control}
            type="time"
            value={closingTime}
            onChange={(event) => setClosingTime(event.target.value)}
          />
        </label>
      </div>
      <div className={styles.recordFooter}>
        <ToggleBadge
          active={bool(row.published)}
          onLabel="Đang hiện"
          offLabel="Đã ẩn"
          onClick={() => void save(text(row.slug), { published: !bool(row.published) })}
        />
        <button
          className={styles.button}
          onClick={() =>
            void save(text(row.slug), {
              name,
              address,
              phone,
              latitude,
              longitude,
              capacity,
              slotMinutes,
              openingTime,
              closingTime,
            })
          }
        >
          Lưu
        </button>
        <button
          type="button"
          className={styles.deleteAction}
          onClick={() => void remove(text(row.slug), text(row.name))}
        >
          Xóa
        </button>
      </div>
    </article>
  );
}

export function BranchesListClient() {
  const adminFetch = useAdminFetch();
  const [branches, setBranches] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const payload = await adminFetch<{ data: Row[] }>("/api/branches?includeUnpublished=true");
      setBranches(payload.data);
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

  const patch = async (slug: string, data: object) => {
    await adminFetch(`/api/branches/${slug}`, { method: "PATCH", body: JSON.stringify(data) });
    await load();
  };

  const remove = async (slug: string, name: string) => {
    if (!window.confirm(`Xóa chi nhánh "${name}"? Hành động này không thể hoàn tác.`)) return;
    await adminFetch(`/api/branches/${slug}`, { method: "DELETE" });
    await load();
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Chi nhánh</h2>
        <Link className={styles.button} href="/admin/branches/new">+ Thêm chi nhánh</Link>
      </div>
      {message ? <div className={styles.notice}>{message}</div> : null}
      {loading ? (
        <div className={styles.loadingState}>Đang tải…</div>
      ) : (
        <section className={styles.panel}>
          <div className={styles.recordList}>
            {branches.map((row) => (
              <BranchCard key={row.id} row={row} save={patch} remove={remove} />
            ))}
          </div>
          {!branches.length ? <p className={styles.empty}>Chưa có chi nhánh nào.</p> : null}
        </section>
      )}
    </>
  );
}
