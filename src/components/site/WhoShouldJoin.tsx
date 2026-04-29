import { Monitor, Laptop, Sparkles, Building2 } from "lucide-react";

const roles = [
  { icon: Monitor, title: "Tech Professionals", desc: "Advance your skills with modern stacks and frameworks." },
  { icon: Laptop, title: "Non-Tech Professionals", desc: "Bridge the digital gap with focused upskilling tracks." },
  { icon: Sparkles, title: "Emerging Professionals", desc: "Build a strong foundation for a thriving career." },
  { icon: Building2, title: "Senior Professionals", desc: "Sharpen leadership and strategic-thinking skills." },
];

export default function WhoShouldJoin() {
  return (
    <section className="px-4 py-10">
      <div className="container mx-auto max-w-5xl">
        <div className="grid items-center gap-6 rounded-md bg-primary p-6 text-primary-foreground shadow-[var(--shadow-elevated)] md:grid-cols-3">
          <div className="md:col-span-1">
            <p className="text-sm opacity-80">Who Should Join?</p>
            <h2 className="mt-1 text-2xl font-bold md:text-3xl">Strategic Skill Enhancement</h2>
            <img src="imagehuman.png" alt="" className="mt-2 w-40" />
          </div>
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
            {roles.map((r) => (
              <div key={r.title} className="flex gap-4">
                <div className="w-11 h-11 rounded-md bg-white/15 flex items-center justify-center shrink-0">
                  <r.icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">{r.title}</h3>
                  <p className="text-sm opacity-85 mt-1 leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
