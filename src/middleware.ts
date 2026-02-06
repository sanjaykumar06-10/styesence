import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
    // Middleware logic is currently handled client-side via UserContext for simplicity
    // in this MVP to avoid additional dependency overrides.
    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*'],
};
