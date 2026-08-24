import Link from "next/link";
import { Lightning } from "@phosphor-icons/react/dist/ssr";

export default function Footer() {
  return (
    <footer className="border-t border-[rgb(var(--color-border))] py-12 px-6" role="contentinfo">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[rgb(var(--color-accent))]">
            <Lightning weight="fill" className="text-white" size={14} />
          </span>
          <span className="font-bold text-white">
            Nexus<span className="text-[rgb(var(--color-accent-light))]">AI</span>
          </span>
        </div>

        {/* Copyright */}
        <p className="text-sm text-[rgb(var(--color-text-subtle))] order-last md:order-none">
          &copy; {new Date().getFullYear()} NexusAI. All rights reserved.
        </p>

        {/* Links */}
        <nav className="flex items-center gap-6" aria-label="Footer navigation">
          <Link href="/privacy" className="text-sm text-[rgb(var(--color-text-subtle))] hover:text-white transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="text-sm text-[rgb(var(--color-text-subtle))] hover:text-white transition-colors">
            Terms
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[rgb(var(--color-text-subtle))] hover:text-white transition-colors"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
