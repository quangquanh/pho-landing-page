"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  createOrder,
  getCart,
  getCheckoutQuote,
  removeCartItem,
  trackOrder,
  updateCartItem,
  type Cart,
  type CheckoutQuote,
  type CustomerOrder,
} from "@/src/client/api";
import { CART_UPDATED_EVENT, publishCart } from "@/components/site/use-cart";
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

function PageFrame({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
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
                  <div className="title_red none_meta">
                    <h1>{title}</h1>
                  </div>
                </div>
                <div className="entry-content">
                  <div className="woocommerce">{children}</div>
                </div>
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

  if (!cart)
    return (
      <PageFrame title="Giỏ hàng">
        <p>Đang tải giỏ hàng...</p>
      </PageFrame>
    );
  if (!cart.items.length) {
    return (
      <PageFrame title="Giỏ hàng">
        <div className="cart-empty woocommerce-info">Giỏ hàng đang trống.</div>
        <p className="return-to-shop">
          <Link className="button wc-backward" href="/menu">
            Xem thực đơn
          </Link>
        </p>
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
      showToast(
        error instanceof Error ? error.message : "Không thể cập nhật giỏ hàng.",
      );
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
        <thead>
          <tr>
            <th>Món</th>
            <th>Giá</th>
            <th>Số lượng</th>
            <th>Tạm tính</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {cart.items.map((item) => (
            <tr
              className="woocommerce-cart-form__cart-item cart_item"
              key={item.id}
            >
              <td className="product-name">
                <Link href={`/san-pham/${item.product.slug}`}>
                  {item.product.name}
                </Link>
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
                    if (
                      Number.isInteger(quantity) &&
                      quantity > 0 &&
                      quantity !== item.quantity
                    ) {
                      void changeQuantity(item.id, quantity);
                    }
                  }}
                />
              </td>
              <td>{formatPrice(item.lineTotal)}</td>
              <td>
                <button
                  className="button"
                  disabled={busyItem === item.id}
                  onClick={() => void remove(item.id)}
                >
                  ×
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cart_totals">
        <h2>Tổng giỏ hàng</h2>
        <p className="order-total">
          <strong>{formatPrice(cart.total)}</strong>
        </p>
        <Link
          href="/thanh-toan"
          className="checkout-button button alt wc-forward"
        >
          Tiến hành thanh toán
        </Link>
      </div>
    </PageFrame>
  );
}

export function CheckoutPageContent() {
  const [cart, setCart] = useCartState();
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [orderPhone, setOrderPhone] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"delivery" | "pickup">(
    "delivery",
  );
  const [couponDraft, setCouponDraft] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [quote, setQuote] = useState<CheckoutQuote | null>(null);

  useEffect(() => {
    if (!cart?.items.length) return;
    let active = true;
    void getCheckoutQuote({ shippingMethod, couponCode })
      .then(({ data }) => {
        if (active) setQuote(data);
      })
      .catch((error) => {
        if (active) {
          setQuote(null);
          showToast(
            error instanceof Error ? error.message : "Không thể tính đơn hàng.",
          );
        }
      });
    return () => {
      active = false;
    };
  }, [cart?.items.length, couponCode, shippingMethod]);

  if (orderNumber) {
    return (
      <PageFrame title="Đặt hàng thành công">
        <div className="woocommerce-message" role="status">
          Mã đơn hàng của bạn là <strong>{orderNumber}</strong>. Bún quê cô Nga
          sẽ sớm liên hệ xác nhận.
        </div>
        <p className="checkout-success-actions">
          <Link
            href={`/don-hang/${encodeURIComponent(orderNumber)}?phone=${encodeURIComponent(orderPhone)}`}
            className="button alt"
          >
            Theo dõi đơn hàng
          </Link>{" "}
          <Link href="/menu" className="button">
            Tiếp tục xem món
          </Link>
        </p>
      </PageFrame>
    );
  }

  if (!cart)
    return (
      <PageFrame title="Thanh toán">
        <p>Đang tải giỏ hàng...</p>
      </PageFrame>
    );
  if (!cart.items.length) {
    return (
      <PageFrame title="Thanh toán">
        <div className="woocommerce-info">Giỏ hàng đang trống.</div>
        <p>
          <Link href="/menu" className="button">
            Chọn món
          </Link>
        </p>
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
        address:
          shippingMethod === "pickup"
            ? "Nhận tại chi nhánh Bún Quê Cô Nga"
            : String(form.get("address") ?? ""),
        note: String(form.get("note") ?? ""),
        shippingMethod,
        couponCode,
      });
      setOrderNumber(data.orderNumber);
      setOrderPhone(String(form.get("phone") ?? ""));
      setCart(emptyCart);
      publishCart(emptyCart);
      showToast("Đặt hàng thành công.");
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "Không thể tạo đơn hàng.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageFrame title="Thanh toán">
      <form
        className="checkout woocommerce-checkout clone-checkout"
        onSubmit={submit}
      >
        <div className="row">
          <div className="col-md-7">
            <h3>Thông tin nhận hàng</h3>
            <p>
              <input
                className="input-text"
                name="fullName"
                placeholder="Họ và tên"
                required
                minLength={2}
              />
            </p>
            <p>
              <input
                className="input-text"
                name="phone"
                placeholder="Số điện thoại"
                required
                minLength={8}
              />
            </p>
            <p>
              <label htmlFor="shipping-method">Cách nhận món</label>
              <select
                id="shipping-method"
                className="input-text"
                value={shippingMethod}
                onChange={(event) =>
                  setShippingMethod(event.target.value as "delivery" | "pickup")
                }
              >
                <option value="delivery">Giao tận nơi</option>
                <option value="pickup">Tự đến nhận</option>
              </select>
            </p>
            {shippingMethod === "delivery" ? (
              <p>
                <textarea
                  className="input-text"
                  name="address"
                  placeholder="Địa chỉ giao hàng"
                  required
                  minLength={5}
                />
              </p>
            ) : (
              <p className="woocommerce-info">
                Nhà Đậu sẽ gọi xác nhận chi nhánh nhận món.
              </p>
            )}
            <p>
              <textarea
                className="input-text"
                name="note"
                placeholder="Ghi chú đơn hàng (không bắt buộc)"
              />
            </p>
          </div>
          <div className="col-md-5">
            <h3>Đơn hàng</h3>
            {cart.items.map((item) => (
              <p key={item.id}>
                {item.product.name} × {item.quantity}{" "}
                <strong>{formatPrice(item.lineTotal)}</strong>
              </p>
            ))}
            <div className="checkout-coupon">
              <input
                className="input-text"
                value={couponDraft}
                onChange={(event) =>
                  setCouponDraft(event.target.value.toUpperCase())
                }
                placeholder="Mã giảm giá"
              />
              <button
                className="button"
                type="button"
                onClick={() => setCouponCode(couponDraft.trim())}
              >
                Áp dụng
              </button>
            </div>
            {quote?.couponDescription ? (
              <p className="checkout-saving">{quote.couponDescription}</p>
            ) : null}
            <dl className="checkout-totals">
              <div>
                <dt>Tạm tính</dt>
                <dd>{formatPrice(quote?.subtotal ?? cart.total)}</dd>
              </div>
              <div>
                <dt>Giảm giá</dt>
                <dd>-{formatPrice(quote?.discount ?? 0)}</dd>
              </div>
              <div>
                <dt>Phí giao hàng</dt>
                <dd>{formatPrice(quote?.shippingFee ?? 0)}</dd>
              </div>
              <div className="order-total">
                <dt>Tổng cộng</dt>
                <dd>
                  <strong>{formatPrice(quote?.total ?? cart.total)}</strong>
                </dd>
              </div>
            </dl>
            <button
              className="button alt"
              type="submit"
              disabled={submitting || !quote}
            >
              {submitting ? "Đang đặt hàng..." : "Đặt hàng (COD)"}
            </button>
          </div>
        </div>
      </form>
    </PageFrame>
  );
}

const orderLabels: Record<string, string> = {
  pending: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  preparing: "Đang chuẩn bị",
  completed: "Hoàn tất",
  cancelled: "Đã hủy",
};

export function OrderTrackingContent({
  initialOrderNumber = "",
  initialPhone = "",
}: {
  initialOrderNumber?: string;
  initialPhone?: string;
}) {
  const [orderNumber, setOrderNumber] = useState(initialOrderNumber);
  const [phone, setPhone] = useState(initialPhone);
  const [order, setOrder] = useState<CustomerOrder | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await trackOrder(orderNumber, phone);
      setOrder(data);
    } catch (error) {
      setOrder(null);
      showToast(
        error instanceof Error ? error.message : "Không tìm thấy đơn hàng.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageFrame title="Theo dõi đơn hàng">
      <form className="order-tracking-form" onSubmit={submit}>
        <input
          className="input-text"
          value={orderNumber}
          onChange={(event) => setOrderNumber(event.target.value.toUpperCase())}
          placeholder="Mã đơn hàng"
          required
        />
        <input
          className="input-text"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="Số điện thoại đặt hàng"
          required
          minLength={8}
        />
        <button className="button alt" disabled={loading}>
          {loading ? "Đang tra cứu..." : "Tra cứu"}
        </button>
      </form>
      {order ? (
        <section className="order-tracking-card">
          <div>
            <span>Đơn hàng</span>
            <strong>{order.orderNumber}</strong>
          </div>
          <div>
            <span>Trạng thái</span>
            <strong>{orderLabels[order.status] ?? order.status}</strong>
          </div>
          <div>
            <span>Tổng tiền</span>
            <strong>{formatPrice(order.total)}</strong>
          </div>
          <ol className="order-status-steps">
            {["pending", "confirmed", "preparing", "completed"].map(
              (status) => (
                <li
                  key={status}
                  className={
                    order.status === "cancelled" ||
                    ["pending", "confirmed", "preparing", "completed"].indexOf(
                      status,
                    ) >
                      [
                        "pending",
                        "confirmed",
                        "preparing",
                        "completed",
                      ].indexOf(order.status)
                      ? ""
                      : "is-done"
                  }
                >
                  {orderLabels[status]}
                </li>
              ),
            )}
          </ol>
          <div className="order-tracking-items">
            {order.items.map((item) => (
              <p key={item.id}>
                {item.productName} × {item.quantity}
                <strong>{formatPrice(item.lineTotal)}</strong>
              </p>
            ))}
          </div>
        </section>
      ) : null}
    </PageFrame>
  );
}
