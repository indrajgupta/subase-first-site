import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "@phosphor-icons/react/dist/ssr";

export default function Hero() {
  return (
    <section
      className="relative min-h-[100dvh] flex items-center bg-grid overflow-hidden"
      aria-label="Hero"
    >
      {/* Radial glow background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgb(var(--color-accent)) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, rgb(var(--color-accent-light)) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — content */}
          <div className="flex flex-col gap-6 animate-fade-up">
            {/* Eyebrow pill */}
            <span className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full text-xs font-medium tracking-wide border border-[rgb(var(--color-accent)/0.4)] text-[rgb(var(--color-accent-light))] bg-[rgb(var(--color-accent)/0.08)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--color-accent-light))] animate-pulse" />
              AI-Powered Productivity
            </span>

            {/* Headline */}
            <h1 className="text-display text-gradient leading-[1.05]">
              Turn Your Ideas Into Action With AI
            </h1>

            {/* Subtext — max 20 words */}
            <p className="text-hero-sub">
              NexusAI helps you organize ideas, automate repetitive tasks, and work smarter — so you can focus on what matters most.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[rgb(var(--color-accent))] hover:bg-[rgb(var(--color-accent-dark))] text-white font-semibold text-sm transition-all duration-200 active:scale-95 glow-accent"
              >
                Get Started
                <ArrowRight size={16} weight="bold" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))] hover:text-white hover:border-white/20 font-medium text-sm transition-all duration-200 active:scale-95"
              >
                <Play size={14} weight="fill" />
                Explore Features
              </a>
            </div>

            <p className="text-xs text-[rgb(var(--color-text-subtle))]">
              Free to start. No credit card required.
            </p>
          </div>

          {/* Right — AI visual */}
          <div className="relative flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: "150ms" }}>
            <div className="relative w-full max-w-[580px] rounded-2xl overflow-hidden border border-[rgb(var(--color-border))] shadow-2xl" style={{ boxShadow: "0 0 60px -12px rgb(var(--color-accent) / 0.35)" }}>
              <Image
                src="/hero-dashboard.jpg"
                alt="NexusAI productivity dashboard showing AI workspace, automation, and insights panels"
                width={1200}
                height={800}
                className="w-full h-auto"
                priority
              />
              <div
                className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgb(var(--color-surface)), transparent)" }}
              />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-4 -left-4 glass rounded-xl p-3 animate-fade-up hidden lg:block" style={{ animationDelay: "400ms" }}>
              <p className="text-[10px] text-[rgb(var(--color-text-subtle))] uppercase tracking-wide">Tasks automated</p>
              <p className="text-xl font-bold text-white mt-0.5">2,847</p>
              <p className="text-xs text-emerald-400 mt-0.5">+18% this week</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
