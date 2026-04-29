import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const tabs = ["About the Course", "About the Delivery", "Miscellaneous"];

const faqs: Record<string, { q: string; a: string }[]> = {
  "About the Course": [
    { q: "What types of corporate training programs does Accredian offer?", a: "We offer programs across data, AI, leadership, product, and emerging tech domains, all tailored to enterprise needs." },
    { q: "What domain specializations are available?", a: "Available domains include Gen-AI, Product Innovation, Leadership, Data Insights, Operations and Fintech." },
  ],
  "About the Delivery": [
    { q: "Do you offer online and onsite delivery?", a: "Yes — programs can be delivered online, onsite or in a hybrid format." },
    { q: "What is the typical program duration?", a: "Programs range from 2-week intensives to multi-month engagements based on objectives." },
  ],
  Miscellaneous: [
    { q: "Do you provide certifications?", a: "Yes, learners receive industry-recognized certifications upon successful completion." },
  ],
};

export default function FAQs() {
  const [active, setActive] = useState(tabs[0]);

  return (
    <section id="faqs" className="py-16 px-4">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center md:text-left">
          Frequently Asked <span className="text-primary">Questions</span>
        </h2>

        <div className="mt-8 grid md:grid-cols-[220px_1fr] gap-6">
          <div className="flex md:flex-col gap-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={`text-left text-sm px-4 py-3 rounded-md border transition ${
                  active === t
                    ? "bg-primary-soft border-primary/30 text-primary font-semibold"
                    : "bg-card border-border text-foreground/70 hover:border-primary/30"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs[active].map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border">
                <AccordionTrigger className="text-left text-sm font-medium hover:text-primary">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-10">
          <Button className="bg-primary hover:bg-primary-glow text-primary-foreground px-8">Enquire Now</Button>
        </div>
      </div>
    </section>
  );
}
