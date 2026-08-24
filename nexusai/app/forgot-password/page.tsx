import type { Metadata } from "next";
import Link from "next/link";
import { Lightning } from "@phosphor-icons/react/dist/ssr";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Forgot Password — NexusAI",
  description: "Reset your NexusAI account password.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-4 py-12 bg-[rgb(var(--color-bg))] bg-grid">
      {/* Glow */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[300px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, rgb(var(--color-accent)), transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 justify-center mb-8" aria-label="Back to NexusAI home">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[rgb(var(--color-accent))]">
            <Lightning weight="fill" className="text-white" size={20} />
          </span>
          <span className="text-xl font-bold text-white">
            Nexus<span className="text-[rgb(var(--color-accent-light))]">AI</span>
          </span>
        </Link>

        {/* Card */}
        <div className="glass rounded-2xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-white mb-1">Reset password</h1>
          <p className="text-sm text-[rgb(var(--color-text-muted))] mb-6">
            We&apos;ll send you a link to reset your password
          </p>
          <ForgotPasswordForm />
        </div>
      </div>
    </div>
  );
}
