import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const session = await auth();
  
  const isAuthPage = request.nextUrl.pathname.startsWith('/login') || 
                     request.nextUrl.pathname.startsWith('/signup');
                     
  const isProtectedRoute = request.nextUrl.pathname.startsWith('/workspace') ||
                            request.nextUrl.pathname.startsWith('/settings') ||
                            request.nextUrl.pathname.startsWith('/api/notes') ||
                            request.nextUrl.pathname.startsWith('/api/settings');

  if (isAuthPage) {
    if (session) {
      return NextResponse.redirect(new URL('/workspace', request.url));
    }
    return null;
  }

  if (isProtectedRoute) {
    if (!session) {
      // API routes get 401, pages get redirect
      if (request.nextUrl.pathname.startsWith('/api/')) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
      }
      let from = request.nextUrl.pathname;
      if (request.nextUrl.search) from += request.nextUrl.search;
      return NextResponse.redirect(
        new URL(`/login?from=${encodeURIComponent(from)}`, request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/workspace/:path*', '/settings/:path*', '/api/notes/:path*', '/api/settings/:path*', '/login', '/signup']
};
