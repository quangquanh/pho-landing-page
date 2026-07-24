import { NextResponse } from "next/server";
import {
  CUSTOMER_SESSION_COOKIE,
  customerTokenFromRequest,
  revokeCustomerSession,
} from "@/src/server/auth/customer-session";

export const runtime = "nodejs";

export async function POST(request: Request) {
  await revokeCustomerSession(customerTokenFromRequest(request));
  const response = NextResponse.json({ data: { authenticated: false } });
  response.cookies.set({
    name: CUSTOMER_SESSION_COOKIE,
    value: "",
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    expires: new Date(0),
  });
  return response;
}
