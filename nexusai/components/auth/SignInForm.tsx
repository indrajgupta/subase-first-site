"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/ui/Toast";
import PasswordInput from "@/components/ui/PasswordInput";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import GoogleButton from "./GoogleButton";

/**
 * Sign In form — handles email/password auth via Supabase.
 * Runs entirely client-side so we get immediate validation feedback.
 */
export default function SignInForm() {
  const router = useRouter();
  const { showToast } = useToast();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  function validate(): boolean {
    const errs: typeof errors = {};
    if (!email) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email address.";
    if (!password) errs.password = "Password is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Sign in with Supabase email/password auth
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      // Map Supabase error codes to user-friendly messages
      if (error.message.includes("Invalid login credentials")) {
        showToast("Incorrect email or password. Please try again.", "error");
      } else if (error.message.includes("Email not confirmed")) {
        showToast("Please confirm your email before signing in.", "error");
      } else {
        showToast(error.message || "Sign in failed. Please try again.", "error");
      }
      return;
    }

    // Success — redirect to dashboard
    showToast("Signed in successfully!", "success");
    router.push("/dashboard");
    router.refresh(); // refresh server session
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="signin-email" className="text-sm font-medium text-[rgb(var(--color-text-muted))]">
          Email
        </label>
        <input
          id="signin-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={`w-full px-4 py-3 rounded-xl bg-[rgb(var(--color-surface))] border text-white placeholder:text-[rgb(var(--color-text-subtle))] text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent))] focus:border-transparent ${
            errors.email ? "border-red-500/60" : "border-[rgb(var(--color-border))] hover:border-white/20"
          }`}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "signin-email-error" : undefined}
        />
        {errors.email && (
          <p id="signin-email-error" role="alert" className="text-xs text-red-400">
            {errors.email}
          </p>
        )}
      </div>

      {/* Password */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="signin-password" className="text-sm font-medium text-[rgb(var(--color-text-muted))]">
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-xs text-[rgb(var(--color-accent-light))] hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <PasswordInput
          id="signin-password"
          label=""
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          error={errors.password}
          aria-invalid={!!errors.password}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[rgb(var(--color-accent))] hover:bg-[rgb(var(--color-accent-dark))] text-white font-semibold text-sm transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed mt-1"
      >
        {loading && <LoadingSpinner size={16} />}
        {loading ? "Signing in..." : "Sign In"}
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3 my-1">
        <div className="flex-1 h-px bg-[rgb(var(--color-border))]" />
        <span className="text-xs text-[rgb(var(--color-text-subtle))]">or</span>
        <div className="flex-1 h-px bg-[rgb(var(--color-border))]" />
      </div>

      {/* Google */}
      <GoogleButton />

      {/* Register link */}
      <p className="text-center text-sm text-[rgb(var(--color-text-muted))] mt-1">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-[rgb(var(--color-accent-light))] hover:underline font-medium">
          Register
        </Link>
      </p>
    </form>
  );
}
