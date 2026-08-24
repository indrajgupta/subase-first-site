import {
  Brain,
  Robot,
  ChartLineUp,
  CloudCheck,
} from "@phosphor-icons/react/dist/ssr";

const features = [
  {
    icon: Brain,
    title: "AI Workspace",
    description:
      "A smart canvas where your ideas come alive. Draft, organize, and connect concepts with AI assistance in real time.",
    accent: "rgb(var(--color-accent))",
    span: "lg:col-span-2 lg:row-span-1",
    large: true,
  },
  {
    icon: Robot,
    title: "Smart Automation",
    description:
      "Eliminate repetitive tasks by building powerful automations — no code required.",
    accent: "#10b981",
    span: "lg:col-span-1",
    large: false,
  },
  {
    icon: ChartLineUp,
    title: "Productivity Insights",
    description:
      "Understand how you work best with AI-generated reports and trend analysis.",
    accent: "#f59e0b",
    span: "lg:col-span-1",
    large: false,
  },
  {
    icon: CloudCheck,
    title: "Secure Cloud Data",
    description:
      "Your data is encrypted end-to-end and synced across all your devices, always available when you need it.",
    accent: "#8b5cf6",
    span: "lg:col-span-2 lg:row-span-1",
    large: true,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 px-6"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16 max-w-xl">
          <h2
            id="features-heading"
            className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Everything you need to work smarter
          </h2>
          <p className="text-[rgb(var(--color-text-muted))] text-lg leading-relaxed">
            Purpose-built tools that adapt to how you think, not the other way around.
          </p>
        </div>

        {/* Bento grid — 4 cells, varied sizes */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 auto-rows-auto">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className={`relative rounded-2xl p-6 border border-[rgb(var(--color-border))] overflow-hidden group hover:border-white/15 transition-all duration-300 ${feature.span} ${
                  feature.large
                    ? "flex flex-col md:flex-row items-start gap-6"
                    : "flex flex-col"
                }`}
                style={{
                  background:
                    i === 0
                      ? `linear-gradient(135deg, rgb(var(--color-surface)) 60%, ${feature.accent}18)`
                      : i === 3
                      ? `linear-gradient(135deg, rgb(var(--color-surface)) 60%, ${feature.accent}15)`
                      : "rgb(var(--color-surface))",
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 20% 20%, ${feature.accent}12, transparent 70%)`,
                  }}
                />

                <div
                  className="relative flex items-center justify-center w-12 h-12 rounded-xl flex-shrink-0"
                  style={{ background: `${feature.accent}20`, border: `1px solid ${feature.accent}40` }}
                >
                  <Icon size={24} style={{ color: feature.accent }} weight="duotone" />
                </div>

                <div className="relative flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
