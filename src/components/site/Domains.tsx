import { Lightbulb, Brain, Users, BarChart3, Settings, Globe, Smartphone } from "lucide-react";

const domains = [
  { icon: Lightbulb, title: "Product & Innovation Hub" },
  { icon: Brain, title: "Gen-AI Mastery" },
  { icon: Users, title: "Leadership Function" },
  { icon: BarChart3, title: "Tech & Data Insights" },
  { icon: Settings, title: "Operations Excellence" },
  { icon: Globe, title: "Digital Enterprise" },
  { icon: Smartphone, title: "Fintech Innovation Lab" },
];

export default function Domains() {
  return (
    <section className="bg-section-alt px-4 py-10">
      <div className="container mx-auto max-w-5xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Our Domain <span className="text-primary">Expertise</span>
        </h2>
        <p className="mt-2 text-sm text-primary/80">Specialized Programs Designed To Fuel Innovation</p>

        <div className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2 md:grid-cols-3">
          {domains.map((d) => (
            <div
              key={d.title}
              className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card px-4 py-4 shadow-[var(--shadow-soft)] transition-colors hover:border-primary/40"
            >
              <d.icon className="text-primary" size={18} />
              <span className="text-xs font-medium text-foreground">{d.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
