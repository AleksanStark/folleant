import { getVariantById } from "@/lib/utils";
import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  let guestId = request.cookies.get("guest_id")?.value;

  if (!guestId) {
    guestId = crypto.randomUUID();

    response.cookies.set("guest_id", guestId, { maxAge: 60 * 60 * 24 * 365 });
  }

  const variant = getVariantById(guestId);

  response.cookies.set("ab_variant", variant);
  request.cookies.set("ab_variant", variant);
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
