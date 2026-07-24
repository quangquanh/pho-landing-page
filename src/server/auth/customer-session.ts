import { cookies } from "next/headers";
import { prisma } from "@/src/server/db/prisma";
import { createOpaqueToken, hashToken } from "@/src/server/security/password";

export const CUSTOMER_SESSION_COOKIE = "dau_customer_session";
const SESSION_DAYS = 30;

export async function createCustomerSession(userId: number, userAgent = "") {
  const token = createOpaqueToken();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await prisma.customerSession.create({
    data: {
      tokenHash: hashToken(token),
      userId,
      expiresAt,
      userAgent: userAgent.slice(0, 500),
    },
  });
  return { token, expiresAt };
}

export function customerSessionCookie(token: string, expires: Date) {
  return {
    name: CUSTOMER_SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  };
}

export async function getCustomerFromToken(token?: string | null) {
  if (!token) return null;
  const session = await prisma.customerSession.findUnique({
    where: { tokenHash: hashToken(token) },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          fullName: true,
          phone: true,
          role: true,
          active: true,
          createdAt: true,
        },
      },
    },
  });
  if (!session || session.expiresAt <= new Date() || !session.user.active) {
    if (session) {
      await prisma.customerSession.delete({ where: { id: session.id } }).catch(() => undefined);
    }
    return null;
  }
  return session.user;
}

export async function getCurrentCustomer() {
  const cookieStore = await cookies();
  return getCustomerFromToken(cookieStore.get(CUSTOMER_SESSION_COOKIE)?.value);
}

export function customerTokenFromRequest(request: Request) {
  const cookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${CUSTOMER_SESSION_COOKIE}=`));
  return cookie ? decodeURIComponent(cookie.slice(CUSTOMER_SESSION_COOKIE.length + 1)) : null;
}

export async function getCustomerFromRequest(request: Request) {
  return getCustomerFromToken(customerTokenFromRequest(request));
}

export async function revokeCustomerSession(token?: string | null) {
  if (!token) return;
  await prisma.customerSession.deleteMany({ where: { tokenHash: hashToken(token) } });
}
