import { NextResponse, type NextRequest } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000/api";

function getDashboardPath(role?: string) {
  const map: Record<string, string> = {
    VENDOR: "/dashboard/vendor",
    DELIVERY_PARTNER: "/dashboard/delivery",
    ADMIN: "/dashboard/admin",
    SUPER_ADMIN: "/dashboard/super-admin",
    CUSTOMER: "/dashboard/customer",
  };
  return map[role || ""] || "/dashboard/customer";
}

export default async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Skip middleware for static assets and public files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/public") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Call the server's auth/me endpoint to get the session
  let session = null;
  try {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: {
        cookie: request.headers.get("cookie") || "",
      },
    });
    session = res.ok ? await res.json() : null;
  } catch (error) {
    console.error("Middleware Auth Error:", error);
  }

  // 1. If not logged in and trying to access protected routes, redirect to login
  if (!session) {
    const isDashboard = pathname.startsWith("/dashboard");
    const isProfile = pathname.startsWith("/profile");
    const isCheckout = pathname.startsWith("/checkout");
    const isProductDetail = pathname.startsWith("/shop/") && pathname !== "/shop";

    if (isDashboard || isProfile || isCheckout || isProductDetail) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.next();
  }

  const role = (session?.role || session?.user?.role) as string | undefined;

  // 2. Logged-in non-customer users go to dashboard by default.
  // Allow explicit home access via ?view=home so they can still visit the store.
  if (pathname === "/" && role && role !== "CUSTOMER" && searchParams.get("view") !== "home") {
    return NextResponse.redirect(new URL(getDashboardPath(role), request.url));
  }

  // 3. Role-based protection for dashboards
  if (pathname.startsWith("/dashboard/admin") || pathname.startsWith("/dashboard/super-admin")) {
    if (role !== "ADMIN" && role !== "SUPER_ADMIN") {
      return NextResponse.redirect(new URL(getDashboardPath(role), request.url));
    }
  }

  if (pathname.startsWith("/dashboard/vendor")) {
    if (role !== "VENDOR") {
      return NextResponse.redirect(new URL(getDashboardPath(role), request.url));
    }
  }

  if (pathname.startsWith("/dashboard/delivery")) {
    if (role !== "DELIVERY_PARTNER") {
      return NextResponse.redirect(new URL(getDashboardPath(role), request.url));
    }
  }

  // If a non-customer lands on the customer dashboard, send them to their own.
  if (pathname.startsWith("/dashboard/customer") && role && role !== "CUSTOMER") {
    return NextResponse.redirect(new URL(getDashboardPath(role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/profile/:path*", "/checkout/:path*", "/shop/:path*"],
};
