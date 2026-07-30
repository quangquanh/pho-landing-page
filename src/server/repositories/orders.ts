import { OrderStatus } from "@/src/generated/prisma/enums";
import type { Prisma } from "@/src/generated/prisma/client";
import { ApiError } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import type { z } from "zod";
import type {
  checkoutQuoteSchema,
  orderInputSchema,
} from "@/src/server/validation/content";

type OrderInput = z.infer<typeof orderInputSchema>;
type QuoteInput = z.infer<typeof checkoutQuoteSchema>;

type CouponLike = {
  id: number;
  code: string;
  discountType: string;
  value: number;
  minOrder: number;
  maxDiscount: number | null;
  usageLimit: number | null;
  usedCount: number;
  active: boolean;
  startsAt: Date | null;
  endsAt: Date | null;
};

function normalizeCouponCode(value: string) {
  return value.trim().toUpperCase();
}

function couponDiscount(coupon: CouponLike | null, subtotal: number) {
  if (!coupon) return 0;
  const now = new Date();
  if (
    !coupon.active ||
    (coupon.startsAt && coupon.startsAt > now) ||
    (coupon.endsAt && coupon.endsAt < now) ||
    (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit)
  ) {
    throw new ApiError(400, "Mã giảm giá đã hết hạn hoặc không còn hiệu lực.");
  }
  if (subtotal < coupon.minOrder) {
    throw new ApiError(
      400,
      `Đơn hàng cần tối thiểu ${coupon.minOrder.toLocaleString("vi-VN")} ₫ để dùng mã này.`,
    );
  }
  const raw =
    coupon.discountType === "percent"
      ? Math.floor((subtotal * coupon.value) / 100)
      : coupon.value;
  return Math.min(subtotal, coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw);
}

async function commerceSettings() {
  const rows = await prisma.siteSetting.findMany({
    where: { key: { in: ["shipping_fee", "free_shipping_threshold"] } },
  });
  const settings = Object.fromEntries(rows.map((row) => [row.key, Number(row.value)]));
  return {
    shippingFee: Number.isFinite(settings.shipping_fee) ? settings.shipping_fee : 30_000,
    freeShippingThreshold: Number.isFinite(settings.free_shipping_threshold)
      ? settings.free_shipping_threshold
      : 500_000,
  };
}

export async function getCheckoutQuote(token: string, input: QuoteInput) {
  const cart = await prisma.cart.findUnique({
    where: { token },
    include: { items: { include: { product: true } } },
  });
  if (!cart?.items.length) throw new ApiError(400, "Giỏ hàng đang trống.");

  for (const item of cart.items) {
    if (!item.product.published) {
      throw new ApiError(409, `${item.product.name} hiện không còn bán.`);
    }
    if (item.product.trackInventory && item.quantity > item.product.stock) {
      throw new ApiError(
        409,
        `${item.product.name} chỉ còn ${item.product.stock} phần.`,
      );
    }
  }

  const subtotal = cart.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );
  const code = normalizeCouponCode(input.couponCode);
  const coupon = code ? await prisma.coupon.findUnique({ where: { code } }) : null;
  if (code && !coupon) throw new ApiError(404, "Mã giảm giá không tồn tại.");
  const discount = couponDiscount(coupon, subtotal);
  const settings = await commerceSettings();
  const shippingFee =
    input.shippingMethod === "pickup" || subtotal >= settings.freeShippingThreshold
      ? 0
      : settings.shippingFee;
  return {
    subtotal,
    discount,
    shippingFee,
    total: Math.max(0, subtotal - discount + shippingFee),
    shippingMethod: input.shippingMethod,
    couponCode: coupon?.code ?? "",
    couponDescription: coupon?.description ?? "",
    freeShippingThreshold: settings.freeShippingThreshold,
  };
}

