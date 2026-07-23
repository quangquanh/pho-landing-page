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
};

export function createOrder(input: OrderInput) {
  return requestJson<{
    data: { id: number; orderNumber: string; total: number; status: string };
  }>("/api/orders", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
