import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Email confirmation / password reset handler.
 *
 * Supabase email links include a token_hash and type parameter.
 * We verify the OTP here to create a session, then redirect appropriately.
 *
 * Types handled:
 * - "signup"   → new user confirmed their email
 * - "recovery" → user clicked a password reset link
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as "signup" | "recovery" | null;
  const next = searchParams.get("next") ?? "/dashboard";

  if (token_hash && type) {
    const supabase = await createClient();

    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash,
    });

    if (!error) {
      if (type === "recovery") {
        // After password reset verification — show a page to update their password
        // For simplicity we redirect to dashboard (Supabase session is active)
        return NextResponse.redirect(`${origin}/dashboard`);
      }
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  console.error("Email confirm error: missing token_hash or verification failed");
  return NextResponse.redirect(`${origin}/sign-in?error=confirm_failed`);
}
