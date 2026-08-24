"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/ui/Toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

/**
 * Forgot Password form.
 * Sends a password-reset email via Supabase Auth.
 * The link in that email will redirect to /auth/confirm?type=recovery
 */
export default function ForgotPasswordForm() {
  const { showToast } = useToast();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [emailError, setEmailError] = useState("");

  function validate(): boolean {
    if (!email) { setEmailError("Email is required."); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setEmailError("Enter a valid email address."); return false; }
    setEmailError("");
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Supabase sends a magic link to the user's email.
    // The redirectTo URL is where they land after clicking the link.
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/confirm?next=/dashboard`,
    });
    setLoading(false);

    if (error) {
      showToast(error.message || "Failed to send reset email. Try again.", "error");
      return;
    }

    setSent(true);
  }

  if (sent) {
    return (
      <div className="text-center flex flex-col gap-4 py-4">
        <div className="w-16 h-16 rounded-full bg-[rgb(var(--color-accent)/0.15)] flex items-center justify-center mx-auto text-3xl">
          ✉️
        </div>
        <h2 className="text-xl font-semibold text-white">Check your inbox</h2>
        <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed max-w-sm mx-auto">
          We&apos;ve sent a password reset link to{" "}
          <strong className="text-white">{email}</strong>. Follow the link in the email to set a new
          password.
        </p>
        <p className="text-xs text-[rgb(var(--color-text-subtle))]">
          Didn&apos;t receive it? Check spam or{" "}
          <button
            onClick={() => { setSent(false); setEmail(""); }}
            className="text-[rgb(var(--color-accent-light))] hover:underline"
          >
            try again
          </button>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed">
        Enter your account email and we&apos;ll send you a link to reset your password.
      </p>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="forgot-email" className="text-sm font-medium text-[rgb(var(--color-text-muted))]">
          Email
        </label>
        <input
          id="forgot-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={`w-full px-4 py-3 rounded-xl bg-[rgb(var(--color-surface))] border text-white placeholder:text-[rgb(var(--color-text-subtle))] text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent))] focus:border-transparent ${
            emailError ? "border-red-500/60" : "border-[rgb(var(--color-border))] hover:border-white/20"
          }`}
          aria-invalid={!!emailError}
          aria-describedby={emailError ? "forgot-email-error" : undefined}
        />
        {emailError && (
          <p id="forgot-email-error" role="alert" className="text-xs text-red-400">
            {emailError}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[rgb(var(--color-accent))] hover:bg-[rgb(var(--color-accent-dark))] text-white font-semibold text-sm transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading && <LoadingSpinner size={16} />}
        {loading ? "Sending..." : "Send Reset Link"}
      </button>

      {/* Back to sign in */}
      <p className="text-center text-sm text-[rgb(var(--color-text-muted))]">
        Remember your password?{" "}
        <Link href="/sign-in" className="text-[rgb(var(--color-accent-light))] hover:underline font-medium">
          Sign In
        </Link>
      </p>
    </form>
  );
}
