type ApiErrorPayload = {
  error?: {
    message?: string;
    details?: unknown;
  };
};

export class ClientApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly details?: unknown,
  ) {
    super(message);
  }
}

export async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as ApiErrorPayload | null;
    throw new ClientApiError(
      payload?.error?.message || "Không thể kết nối tới máy chủ.",
      response.status,
      payload?.error?.details,
    );
  }

  return response.json() as Promise<T>;
}

export type ReservationInput = {
  fullName: string;
  phone: string;
  branch: string;
  guestCount: number;
  reservationDate: string;
  reservationTime: string;
  note: string;
};

type ReservationResponse = {
  data: {
    id: number;
    status: string;
  };
};

export function createReservation(input: ReservationInput) {
  return requestJson<ReservationResponse>("/api/reservations", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function getReservationAvailability(branch: string, date: string) {
  const params = new URLSearchParams({ branch, date });
  return requestJson<{
    data: {
      branch: {
        name: string;
        capacity: number;
        slotMinutes: number;
        openingTime: string;
        closingTime: string;
      };
      date: string;
      slots: Array<{ time: string; remaining: number }>;
    };
  }>(`/api/reservations/availability?${params}`);
}

export type PuppetBookingInput = {
  fullName: string;
  phone: string;
  branch: string;
  guestCount: number;
  visitDate: string;
};

export function createPuppetBooking(input: PuppetBookingInput) {
  return requestJson<{ data: { id: number; status: string } }>("/api/puppet-bookings", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export type Cart = {
  items: Array<{
    id: number;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    product: {
      id: number;
      slug: string;
      name: string;
      imageUrl: string;
      stock: number;
      trackInventory: boolean;
    };
  }>;
  itemCount: number;
  total: number;
};

type CartResponse = { data: Cart };

export function getCart() {
  return requestJson<CartResponse>("/api/cart");
}

export function addCartItem(productSlug: string, quantity: number) {
  return requestJson<CartResponse>("/api/cart", {
    method: "POST",
    body: JSON.stringify({ productSlug, quantity }),
  });
}

export function updateCartItem(itemId: number, quantity: number) {
  return requestJson<CartResponse>(`/api/cart/${itemId}`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });
}

export function removeCartItem(itemId: number) {
  return requestJson<CartResponse>(`/api/cart/${itemId}`, { method: "DELETE" });
}

export async function clearCart() {
  const response = await fetch("/api/cart", { method: "DELETE" });
  if (!response.ok) throw new ClientApiError("Không thể xóa giỏ hàng.", response.status);
}

export type OrderInput = {
  fullName: string;
  phone: string;
  address: string;
  note: string;
  shippingMethod: "delivery" | "pickup";
  couponCode: string;
};

export function createOrder(input: OrderInput) {
  return requestJson<{
    data: { id: number; orderNumber: string; total: number; status: string };
  }>("/api/orders", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export type CheckoutQuote = {
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  shippingMethod: "delivery" | "pickup";
  couponCode: string;
  couponDescription: string;
  freeShippingThreshold: number;
};

export function getCheckoutQuote(input: {
  shippingMethod: "delivery" | "pickup";
  couponCode: string;
}) {
  return requestJson<{ data: CheckoutQuote }>("/api/checkout/quote", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export type Customer = {
  id: number;
  email: string;
  fullName: string;
  phone: string;
  role: string;
  createdAt: string;
};

export function loginCustomer(input: { email: string; password: string }) {
  return requestJson<{ data: Customer }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function registerCustomer(input: {
  email: string;
  password: string;
  fullName: string;
  phone: string;
}) {
  return requestJson<{ data: Customer }>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function logoutCustomer() {
  return requestJson<{ data: { authenticated: false } }>("/api/auth/logout", {
    method: "POST",
  });
}

export function updateCustomerProfile(input: {
  fullName: string;
  phone: string;
}) {
  return requestJson<{ data: Customer }>("/api/account/profile", {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export type CustomerOrder = {
  id: number;
  orderNumber: string;
  fullName: string;
  phone: string;
  address: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  shippingMethod: string;
  couponCode: string;
  total: number;
  status: string;
  createdAt: string;
  items: Array<{
    id: number;
    productName: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }>;
};

export function trackOrder(orderNumber: string, phone: string) {
  const params = new URLSearchParams({ orderNumber, phone });
  return requestJson<{ data: CustomerOrder }>(`/api/orders/track?${params}`);
}

export function getCustomerOrders() {
  return requestJson<{ data: CustomerOrder[] }>("/api/account/orders");
}

export function requestPasswordReset(email: string) {
  return requestJson<{
    data: { message: string; resetUrl?: string };
  }>("/api/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export function resetCustomerPassword(token: string, password: string) {
  return requestJson<{ data: { message: string } }>("/api/auth/reset-password", {
    method: "POST",
    body: JSON.stringify({ token, password }),
  });
}
