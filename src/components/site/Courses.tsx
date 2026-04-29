const courses = [
  { title: "Program Specific", desc: "Certificate, Executive, Post Graduate Certificate" ,img:"" },
  { title: "Industry Specific", desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing" },
  { title: "Topic Specific", desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud" },
  { title: "Level Specific", desc: "Senior Leadership, Mid-Career Professionals, Freshers" },
];

export default function Courses() {
  return (
    <section className="px-4 py-10">
      <div className="container mx-auto max-w-6xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Tailored Course <span className="text-primary">Segmentation</span>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Explore <span className="text-primary">Custom-Fit Courses</span> Designed To Address Every Professional Focus
        </p>

        <div className="mx-auto mt-8 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((c) => (
            <div key={c.title} className="overflow-hidden rounded-md border border-border bg-card shadow-[var(--shadow-card)]">
              <div className="aspect-[16/9] w-full border-b bg-primary/5" />
              <div className="p-5 text-center">
                <h3 className="text-2xl font-semibold text-primary">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
