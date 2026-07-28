"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  getCustomerOrders,
  loginCustomer,
  logoutCustomer,
  registerCustomer,
  updateCustomerProfile,
  type Customer,
  type CustomerOrder,
} from "@/src/client/api";
import { showToast } from "@/components/site/toast";

function formatPrice(value: number) {
  return `${new Intl.NumberFormat("vi-VN").format(value)} ₫`;
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="space-top" />
      <main className="single_content account-page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-sm-10">
              <section className="border_gray account-paper">
                <div className="border_line" />
                <div className="wrap_title">
                  <div className="title_red none_meta"><h1>TÀI KHOẢN CỦA TÔI</h1></div>
                </div>
                {children}
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

function AuthForms({ onAuthenticated }: { onAuthenticated: (user: Customer) => void }) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      const response =
        mode === "login"
          ? await loginCustomer({
              email: String(form.get("email") ?? ""),
              password: String(form.get("password") ?? ""),
            })
          : await registerCustomer({
              fullName: String(form.get("fullName") ?? ""),
              phone: String(form.get("phone") ?? ""),
              email: String(form.get("email") ?? ""),
              password: String(form.get("password") ?? ""),
            });
      onAuthenticated(response.data);
      showToast(mode === "login" ? "Đăng nhập thành công." : "Tạo tài khoản thành công.");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Không thể xử lý tài khoản.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="account-auth-grid">
      <aside className="account-intro">
        <span className="account-kicker">BÚN QUÊ CÔ NGA XIN CHÀO</span>
        <h2>Lưu món thương,<br />theo dõi đơn quen.</h2>
        <p>Đăng nhập để đơn hàng mới được lưu vào tài khoản và xem lại bất cứ lúc nào.</p>
      </aside>
      <div className="account-form-panel">
        <div className="account-tabs" role="tablist">
          <button type="button" className={mode === "login" ? "is-active" : ""} onClick={() => setMode("login")}>Đăng nhập</button>
          <button type="button" className={mode === "register" ? "is-active" : ""} onClick={() => setMode("register")}>Đăng ký</button>
        </div>
        <form className="account-form" onSubmit={submit}>
          {mode === "register" && (
            <>
              <label>Họ và tên<input name="fullName" required minLength={2} autoComplete="name" /></label>
              <label>Số điện thoại<input name="phone" autoComplete="tel" /></label>
            </>
          )}
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Mật khẩu<input name="password" type="password" required minLength={mode === "register" ? 8 : 1} autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>
          <button className="button account-submit" disabled={busy}>
            {busy ? "ĐANG XỬ LÝ..." : mode === "login" ? "ĐĂNG NHẬP" : "TẠO TÀI KHOẢN"}
          </button>
          {mode === "login" && <Link className="account-help-link" href="/tai-khoan/lost-password">Quên mật khẩu?</Link>}
        </form>
      </div>
    </div>
  );
}

function Dashboard({
  initialUser,
  onLogout,
}: {
  initialUser: Customer;
  onLogout: () => void;
}) {
  const [user, setUser] = useState(initialUser);
  const [orders, setOrders] = useState<CustomerOrder[] | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void getCustomerOrders()
      .then(({ data }) => setOrders(data))
      .catch(() => setOrders([]));
  }, []);

  const saveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    const form = new FormData(event.currentTarget);
    try {
      const { data } = await updateCustomerProfile({
        fullName: String(form.get("fullName") ?? ""),
        phone: String(form.get("phone") ?? ""),
      });
      setUser(data);
      showToast("Đã cập nhật thông tin.");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Không thể cập nhật.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="account-dashboard">
      <div className="account-welcome">
        <div>
          <span className="account-kicker">THÀNH VIÊN CÔ NGA</span>
          <h2>Chào {user.fullName || user.email}</h2>
        </div>
        <button className="button" onClick={onLogout}>Đăng xuất</button>
      </div>
      <div className="account-dashboard-grid">
        <form className="account-form account-profile" onSubmit={saveProfile}>
          <h3>Thông tin tài khoản</h3>
          <label>Email<input value={user.email} disabled /></label>
          <label>Họ và tên<input name="fullName" defaultValue={user.fullName} required minLength={2} /></label>
          <label>Số điện thoại<input name="phone" defaultValue={user.phone} /></label>
          <button className="button" disabled={saving}>{saving ? "Đang lưu..." : "Lưu thay đổi"}</button>
        </form>
        <section className="account-orders">
          <h3>Đơn hàng gần đây</h3>
          {orders === null ? <p>Đang tải đơn hàng...</p> : orders.length === 0 ? (
            <div className="account-empty">
              <p>Bạn chưa có đơn hàng nào.</p>
              <Link className="button" href="/menu">Xem thực đơn</Link>
            </div>
          ) : orders.map((order) => (
            <details key={order.id} className="account-order">
              <summary>
                <strong>#{order.orderNumber}</strong>
                <span>{formatPrice(order.total)}</span>
                <small>{new Date(order.createdAt).toLocaleDateString("vi-VN")}</small>
              </summary>
              <div>
                {order.items.map((item) => <p key={item.id}>{item.productName} × {item.quantity} — {formatPrice(item.lineTotal)}</p>)}
                <p><strong>Trạng thái:</strong> {order.status}</p>
                <p><strong>Giao tới:</strong> {order.address}</p>
              </div>
            </details>
          ))}
        </section>
      </div>
    </div>
  );
}

export default function AccountPageContent({ initialUser }: { initialUser: Customer | null }) {
  const [user, setUser] = useState(initialUser);

  const logout = async () => {
    try {
      await logoutCustomer();
      setUser(null);
      showToast("Đã đăng xuất.");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Không thể đăng xuất.");
    }
  };

  return (
    <Frame>
      {user ? <Dashboard initialUser={user} onLogout={() => void logout()} /> : <AuthForms onAuthenticated={setUser} />}
    </Frame>
  );
}
