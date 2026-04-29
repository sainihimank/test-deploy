import { Lightbulb, Users, Cog, Cpu, BookOpen, Award, Package } from "lucide-react";

const edges = [
  { icon: Lightbulb, title: "Tailored Solutions", desc: "Programs customized to your organization's needs and challenges." },
  { icon: Users, title: "Expert Guidance", desc: "Learn from industry leaders and trusted world experts." },
  { icon: Cog, title: "Innovative Framework", desc: "Modern methods to upskill your workforce effectively." },
  { icon: Cpu, title: "Advanced Technology", desc: "State-of-the-art LMS for seamless learning experiences." },
  { icon: BookOpen, title: "Diverse Offerings", desc: "Courses across business, data and emerging fields." },
  { icon: Award, title: "Proven Impact", desc: "Trusted by leading organizations worldwide." },
  { icon: Package, title: "Flexible Delivery", desc: "Online, onsite or hybrid to suit your needs." },
];

export default function Edge() {
  return (
    <section id="edge" className="py-16 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          The Accredian <span className="text-primary">Edge</span>
        </h2>
        <p className="mt-2 text-sm text-primary/80">Key Aspects of Our Banking Training</p>

        <img src="/edge.svg" alt="" />
      </div>
    </section>
  );
}
