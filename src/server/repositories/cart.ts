import { ApiError } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";

const cartInclude = {
  items: {
    include: { product: true },
    orderBy: { id: "asc" as const },
  },
};

export async function getCart(token: string) {
  return prisma.cart.findUnique({ where: { token }, include: cartInclude });
}

async function getOrCreateCart(token: string) {
  return prisma.cart.upsert({
    where: { token },
    update: {},
    create: { token },
  });
}

export async function addCartItem(token: string, productSlug: string, quantity: number) {
  const product = await prisma.product.findUnique({ where: { slug: productSlug } });
  if (!product?.published) throw new ApiError(404, "Không tìm thấy sản phẩm.");
  const cart = await getOrCreateCart(token);
  const existing = await prisma.cartItem.findUnique({
    where: { cartId_productId: { cartId: cart.id, productId: product.id } },
  });
  const nextQuantity = (existing?.quantity ?? 0) + quantity;
  if (nextQuantity > 100) throw new ApiError(400, "Mỗi món tối đa 100 phần.");
  if (product.trackInventory && nextQuantity > product.stock) {
    throw new ApiError(409, `${product.name} chỉ còn ${product.stock} phần.`);
  }

  await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId: cart.id, productId: product.id } },
    update: { quantity: nextQuantity, unitPrice: product.price },
    create: {
      cartId: cart.id,
      productId: product.id,
      quantity,
      unitPrice: product.price,
    },
  });
  return getCart(token);
}

export async function updateCartItem(token: string, itemId: number, quantity: number) {
  const item = await prisma.cartItem.findFirst({
    where: { id: itemId, cart: { token } },
    include: { product: true },
  });
  if (!item) return null;
  if (item.product.trackInventory && quantity > item.product.stock) {
    throw new ApiError(409, `${item.product.name} chỉ còn ${item.product.stock} phần.`);
  }
  await prisma.cartItem.update({ where: { id: itemId }, data: { quantity } });
  return getCart(token);
}

export async function removeCartItem(token: string, itemId: number) {
  const result = await prisma.cartItem.deleteMany({
    where: { id: itemId, cart: { token } },
  });
  if (!result.count) return null;
  return getCart(token);
}

export async function clearCart(token: string) {
  await prisma.cart.deleteMany({ where: { token } });
}

export function serializeCart(cart: Awaited<ReturnType<typeof getCart>>) {
  const items = (cart?.items ?? []).map((item) => ({
    id: item.id,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    lineTotal: item.unitPrice * item.quantity,
    product: {
      id: item.product.id,
      slug: item.product.slug,
      name: item.product.name,
      imageUrl: item.product.imageUrl,
      stock: item.product.stock,
      trackInventory: item.product.trackInventory,
    },
  }));
  return {
    items,
    itemCount: items.reduce((total, item) => total + item.quantity, 0),
    total: items.reduce((total, item) => total + item.lineTotal, 0),
  };
}
