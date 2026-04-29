import { Lightbulb, FileText, Wrench } from "lucide-react";

const steps = [
  { icon: Lightbulb, title: "Concept", desc: "Foundational learning to ground knowledge." },
  { icon: FileText, title: "Application", desc: "Hands-on practice and real-world scenarios." },
  { icon: Wrench, title: "Tools", desc: "Master industry tools and workflows." },
];

export default function CAT() {
  return (
    <section id="cat" className="py-16 px-4 bg-section-alt">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          The <span className="text-primary">CAT</span> Framework
        </h2>
        <p className="mt-2 text-sm text-primary/80">Our Proven Approach To Learning Excellence</p>
<div className="mt-10">

        <img src="/catV2.svg" className=" h-80 w-full mx-auto mt-8" alt="" />
</div>
      </div>
    </section>
  );
}
