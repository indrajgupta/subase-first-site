import type { Metadata } from "next";
import Link from "next/link";
import { Lightning } from "@phosphor-icons/react/dist/ssr";
import SignInForm from "@/components/auth/SignInForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign In — NexusAI",
  description: "Sign in to your NexusAI account.",
};

export default function SignInPage() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-4 py-12 bg-[rgb(var(--color-bg))] bg-grid">
      {/* Glow */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[400px] rounded-full opacity-15"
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
          <h1 className="text-2xl font-bold text-white mb-1">Welcome back</h1>
          <p className="text-sm text-[rgb(var(--color-text-muted))] mb-6">
            Sign in to continue to NexusAI
          </p>
          <SignInForm />
        </div>
      </div>
    </div>
  );
}
