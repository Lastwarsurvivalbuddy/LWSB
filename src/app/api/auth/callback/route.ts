import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get('token_hash');
  const type = searchParams.get('type');
  const code = searchParams.get('code');

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // Password recovery must finish in the browser so the session can set a new password.
  if (type === 'recovery') {
    const dest = new URL('/reset-password', request.url);
    if (code) dest.searchParams.set('code', code);
    if (token_hash) {
      dest.searchParams.set('token_hash', token_hash);
      dest.searchParams.set('type', 'recovery');
    }
    return NextResponse.redirect(dest);
  }

  // Handle PKCE code exchange (newer Supabase flow)
  if (code) {
    await supabase.auth.exchangeCodeForSession(code);
    return NextResponse.redirect(new URL('/loading-redirect', request.url));
  }

  // Handle token hash (older flow)
  if (token_hash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash, type: type as 'email' | 'signup' });
    if (!error) {
      return NextResponse.redirect(new URL('/loading-redirect', request.url));
    }
  }

  // Fallback — send to signin with message
  return NextResponse.redirect(new URL('/signin?message=confirmed', request.url));
}