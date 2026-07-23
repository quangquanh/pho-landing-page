import { OrderStatus } from "@/src/generated/prisma/enums";
import { ApiError } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import type { z } from "zod";
import type { orderInputSchema } from "@/src/server/validation/content";

type OrderInput = z.infer<typeof orderInputSchema>;

export async function createOrderFromCart(token: string, input: OrderInput) {
  return prisma.$transaction(async (transaction) => {
    const cart = await transaction.cart.findUnique({
      where: { token },
      include: { items: { include: { product: true } } },
    });
    if (!cart?.items.length) throw new ApiError(400, "Giỏ hàng đang trống.");

    const total = cart.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );
    const orderNumber = `DH${Date.now().toString(36).toUpperCase()}${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
    const order = await transaction.order.create({
      data: {
        ...input,
        orderNumber,
        total,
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

export async function listOrders(limit: number, offset: number, status?: string) {
  const where = status ? { status: status as OrderStatus } : undefined;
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

export async function updateOrderStatus(id: number, status: OrderStatus) {
  const exists = await prisma.order.findUnique({ where: { id }, select: { id: true } });
  if (!exists) return null;
  return prisma.order.update({ where: { id }, data: { status }, include: { items: true } });
}

export async function deleteOrder(id: number) {
  const result = await prisma.order.deleteMany({ where: { id } });
  return result.count > 0;
}
