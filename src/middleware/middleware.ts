// middleware.ts (project root, next to pages/)
import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const hasSession = req.cookies.has("sid");
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/account") && !hasSession) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (pathname === "/login" && hasSession) {
    return NextResponse.redirect(new URL("/account", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*", "/login"],
};