"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { List, X, Lightning } from "@phosphor-icons/react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-nav" : "bg-transparent"
        }`}
        style={{ height: "64px" }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="NexusAI Home"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[rgb(var(--color-accent))] glow-accent">
              <Lightning weight="fill" className="text-white" size={18} />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              Nexus<span className="text-[rgb(var(--color-accent-light))]">AI</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-[rgb(var(--color-text-muted))] hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/sign-in"
              className="text-sm text-[rgb(var(--color-text-muted))] hover:text-white transition-colors duration-200 px-4 py-2 rounded-lg hover:bg-white/5"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="text-sm font-medium bg-[rgb(var(--color-accent))] hover:bg-[rgb(var(--color-accent-dark))] text-white px-4 py-2 rounded-lg transition-all duration-200 active:scale-95"
            >
              Register
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-[rgb(var(--color-text-muted))] hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 glass-nav pt-16 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col gap-1 p-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-lg text-[rgb(var(--color-text-muted))] hover:text-white transition-colors duration-200 py-3 border-b border-[rgb(var(--color-border))]"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 mt-6">
              <Link
                href="/sign-in"
                onClick={() => setMobileOpen(false)}
                className="text-center py-3 rounded-xl border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))] hover:text-white hover:border-white/20 transition-all duration-200"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="text-center py-3 rounded-xl bg-[rgb(var(--color-accent))] hover:bg-[rgb(var(--color-accent-dark))] text-white font-medium transition-all duration-200"
              >
                Register
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
