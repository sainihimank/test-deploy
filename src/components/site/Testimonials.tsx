const items = [
  {
    logo:"/adp.svg",
    text: "We would like to thank Accredian for the wonderful support and the beautiful sessions. The team is enthusiastic, friendly, and aligned after every interaction. Looking forward to many more impactful engagements ahead.",
  },
  {
    logo: "/hcl.png",
    text: "Accredian's commitment to excellence is unmatched. Their content and approach to enterprise training stands apart, providing our teams with up-skilling capabilities aligned to current business needs.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 px-4 bg-section-alt">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Testimonials from <span className="text-primary">Our Partners</span>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">What Our Clients Are Saying</p>

        <div className="mt-10 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {items.map((it, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-6 text-left shadow-[var(--shadow-card)]">
              <div className=" w-16 h-10 mb-4">

              <img src={it.logo} alt="Partner logo" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
