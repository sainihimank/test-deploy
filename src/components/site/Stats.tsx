const stats = [
  { num: "10K+", label: "Professionals Trained To Excel In Their Career Success" },
  { num: "200+", label: "Sessions Delivered With Unmatched Learning Experiences" },
  { num: "5K+", label: "Active Learners Engaged In Dynamic Courses" },
];

export default function Stats() {
  return (
    <section id="stats" className="px-4 py-10">
      <div className="container mx-auto max-w-5xl text-center">
        <h2 className="text-3xl font-bold md:text-4xl">
          Our <span className="text-primary">Track Record</span>
        </h2>
        <p className="mt-2 text-sm text-primary/80">The Numbers Behind Our Success</p>
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.num}
              className="px-4 py-5"
            >
              <div className="mx-auto flex w-fit items-center justify-center rounded-full bg-primary-soft/40 px-4 py-1 text-sm font-semibold text-primary">{s.num}</div>
              <div className="mt-3 text-[10px] leading-relaxed text-muted-foreground">{s.label}</div>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}
