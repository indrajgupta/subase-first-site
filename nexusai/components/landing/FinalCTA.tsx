import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export default function FinalCTA() {
  return (
    <section
      id="about"
      className="py-24 px-6 border-t border-[rgb(var(--color-border))]"
      aria-labelledby="cta-heading"
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Glowing background accent */}
        <div className="relative">
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="w-[500px] h-[300px] rounded-full opacity-20"
              style={{
                background: "radial-gradient(circle, rgb(var(--color-accent)), transparent 70%)",
                filter: "blur(60px)",
              }}
            />
          </div>

          <div className="relative flex flex-col items-center gap-6">
            <h2
              id="cta-heading"
              className="text-4xl md:text-5xl font-bold tracking-tight text-gradient leading-tight"
            >
              Ready to work smarter?
            </h2>
            <p className="text-lg text-[rgb(var(--color-text-muted))] max-w-lg leading-relaxed">
              Join thousands of professionals who use NexusAI to think clearly, automate confidently, and achieve more every day.
            </p>

            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[rgb(var(--color-accent))] hover:bg-[rgb(var(--color-accent-dark))] text-white font-semibold text-base transition-all duration-200 active:scale-95 mt-2"
              style={{ boxShadow: "0 0 40px -8px rgb(var(--color-accent) / 0.6)" }}
            >
              Start for Free
              <ArrowRight size={18} weight="bold" />
            </Link>

            <p className="text-xs text-[rgb(var(--color-text-subtle))]">
              No credit card required. Cancel anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
