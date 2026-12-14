import { NextRequest, NextResponse } from 'next/server';

const ADMIN_GATE_COOKIE = 'aij_admin_gate';
const ADMIN_SESSION_COOKIE = 'aij_admin_session';
const BACKEND_TOKEN_COOKIE = 'aij_admin_token';

function applySecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const accessKey = process.env.ADMIN_ACCESS_KEY;

  // 1. Optional Secret Access Key Gate for /admin URL protection
  if (accessKey) {
    const providedKey = searchParams.get('key');
    const gateCookie = request.cookies.get(ADMIN_GATE_COOKIE)?.value;

    if (providedKey === accessKey) {
      const cleanUrl = request.nextUrl.clone();
      cleanUrl.searchParams.delete('key');
      const res = NextResponse.redirect(cleanUrl);
      res.cookies.set(ADMIN_GATE_COOKIE, accessKey, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/admin',
        maxAge: 60 * 60 * 24 * 7,
      });
      return applySecurityHeaders(res);
    }

    if (gateCookie !== accessKey) {
      return applySecurityHeaders(new NextResponse('Not Found', { status: 404 }));
    }
  }

  // 2. Server-side Auth Guard for /admin/* (excluding /admin/login)
  if (pathname !== '/admin/login') {
    const hasSession =
      request.cookies.get(ADMIN_SESSION_COOKIE)?.value === '1' ||
      Boolean(request.cookies.get(BACKEND_TOKEN_COOKIE)?.value);

    if (!hasSession) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/admin/login';
      loginUrl.search = '';
      return applySecurityHeaders(NextResponse.redirect(loginUrl));
    }
  }

  return applySecurityHeaders(NextResponse.next());
}

export const config = {
  matcher: ['/admin/:path*'],
};

