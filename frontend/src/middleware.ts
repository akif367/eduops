import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Extract token from request headers or cookies. 
    // For standard HTTP Only cookies, use request.cookies.get('token')
    // Since we rely on localStorage primarily in our Zustand setup for MVP, 
    // server-side middleware has limited visibility unless we sync to cookies.
    // We'll do a basic path protection check. 
    // Proper implementation would require a token set in cookies during login.

    const path = request.nextUrl.pathname;

    // Public Paths
    if (path === '/login' || path === '/register' || path.startsWith('/api') || path.startsWith('/_next')) {
        return NextResponse.next();
    }

    // Without a robust cookie-based token, we redirect to login pattern 
    // on client-side components instead of middleware blocking everything. 
    // But let's build the scaffolding for it.

    // const token = request.cookies.get('access_token');
    // if (!token) {
    //   return NextResponse.redirect(new URL('/login', request.url));
    // }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico).*)',
    ],
};
