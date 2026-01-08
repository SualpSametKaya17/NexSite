// RBAC Middleware
import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Admin-only routes
    if (path.startsWith('/admin')) {
      if (token?.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/login', req.url));
      }
    }

    // Portal routes (KDK and OWNER)
    if (path.startsWith('/portal')) {
      if (token?.role !== 'KDK' && token?.role !== 'OWNER') {
        return NextResponse.redirect(new URL('/login', req.url));
      }
    }

    // Reservation routes (all authenticated users)
    if (path.startsWith('/reservation')) {
      if (!token) {
        return NextResponse.redirect(new URL('/login', req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ['/admin/:path*', '/portal/:path*', '/reservation/:path*'],
};
