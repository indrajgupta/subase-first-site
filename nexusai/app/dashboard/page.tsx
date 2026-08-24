import { createClient } from "@/lib/supabase/server";
import { formatDate, getProviderLabel } from "@/lib/utils";
import Link from "next/link";
import { Lightning, Brain, Robot, ChartLineUp, SignOut } from "@phosphor-icons/react/dist/ssr";
import LogoutButton from "@/components/dashboard/LogoutButton";

/**
 * Protected dashboard page.
 * Greets the user by name and shows account info + placeholder AI productivity cards.
 */
export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // user is guaranteed to exist (layout guard + middleware)
  const fullName = user?.user_metadata?.full_name ?? user?.email?.split("@")[0] ?? "there";
  const email = user?.email ?? "";
  const provider = getProviderLabel(user?.app_metadata?.provider);
  const createdAt = formatDate(user?.created_at);

  const productivityCards = [
    {
      icon: Brain,
      title: "AI Workspace",
      description: "Your intelligent writing and ideation canvas is ready.",
      badge: "Active",
      badgeColor: "emerald",
    },
    {
      icon: Robot,
      title: "Smart Automation",
      description: "No automations set up yet. Create your first workflow.",
      badge: "0 active",
      badgeColor: "zinc",
    },
    {
      icon: ChartLineUp,
      title: "Productivity Insights",
      description: "Start working to generate your first insight report.",
      badge: "Pending data",
      badgeColor: "amber",
    },
  ];

  return (
    <div className="min-h-[100dvh] bg-[rgb(var(--color-bg))]">
      {/* Dashboard navbar */}
      <header className="glass-nav sticky top-0 z-40" style={{ height: "64px" }}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="NexusAI home">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[rgb(var(--color-accent))]">
              <Lightning weight="fill" className="text-white" size={16} />
            </span>
            <span className="font-bold text-white">
              Nexus<span className="text-[rgb(var(--color-accent-light))]">AI</span>
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-sm text-[rgb(var(--color-text-muted))]">
              {email}
            </span>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome section */}
        <div className="mb-10 animate-fade-up">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-1">
            Welcome, {fullName} 👋
          </h1>
          <p className="text-[rgb(var(--color-text-muted))]">
            Here&apos;s your NexusAI workspace overview.
          </p>
        </div>

        {/* User info card */}
        <section
          className="glass rounded-2xl p-6 mb-8 animate-fade-up"
          aria-labelledby="account-heading"
          style={{ animationDelay: "80ms" }}
        >
          <h2 id="account-heading" className="text-sm font-semibold text-[rgb(var(--color-text-subtle))] uppercase tracking-wide mb-4">
            Account Details
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <dt className="text-xs text-[rgb(var(--color-text-subtle))] mb-1">Email</dt>
              <dd className="text-sm text-white font-medium break-all">{email}</dd>
            </div>
            <div>
              <dt className="text-xs text-[rgb(var(--color-text-subtle))] mb-1">Sign-in method</dt>
              <dd className="text-sm text-white font-medium">{provider}</dd>
            </div>
            <div>
              <dt className="text-xs text-[rgb(var(--color-text-subtle))] mb-1">Member since</dt>
              <dd className="text-sm text-white font-medium">{createdAt}</dd>
            </div>
          </dl>
        </section>

        {/* Productivity cards */}
        <section aria-labelledby="workspace-heading">
          <h2 id="workspace-heading" className="text-lg font-semibold text-white mb-4 animate-fade-up" style={{ animationDelay: "120ms" }}>
            Your Workspace
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {productivityCards.map((card, i) => {
              const Icon = card.icon;
              const badgeBg =
                card.badgeColor === "emerald"
                  ? "bg-emerald-500/15 text-emerald-400"
                  : card.badgeColor === "amber"
                  ? "bg-amber-500/15 text-amber-400"
                  : "bg-zinc-700/50 text-zinc-400";

              return (
                <article
                  key={card.title}
                  className="glass rounded-2xl p-6 flex flex-col gap-4 hover:border-white/15 transition-colors animate-fade-up"
                  style={{ animationDelay: `${(i + 2) * 60}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: "rgb(var(--color-accent) / 0.15)" }}
                    >
                      <Icon size={20} weight="duotone" className="text-[rgb(var(--color-accent-light))]" />
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeBg}`}>
                      {card.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{card.title}</h3>
                    <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
