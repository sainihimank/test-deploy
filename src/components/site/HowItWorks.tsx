import { LineChart, MonitorPlay, Presentation } from "lucide-react";

const steps = [
  {
    n: "1",
    title: "Skill Gap Analysis",
    desc: "Assess team skill gaps and developmental needs.",
    icon: LineChart,
  },
  {
    n: "2",
    title: "Customized Training Plan",
    desc: "Create a tailored roadmap addressing organizational goals.",
    icon: Presentation,
  },
  {
    n: "3",
    title: "Flexible Program Delivery",
    desc: "Deliver adaptable programs aligned with industry and organizational needs.",
    icon: MonitorPlay,
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-background px-4 py-16">
      <div className="container mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
          How We <span className="text-primary">Deliver Results</span> That Matter?
        </h2>
        <p className="mt-3 text-base text-foreground/85 md:text-[22px]">
          A Structured Three-Step Approach to <span className="text-primary">Skill Development</span>
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              {i < steps.length - 1 && (
                <span className="absolute -right-[15px] top-1/2 hidden h-28 w-[10px] -translate-y-1/2 rounded-full bg-primary md:block" />
              )}

              <article className="relative h-full rounded-2xl border border-primary/35 bg-[#dce3ee] px-6 pb-8 pt-10 shadow-[var(--shadow-card)]">
                <span className="absolute left-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary/50 bg-white text-lg font-bold leading-none text-foreground">
                  {s.n}
                </span>

                <div className="mx-auto flex h-[88px] w-[88px] items-center justify-center rounded-full bg-primary text-white shadow-[0_8px_14px_rgba(37,99,235,0.22)]">
                  <s.icon size={34} strokeWidth={2.1} />
                </div>

                <h3 className="mt-6 text-2xl font-bold tracking-tight text-foreground">{s.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-foreground/80 md:text-[16px]">{s.desc}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
