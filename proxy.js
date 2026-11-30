import { NextResponse } from "next/server";
import { verifyAdminToken } from "@/lib/config/auth";

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  // Allow the login page without authentication.
  if (pathname === "/admin/login" || pathname === "/admin/register") {
    return NextResponse.next();
  }

  const token = request.cookies.get("admin_token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const admin = await verifyAdminToken(token);

  if (!admin) {
    const response = NextResponse.redirect(
      new URL("/admin/login", request.url),
    );

    response.cookies.delete("admin_token");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
