import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * OAuth callback handler.
 *
 * After the user authorizes with Google, they are redirected here with a
 * `code` query parameter. We exchange that code for a Supabase session,
 * then redirect them to the dashboard (or wherever they were going).
 *
 * URL example: /auth/callback?code=xxx&next=/dashboard
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Session created — redirect to the intended page
      const forwardedHost = request.headers.get("x-forwarded-host");
      const isLocalEnv = process.env.NODE_ENV === "development";

      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${next}`);
      } else if (forwardedHost) {
        // On Vercel the protocol is always https
        return NextResponse.redirect(`https://${forwardedHost}${next}`);
      } else {
        return NextResponse.redirect(`${origin}${next}`);
      }
    }
  }

  // Error — redirect back to sign-in with an error message
  console.error("OAuth callback error: missing code or session exchange failed");
  return NextResponse.redirect(`${origin}/sign-in?error=oauth_failed`);
}
