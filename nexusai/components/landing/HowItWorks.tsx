import { UserCirclePlus, PlugsConnected, Sparkle } from "@phosphor-icons/react/dist/ssr";

const steps = [
  {
    number: "01",
    icon: UserCirclePlus,
    title: "Create your account",
    description: "Sign up in seconds using your email or Google account. No credit card needed.",
  },
  {
    number: "02",
    icon: PlugsConnected,
    title: "Connect your workspace",
    description: "Import your existing tools, notes, and projects. NexusAI learns your workflow.",
  },
  {
    number: "03",
    icon: Sparkle,
    title: "Start using AI-powered tools",
    description: "Automate tasks, generate insights, and collaborate smarter from day one.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-24 px-6 border-t border-[rgb(var(--color-border))]"
      aria-labelledby="how-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h2
            id="how-heading"
            className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Get started in three steps
          </h2>
          <p className="text-[rgb(var(--color-text-muted))] text-lg">
            From zero to productive in under five minutes.
          </p>
        </div>

        {/* Steps — horizontal desktop, vertical mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative">
          {/* Connecting line (desktop) */}
          <div
            className="absolute top-10 left-[16.66%] right-[16.66%] h-px hidden md:block"
            style={{ background: "linear-gradient(90deg, transparent, rgb(var(--color-border)), rgb(var(--color-border)), transparent)" }}
            aria-hidden="true"
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative flex flex-col items-center text-center px-6 pb-12 md:pb-0">
                {/* Vertical connector (mobile) */}
                {i < steps.length - 1 && (
                  <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-12 md:hidden"
                    style={{ background: "linear-gradient(to bottom, rgb(var(--color-border)), transparent)" }}
                    aria-hidden="true"
                  />
                )}

                {/* Icon circle */}
                <div className="relative z-10 flex flex-col items-center gap-4 mb-6">
                  <div className="relative">
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center border border-[rgb(var(--color-border))]"
                      style={{ background: "rgb(var(--color-surface))" }}
                    >
                      <Icon size={32} weight="duotone" className="text-[rgb(var(--color-accent-light))]" />
                    </div>
                    {/* Step number badge */}
                    <span
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                      style={{ background: "rgb(var(--color-accent))" }}
                    >
                      {i + 1}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed max-w-[220px]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
