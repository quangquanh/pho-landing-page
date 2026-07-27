import type { Metadata } from "next";
import { prisma } from "@/src/server/db/prisma";
import styles from "@/components/admin/admin-shell.module.css";

export const metadata: Metadata = {
  title: "Tổng quan | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [
    products,
    articles,
    jobs,
    branches,
    pendingReservations,
    puppetBookings,
    pendingOrders,
    media,
    lowStock,
  ] = await prisma.$transaction([
    prisma.product.count(),
    prisma.article.count(),
    prisma.jobPosting.count(),
    prisma.branch.count(),
    prisma.reservation.count({ where: { status: "pending" } }),
    prisma.puppetBooking.count(),
    prisma.order.count({ where: { status: "pending" } }),
    prisma.media.count(),
    prisma.product.count({ where: { trackInventory: true, stock: { lte: 10 } } }),
  ]);

  const cards: [string, number][] = [
    ["Đơn chờ xử lý", pendingOrders],
    ["Đặt bàn chờ xác nhận", pendingReservations],
    ["Sản phẩm sắp hết", lowStock],
    ["Tổng bài viết", articles],
    ["Tổng sản phẩm", products],
    ["Chi nhánh", branches],
    ["Lịch múa rối", puppetBookings],
    ["Thư viện ảnh", media],
  ];

  return (
    <>
      <div className={styles.sectionTitle}>
        <h2>Tổng quan<small>Hôm nay ở Nhà Đậu</small></h2>
      </div>
      <div className={styles.cards}>
        {cards.map(([label, value]) => (
          <article className={styles.card} key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </div>
      <section className={styles.panel}>
        <h2>Việc cần chú ý</h2>
        <p>
          Có <b>{pendingOrders}</b> đơn và <b>{pendingReservations}</b> yêu cầu đặt bàn đang chờ.
          Vào mục <b>Vận hành</b> ở thanh bên để xử lý.
        </p>
      </section>
    </>
  );
}
