"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  requestPasswordReset,
  resetCustomerPassword,
} from "@/src/client/api";
import { showToast } from "@/components/site/toast";

export default function PasswordReset({
  token,
}: {
  token?: string;
}) {
  const [message, setMessage] = useState("");
  const [resetUrl, setResetUrl] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      if (token) {
        const { data } = await resetCustomerPassword(
          token,
          String(form.get("password") ?? ""),
        );
        setMessage(data.message);
      } else {
        const { data } = await requestPasswordReset(
          String(form.get("email") ?? ""),
        );
        setMessage(data.message);
        setResetUrl(data.resetUrl ?? "");
      }
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Không thể xử lý yêu cầu.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="space-top" />
      <main className="single_content account-page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-sm-7">
              <section className="border_gray account-paper account-reset">
                <div className="border_line" />
                <div className="title_red none_meta">
                  <h1>{token ? "ĐẶT MẬT KHẨU MỚI" : "QUÊN MẬT KHẨU"}</h1>
                </div>
                <p>{token ? "Nhập mật khẩu mới cho tài khoản của bạn." : "Nhập email đã đăng ký. Liên kết đặt lại có hiệu lực trong 30 phút."}</p>
                <form className="account-form" onSubmit={submit}>
                  {token ? (
                    <label>Mật khẩu mới<input name="password" type="password" minLength={8} required autoComplete="new-password" /></label>
                  ) : (
                    <label>Email<input name="email" type="email" required autoComplete="email" /></label>
                  )}
                  <button className="button account-submit" disabled={busy}>{busy ? "ĐANG XỬ LÝ..." : "TIẾP TỤC"}</button>
                </form>
                {message && <div className="woocommerce-message account-message">{message}</div>}
                {resetUrl && (
                  <p className="account-dev-link">
                    Chế độ phát triển: <Link href={resetUrl}>mở liên kết đặt lại mật khẩu</Link>.
                  </p>
                )}
                <Link className="account-help-link" href="/tai-khoan">← Trở lại đăng nhập</Link>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
