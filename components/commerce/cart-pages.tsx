"use client";

import Link from "next/link";
import {
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  createOrder,
  getCart,
  removeCartItem,
  updateCartItem,
  type Cart,
} from "@/src/client/api";
import {
  CART_UPDATED_EVENT,
  publishCart,
} from "@/components/site/use-cart";
import { showToast } from "@/components/site/toast";

const emptyCart: Cart = { items: [], itemCount: 0, total: 0 };

function formatPrice(value: number) {
  return `${new Intl.NumberFormat("vi-VN").format(value)} ₫`;
}

function useCartState() {
  const [cart, setCart] = useState<Cart | null>(null);

  useEffect(() => {
    let active = true;
    void getCart()
      .then(({ data }) => {
        if (active) setCart(data);
      })
      .catch(() => {
        if (active) setCart(emptyCart);
      });

    const update = (event: Event) => {
      setCart((event as CustomEvent<Cart>).detail);
    };
    window.addEventListener(CART_UPDATED_EVENT, update);
    return () => {
      active = false;
      window.removeEventListener(CART_UPDATED_EVENT, update);
    };
  }, []);

  return [cart, setCart] as const;
}

function PageFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <div className="space-top" />
      <div className="single_content commerce-page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-sm-10">
              <div className="border_gray">
                <div className="border_line" />
                <div className="wrap_title">
                  <div className="title_red none_meta"><h1>{title}</h1></div>
                </div>
                <div className="entry-content"><div className="woocommerce">{children}</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function CartPageContent() {
  const [cart, setCart] = useCartState();
  const [busyItem, setBusyItem] = useState<number | null>(null);

  if (!cart) return <PageFrame title="Giỏ hàng"><p>Đang tải giỏ hàng...</p></PageFrame>;
  if (!cart.items.length) {
    return (
      <PageFrame title="Giỏ hàng">
        <div className="cart-empty woocommerce-info">Giỏ hàng đang trống.</div>
        <p className="return-to-shop"><Link className="button wc-backward" href="/menu">Xem thực đơn</Link></p>
      </PageFrame>
    );
  }

  const changeQuantity = async (itemId: number, quantity: number) => {
    setBusyItem(itemId);
    try {
      const { data } = await updateCartItem(itemId, quantity);
      setCart(data);
      publishCart(data);
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Không thể cập nhật giỏ hàng.");
    } finally {
      setBusyItem(null);
    }
  };

  const remove = async (itemId: number) => {
    setBusyItem(itemId);
    try {
      const { data } = await removeCartItem(itemId);
      setCart(data);
      publishCart(data);
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Không thể xóa món.");
    } finally {
      setBusyItem(null);
    }
  };

  return (
    <PageFrame title="Giỏ hàng">
      <table className="shop_table shop_table_responsive cart woocommerce-cart-form__contents">
        <thead><tr><th>Món</th><th>Giá</th><th>Số lượng</th><th>Tạm tính</th><th /></tr></thead>
        <tbody>
          {cart.items.map((item) => (
            <tr className="woocommerce-cart-form__cart-item cart_item" key={item.id}>
              <td className="product-name">
                <Link href={`/san-pham/${item.product.slug}`}>{item.product.name}</Link>
              </td>
              <td>{formatPrice(item.unitPrice)}</td>
              <td>
                <input
                  id={`cart-quantity-${item.id}`}
                  name={`quantity-${item.id}`}
                  aria-label={`Số lượng ${item.product.name}`}
                  type="number"
                  min="1"
                  max="100"
                  defaultValue={item.quantity}
                  disabled={busyItem === item.id}
                  onBlur={(event) => {
                    const quantity = Number(event.currentTarget.value);
                    if (Number.isInteger(quantity) && quantity > 0 && quantity !== item.quantity) {
                      void changeQuantity(item.id, quantity);
                    }
                  }}
                />
              </td>
              <td>{formatPrice(item.lineTotal)}</td>
              <td><button className="button" disabled={busyItem === item.id} onClick={() => void remove(item.id)}>×</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cart_totals">
        <h2>Tổng giỏ hàng</h2>
        <p className="order-total"><strong>{formatPrice(cart.total)}</strong></p>
        <Link href="/thanh-toan" className="checkout-button button alt wc-forward">Tiến hành thanh toán</Link>
      </div>
    </PageFrame>
  );
}

export function CheckoutPageContent() {
  const [cart, setCart] = useCartState();
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  if (orderNumber) {
    return (
      <PageFrame title="Đặt hàng thành công">
        <div className="woocommerce-message" role="status">
          Mã đơn hàng của bạn là <strong>{orderNumber}</strong>. Nhà Đậu sẽ sớm liên hệ xác nhận.
        </div>
        <p><Link href="/menu" className="button">Tiếp tục xem món</Link></p>
      </PageFrame>
    );
  }

  if (!cart) return <PageFrame title="Thanh toán"><p>Đang tải giỏ hàng...</p></PageFrame>;
  if (!cart.items.length) {
    return (
      <PageFrame title="Thanh toán">
        <div className="woocommerce-info">Giỏ hàng đang trống.</div>
        <p><Link href="/menu" className="button">Chọn món</Link></p>
      </PageFrame>
    );
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    try {
      const { data } = await createOrder({
        fullName: String(form.get("fullName") ?? ""),
        phone: String(form.get("phone") ?? ""),
        address: String(form.get("address") ?? ""),
        note: String(form.get("note") ?? ""),
      });
      setOrderNumber(data.orderNumber);
      setCart(emptyCart);
      publishCart(emptyCart);
      showToast("Đặt hàng thành công.");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Không thể tạo đơn hàng.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageFrame title="Thanh toán">
      <form className="checkout woocommerce-checkout clone-checkout" onSubmit={submit}>
        <div className="row">
          <div className="col-md-7">
            <h3>Thông tin nhận hàng</h3>
            <p><input className="input-text" name="fullName" placeholder="Họ và tên" required minLength={2} /></p>
            <p><input className="input-text" name="phone" placeholder="Số điện thoại" required minLength={8} /></p>
            <p><textarea className="input-text" name="address" placeholder="Địa chỉ giao hàng" required minLength={5} /></p>
            <p><textarea className="input-text" name="note" placeholder="Ghi chú đơn hàng (không bắt buộc)" /></p>
          </div>
          <div className="col-md-5">
            <h3>Đơn hàng</h3>
            {cart.items.map((item) => <p key={item.id}>{item.product.name} × {item.quantity} <strong>{formatPrice(item.lineTotal)}</strong></p>)}
            <p className="order-total">Tổng cộng: <strong>{formatPrice(cart.total)}</strong></p>
            <button className="button alt" type="submit" disabled={submitting}>{submitting ? "Đang đặt hàng..." : "Đặt hàng"}</button>
          </div>
        </div>
      </form>
    </PageFrame>
  );
}