export async function createOrderFromCart(
  token: string,
  input: OrderInput,
  userId?: number,
) {
  const quote = await getCheckoutQuote(token, input);
  return prisma.$transaction(async (transaction) => {
    const cart = await transaction.cart.findUnique({
      where: { token },
      include: { items: { include: { product: true } } },
    });
    if (!cart?.items.length) throw new ApiError(400, "Giỏ hàng đang trống.");

    for (const item of cart.items) {
      if (!item.product.trackInventory) continue;
      const updated = await transaction.product.updateMany({
        where: {
          id: item.productId,
          published: true,
          stock: { gte: item.quantity },
        },
        data: { stock: { decrement: item.quantity } },
      });
      if (!updated.count) {
        throw new ApiError(
          409,
          `${item.product.name} không còn đủ số lượng. Vui lòng cập nhật giỏ hàng.`,
        );
      }
    }

    const coupon = quote.couponCode
      ? await transaction.coupon.findUnique({ where: { code: quote.couponCode } })
      : null;
    if (coupon) {
      couponDiscount(coupon, quote.subtotal);
      await transaction.coupon.update({
        where: { id: coupon.id },
        data: { usedCount: { increment: 1 } },
      });
    }

    const orderNumber = `DH${Date.now().toString(36).toUpperCase()}${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
    const order = await transaction.order.create({
      data: {
        fullName: input.fullName,
        phone: input.phone,
        address: input.address,
        note: input.note,
        shippingMethod: input.shippingMethod,
        couponCode: quote.couponCode,
        couponId: coupon?.id,
        userId,
        orderNumber,
        subtotal: quote.subtotal,
        discount: quote.discount,
        shippingFee: quote.shippingFee,
        total: quote.total,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            productName: item.product.name,
            unitPrice: item.unitPrice,
            quantity: item.quantity,
            lineTotal: item.unitPrice * item.quantity,
          })),
        },
      },
      include: { items: true },
    });
    await transaction.cartItem.deleteMany({ where: { cartId: cart.id } });
    return order;
  });
}

export async function listOrders(
  limit: number,
  offset: number,
  status?: string,
  query?: string,
) {
  const where: Prisma.OrderWhereInput = {
    status: status ? (status as OrderStatus) : undefined,
    OR: query
      ? [
          { orderNumber: { contains: query } },
          { fullName: { contains: query } },
          { phone: { contains: query } },
        ]
      : undefined,
  };
  const [items, total] = await prisma.$transaction([
    prisma.order.findMany({
      where,
      include: { items: true },
      orderBy: { createdAt: "desc" },
      take: limit,
      skip: offset,
    }),
    prisma.order.count({ where }),
  ]);
  return { items, total };
}

export async function getOrderForCustomer(orderNumber: string, phone: string) {
  const order = await prisma.order.findUnique({
    where: { orderNumber: orderNumber.trim().toUpperCase() },
    include: { items: true },
  });
  const normalized = (value: string) => value.replace(/\D/g, "");
  if (!order || normalized(order.phone) !== normalized(phone)) return null;
  return order;
}

export async function updateOrderStatus(id: number, status: OrderStatus) {
  return prisma.$transaction(async (transaction) => {
    const order = await transaction.order.findUnique({
      where: { id },
      include: { items: true },
    });
    if (!order) return null;

    if (status === OrderStatus.cancelled && order.status !== OrderStatus.cancelled) {
      for (const item of order.items) {
        if (!item.productId) continue;
        await transaction.product.updateMany({
          where: { id: item.productId, trackInventory: true },
          data: { stock: { increment: item.quantity } },
        });
      }
      return transaction.order.update({
        where: { id },
        data: { status, stockRestored: true },
        include: { items: true },
      });
    }

    if (order.status === OrderStatus.cancelled && status !== OrderStatus.cancelled) {
      for (const item of order.items) {
        if (!item.productId) continue;
        const updated = await transaction.product.updateMany({
          where: {
            id: item.productId,
            trackInventory: true,
            stock: { gte: item.quantity },
          },
          data: { stock: { decrement: item.quantity } },
        });
        const product = await transaction.product.findUnique({
          where: { id: item.productId },
          select: { trackInventory: true },
        });
        if (product?.trackInventory && !updated.count) {
          throw new ApiError(409, `Không đủ tồn kho để mở lại đơn ${order.orderNumber}.`);
        }
      }
    }

    return transaction.order.update({
      where: { id },
      data: {
        status,
        stockRestored: status === OrderStatus.cancelled,
      },
      include: { items: true },
    });
  });
}

export async function deleteOrder(id: number) {
  return prisma.$transaction(async (transaction) => {
    const order = await transaction.order.findUnique({
      where: { id },
      include: { items: true },
    });
    if (!order) return false;
    if (order.status !== OrderStatus.cancelled && !order.stockRestored) {
      for (const item of order.items) {
        if (!item.productId) continue;
        await transaction.product.updateMany({
          where: { id: item.productId, trackInventory: true },
          data: { stock: { increment: item.quantity } },
        });
      }
    }
    await transaction.order.delete({ where: { id } });
    return true;
  });
}
