import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { prisma } from "@/src/server/db/prisma";
import styles from "@/components/admin/admin-shell.module.css";
import dashboardStyles from "@/components/admin/dashboard.module.css";
import { StatusBadge } from "@/components/admin/admin-helpers";

function formatMoney(value: number) {
  return `${new Intl.NumberFormat("vi-VN").format(value)} ₫`;
}

export const metadata: Metadata = {
  title: "Tổng quan | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function IconReceipt() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 12h6" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

function IconWarning() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 2 20h20L12 3Z" />
      <path d="M12 10v4M12 17h.01" />
    </svg>
  );
}

function IconCoin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 15.5c.6.7 1.5 1 2.5 1 1.7 0 3-.9 3-2.2S13.7 12 12 12s-3-.6-3-1.9 1.3-2.1 3-2.1c1 0 1.9.3 2.5 1M12 6.5v11" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

function greetingDate() {
  const now = new Date();
  return new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(now);
}

function formatOrderDate(value: Date) {
  return new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
  }).format(value);
}

function KpiCard({
  href,
  tone,
  icon,
  label,
  value,
  hint,
  hintTone,
}: {
  href: string;
  tone: "neutral" | "good" | "warn" | "danger";
  icon: ReactNode;
  label: string;
  value: number | string;
  hint?: string;
  hintTone?: "good" | "warn" | "danger";
}) {
  const toneClass = {
    neutral: dashboardStyles.kpiNeutral,
    good: dashboardStyles.kpiGood,
    warn: dashboardStyles.kpiWarn,
    danger: dashboardStyles.kpiDanger,
  }[tone];
  const hintClass = hintTone
    ? {
        good: dashboardStyles.hintGood,
        warn: dashboardStyles.hintWarn,
        danger: dashboardStyles.hintDanger,
      }[hintTone]
    : "";

  return (
    <Link href={href} className={dashboardStyles.kpiCard}>
      <span className={`${dashboardStyles.kpiIcon} ${toneClass}`}>{icon}</span>
      <span className={dashboardStyles.kpiBody}>
        <span className={dashboardStyles.kpiLabel}>{label}</span>
        <span className={dashboardStyles.kpiValue}>{value}</span>
        {hint ? <span className={`${dashboardStyles.kpiHint} ${hintClass}`}>{hint}</span> : null}
      </span>
    </Link>
  );
}

