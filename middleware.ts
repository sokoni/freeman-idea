import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("pathway_token")?.value;
  const role = request.cookies.get("pathway_role")?.value;
  const { pathname } = request.nextUrl;

  // Protected Route Rules
  const isStudentRoute = pathname.startsWith("/student");
  const isStaffRoute = pathname.startsWith("/staff");
  const isAdminRoute = pathname.startsWith("/admin");

  if (isStudentRoute || isStaffRoute || isAdminRoute) {
    // 1. Unauthenticated -> Redirect to login
    if (!token) {
      const url = new URL("/", request.url);
      url.searchParams.set("error", "authentication_required");
      return NextResponse.redirect(url);
    }

    // 2. Role-Based Access Enforcement
    if (isStudentRoute && role !== "student" && role !== "platform_admin") {
      const url = new URL("/", request.url);
      url.searchParams.set("error", "unauthorized_role");
      return NextResponse.redirect(url);
    }

    if (isStaffRoute && role !== "staff" && role !== "institution_admin" && role !== "platform_admin") {
      const url = new URL("/", request.url);
      url.searchParams.set("error", "unauthorized_role");
      return NextResponse.redirect(url);
    }

    if (isAdminRoute && role !== "institution_admin" && role !== "platform_admin") {
      const url = new URL("/", request.url);
      url.searchParams.set("error", "unauthorized_role");
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/student/:path*", "/staff/:path*", "/admin/:path*"],
};
