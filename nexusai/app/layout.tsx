import type { Metadata } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NexusAI — Turn Your Ideas Into Action With AI",
  description:
    "NexusAI helps you organize ideas, automate repetitive tasks, and work smarter with the power of artificial intelligence.",
  keywords: ["AI productivity", "automation", "workspace", "NexusAI"],
  openGraph: {
    title: "NexusAI — Turn Your Ideas Into Action With AI",
    description:
      "Organize ideas, automate tasks, and work smarter with NexusAI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-[family-name:var(--font-outfit)] antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
