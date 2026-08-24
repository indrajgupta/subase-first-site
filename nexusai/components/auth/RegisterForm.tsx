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
 * Register form — creates a new user account using Supabase Auth.
 *
 * Steps:
 * 1. Client-side validation (name, email, password match, strength)
 * 2. supabase.auth.signUp() — stores full_name in user_metadata
 * 3. If email confirmation is ON → show "check your email" message
 * 4. If email confirmation is OFF → redirect to dashboard
 */
export default function RegisterForm() {
  const router = useRouter();
  const { showToast } = useToast();
  const supabase = createClient();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  function set(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function validate(): boolean {
    const errs: Partial<typeof form> = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email.";
    if (!form.password) errs.password = "Password is required.";
    else if (form.password.length < 8) errs.password = "Password must be at least 8 characters.";
    if (!form.confirmPassword) errs.confirmPassword = "Please confirm your password.";
    else if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Create user — full_name is stored in user_metadata (accessible as user.user_metadata.full_name)
    // The profiles table trigger picks it up automatically via raw_user_meta_data->>'full_name'
    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          full_name: form.name.trim(),
        },
        // Where Supabase will redirect after email confirmation
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
      },
    });
    setLoading(false);

    if (error) {
      if (error.message.includes("already registered") || error.message.includes("User already registered")) {
        showToast("An account with this email already exists. Try signing in.", "error");
      } else if (error.message.includes("Password should")) {
        showToast("Password is too weak. Use at least 8 characters.", "error");
      } else {
        showToast(error.message || "Registration failed. Please try again.", "error");
      }
      return;
    }

    // If identities is empty, the email is already registered (Supabase behaviour)
    if (data.user && data.user.identities?.length === 0) {
      showToast("An account with this email already exists.", "error");
      return;
    }

    // Email confirmation required (session will be null)
    if (!data.session) {
      setEmailSent(true);
      return;
    }

    // No email confirmation needed — session created immediately
    showToast(`Welcome to NexusAI, ${form.name}!`, "success");
    router.push("/dashboard");
    router.refresh();
  }

  // Email confirmation pending state
  if (emailSent) {
    return (
      <div className="text-center flex flex-col gap-4 py-4">
        <div className="w-16 h-16 rounded-full bg-[rgb(var(--color-accent)/0.15)] flex items-center justify-center mx-auto text-3xl">
          📬
        </div>
        <h2 className="text-xl font-semibold text-white">Check your email</h2>
        <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed max-w-sm mx-auto">
          We sent a confirmation link to <strong className="text-white">{form.email}</strong>. Click
          it to activate your account and get started.
        </p>
        <p className="text-xs text-[rgb(var(--color-text-subtle))]">
          Didn&apos;t receive it? Check your spam folder.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {/* Full Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="reg-name" className="text-sm font-medium text-[rgb(var(--color-text-muted))]">
          Full Name
        </label>
        <input
          id="reg-name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={set("name")}
          placeholder="Jane Doe"
          className={`w-full px-4 py-3 rounded-xl bg-[rgb(var(--color-surface))] border text-white placeholder:text-[rgb(var(--color-text-subtle))] text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent))] focus:border-transparent ${
            errors.name ? "border-red-500/60" : "border-[rgb(var(--color-border))] hover:border-white/20"
          }`}
          aria-invalid={!!errors.name}
        />
        {errors.name && <p role="alert" className="text-xs text-red-400">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="reg-email" className="text-sm font-medium text-[rgb(var(--color-text-muted))]">
          Email
        </label>
        <input
          id="reg-email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={set("email")}
          placeholder="you@example.com"
          className={`w-full px-4 py-3 rounded-xl bg-[rgb(var(--color-surface))] border text-white placeholder:text-[rgb(var(--color-text-subtle))] text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent))] focus:border-transparent ${
            errors.email ? "border-red-500/60" : "border-[rgb(var(--color-border))] hover:border-white/20"
          }`}
          aria-invalid={!!errors.email}
        />
        {errors.email && <p role="alert" className="text-xs text-red-400">{errors.email}</p>}
      </div>

      {/* Password */}
      <PasswordInput
        id="reg-password"
        label="Password"
        name="password"
        value={form.password}
        onChange={set("password")}
        placeholder="At least 8 characters"
        error={errors.password}
        aria-label="new"
      />

      {/* Confirm Password */}
      <PasswordInput
        id="reg-confirm"
        label="Confirm Password"
        name="confirmPassword"
        value={form.confirmPassword}
        onChange={set("confirmPassword")}
        placeholder="Repeat your password"
        error={errors.confirmPassword}
      />

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[rgb(var(--color-accent))] hover:bg-[rgb(var(--color-accent-dark))] text-white font-semibold text-sm transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed mt-1"
      >
        {loading && <LoadingSpinner size={16} />}
        {loading ? "Creating account..." : "Create Account"}
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3 my-1">
        <div className="flex-1 h-px bg-[rgb(var(--color-border))]" />
        <span className="text-xs text-[rgb(var(--color-text-subtle))]">or</span>
        <div className="flex-1 h-px bg-[rgb(var(--color-border))]" />
      </div>

      {/* Google */}
      <GoogleButton />

      {/* Sign in link */}
      <p className="text-center text-sm text-[rgb(var(--color-text-muted))] mt-1">
        Already have an account?{" "}
        <Link href="/sign-in" className="text-[rgb(var(--color-accent-light))] hover:underline font-medium">
          Sign In
        </Link>
      </p>
    </form>
  );
}
