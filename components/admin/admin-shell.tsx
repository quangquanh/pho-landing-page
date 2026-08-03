"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import styles from "./admin-shell.module.css";
import { useAdminOverflowFix } from "./use-admin-overflow-fix";

type NavItem = { href: string; label: string };
type NavGroup = { title: string; items: NavItem[] };

const NAV_GROUPS: NavGroup[] = [
  { title: "", items: [{ href: "/admin", label: "Tổng quan" }] },
  {
    title: "Vận hành",
    items: [
      { href: "/admin/orders", label: "Đơn hàng" },
      { href: "/admin/reservations", label: "Đặt bàn" },
    ],
  },
  {
    title: "Kho & ưu đãi",
    items: [
      { href: "/admin/products", label: "Sản phẩm" },
      { href: "/admin/categories", label: "Danh mục" },
      { href: "/admin/coupons", label: "Mã giảm giá" },
    ],
  },
  {
    title: "Nội dung",
    items: [
      { href: "/admin/articles", label: "Bài viết" },
      { href: "/admin/media", label: "Thư viện ảnh" },
    ],
  },
  {
    title: "Hệ thống",
    items: [
      { href: "/admin/branches", label: "Chi nhánh" },
      { href: "/admin/navigation", label: "Menu điều hướng" },
      { href: "/admin/settings", label: "Thiết lập bán hàng" },
    ],
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({
  adminName,
  children,
}: {
  adminName?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  useAdminOverflowFix();
  const [navOpen, setNavOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setNavOpen(false);
  }

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.seal} src="/apps/uploads/2018/09/logo.png" alt="Bún Quê Cô Nga" />
          <div>
            <h1>Bún Quê Cô Nga</h1>
            <p>Bảng quản trị</p>
          </div>
          <button
            type="button"
            className={styles.navToggle}
            aria-expanded={navOpen}
            aria-label={navOpen ? "Đóng menu" : "Mở menu"}
            onClick={() => setNavOpen((value) => !value)}
          >
            {navOpen ? "✕" : "☰"}
          </button>
        </div>
        <div className={navOpen ? `${styles.navPanel} ${styles.navPanelOpen}` : styles.navPanel}>
          <nav className={styles.nav}>
            {NAV_GROUPS.map((group) => (
              <div key={group.title || "root"}>
                {group.title ? <p className={styles.navGroupLabel}>{group.title}</p> : null}
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={isActive(pathname, item.href) ? styles.active : ""}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
          <div className={styles.navFooter}>
            <Link href="/">← Xem website</Link>
          </div>
        </div>
      </aside>
      <div className={styles.main}>
        <header className={styles.topbar}>
          {adminName ? <span className={styles.userChip}>{adminName}</span> : null}
          <button className={`${styles.button} ${styles.buttonGhost}`} onClick={() => void logout()}>
            Đăng xuất
          </button>
        </header>
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