export default async function AdminOverviewPage() {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const [
    products,
    articles,
    branches,
    pendingReservations,
    pendingOrders,
    media,
    lowStock,
    todayRevenueAgg,
    recentOrders,
    upcomingReservations,
  ] = await prisma.$transaction([
    prisma.product.count(),
    prisma.article.count(),
    prisma.branch.count(),
    prisma.reservation.count({ where: { status: "pending" } }),
    prisma.order.count({ where: { status: "pending" } }),
    prisma.media.count(),
    prisma.product.count({ where: { trackInventory: true, stock: { lte: 10 } } }),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { createdAt: { gte: startOfToday }, status: { not: "cancelled" } },
    }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.reservation.findMany({
      where: { status: { in: ["pending", "confirmed"] } },
      orderBy: [{ reservationDate: "asc" }, { reservationTime: "asc" }],
      take: 5,
    }),
  ]);

  const todayRevenue = todayRevenueAgg._sum.total ?? 0;

  const attentionItems = [
    pendingOrders > 0
      ? {
          href: "/admin/orders",
          text: (
            <>
              Có <b>{pendingOrders}</b> đơn hàng đang chờ xử lý.
            </>
          ),
        }
      : null,
    pendingReservations > 0
      ? {
          href: "/admin/reservations",
          text: (
            <>
              Có <b>{pendingReservations}</b> lượt đặt bàn chưa xác nhận.
            </>
          ),
        }
      : null,
    lowStock > 0
      ? {
          href: "/admin/products",
          text: (
            <>
              Có <b>{lowStock}</b> sản phẩm sắp hết hàng, cân nhắc nhập thêm.
            </>
          ),
        }
      : null,
  ].filter(Boolean) as { href: string; text: ReactNode }[];

  return (
    <>
      <div className={dashboardStyles.header}>
        <div>
          <h2 className={dashboardStyles.title}>Tổng quan</h2>
          <p className={dashboardStyles.subtitle}>{greetingDate()}</p>
        </div>
        <div className={dashboardStyles.headerActions}>
          <Link className={styles.buttonGhost} href="/admin/articles/new">
            + Viết bài
          </Link>
          <Link className={styles.button} href="/admin/products/new">
            + Sản phẩm mới
          </Link>
        </div>
      </div>

      <div className={dashboardStyles.kpiGrid}>
        <KpiCard
          href="/admin/orders"
          tone="neutral"
          icon={<IconCoin />}
          label="Doanh thu hôm nay"
          value={formatMoney(todayRevenue)}
        />
        <KpiCard
          href="/admin/orders"
          tone={pendingOrders > 0 ? "warn" : "good"}
          icon={<IconReceipt />}
          label="Đơn chờ xử lý"
          value={pendingOrders}
          hint={pendingOrders > 0 ? "Cần xử lý" : "Đã xử lý hết"}
          hintTone={pendingOrders > 0 ? "warn" : "good"}
        />
        <KpiCard
          href="/admin/reservations"
          tone={pendingReservations > 0 ? "warn" : "good"}
          icon={<IconCalendar />}
          label="Đặt bàn chờ xác nhận"
          value={pendingReservations}
          hint={pendingReservations > 0 ? "Cần xác nhận" : "Đã xác nhận hết"}
          hintTone={pendingReservations > 0 ? "warn" : "good"}
        />
        <KpiCard
          href="/admin/products"
          tone={lowStock > 0 ? "danger" : "good"}
          icon={<IconWarning />}
          label="Sản phẩm sắp hết"
          value={lowStock}
          hint={lowStock > 0 ? "Cần nhập thêm" : "Kho ổn định"}
          hintTone={lowStock > 0 ? "danger" : "good"}
        />
      </div>

      <div className={dashboardStyles.columns}>
        <section className={styles.panel}>
          <div className={dashboardStyles.panelHead}>
            <h2>Đơn hàng gần đây</h2>
            <Link href="/admin/orders">Xem tất cả</Link>
          </div>
          {recentOrders.length ? (
            <div className={dashboardStyles.miniList}>
              {recentOrders.map((order) => (
                <Link key={order.id} href="/admin/orders" className={dashboardStyles.miniRow}>
                  <span className={dashboardStyles.miniInfo}>
                    <span className={dashboardStyles.miniTitle}>{order.fullName}</span>
                    <span className={dashboardStyles.miniMeta}>
                      {order.orderNumber} · {formatOrderDate(order.createdAt)}
                    </span>
                  </span>
                  <span className={dashboardStyles.miniValue}>{formatMoney(order.total)}</span>
                  <StatusBadge status={order.status} />
                </Link>
              ))}
            </div>
          ) : (
            <p className={dashboardStyles.empty}>Chưa có đơn hàng nào.</p>
          )}
        </section>

        <section className={styles.panel}>
          <div className={dashboardStyles.panelHead}>
            <h2>Đặt bàn sắp tới</h2>
            <Link href="/admin/reservations">Xem tất cả</Link>
          </div>
          {upcomingReservations.length ? (
            <div className={dashboardStyles.miniList}>
              {upcomingReservations.map((reservation) => (
                <Link
                  key={reservation.id}
                  href="/admin/reservations"
                  className={dashboardStyles.miniRow}
                >
                  <span className={dashboardStyles.miniInfo}>
                    <span className={dashboardStyles.miniTitle}>{reservation.fullName}</span>
                    <span className={dashboardStyles.miniMeta}>
                      {reservation.reservationDate} · {reservation.reservationTime} ·{" "}
                      {reservation.guestCount} khách
                    </span>
                  </span>
                  <StatusBadge status={reservation.status} />
                </Link>
              ))}
            </div>
          ) : (
            <p className={dashboardStyles.empty}>Chưa có lượt đặt bàn nào sắp tới.</p>
          )}
        </section>
      </div>

      <section className={styles.panel} style={{ marginBottom: 22 }}>
        <div className={dashboardStyles.panelHead}>
          <h2>Việc cần chú ý</h2>
        </div>
        {attentionItems.length ? (
          <div className={dashboardStyles.attentionList}>
            {attentionItems.map((item, index) => (
              <Link href={item.href} className={dashboardStyles.attentionItem} key={index}>
                <span className={dashboardStyles.attentionIcon}>
                  <IconWarning />
                </span>
                <span className={dashboardStyles.attentionText}>{item.text}</span>
                <span className={dashboardStyles.attentionArrow}>
                  <IconArrow />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className={dashboardStyles.allClear}>
            <IconCheck />
            Mọi thứ đều ổn, không có việc gì cần xử lý gấp.
          </div>
        )}
      </section>

      <div className={dashboardStyles.statsGrid}>
        <article className={dashboardStyles.statCard}>
          <span>Tổng sản phẩm</span>
          <strong>{products}</strong>
        </article>
        <article className={dashboardStyles.statCard}>
          <span>Tổng bài viết</span>
          <strong>{articles}</strong>
        </article>
        <article className={dashboardStyles.statCard}>
          <span>Chi nhánh</span>
          <strong>{branches}</strong>
        </article>
        <article className={dashboardStyles.statCard}>
          <span>Thư viện ảnh</span>
          <strong>{media}</strong>
        </article>
      </div>
    </>
  );
}
