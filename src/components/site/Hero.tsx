import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="home" className="px-4 pb-10 pt-20">
      <div className="container mx-auto max-w-6xl">
        <div
          className="grid items-center gap-6 rounded-3xl px-8 py-6 md:grid-cols-2 md:px-12 md:py-6"
          style={{ background: "var(--gradient-hero)" }}
        >
          <div>
            <h1 className="text-5xl font-bold leading-[1.05] text-foreground md:text-6xl">
              Next-Gen{" "}
              <span className="text-primary">Expertise</span> For
              <br />
              Your <span className="text-primary">Enterprise</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Cultivate high-performance teams through expert learning.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-foreground/90">
              {["Tailored Solutions", "Industry Insights", "Expert Guidance"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  {t}
                </span>
              ))}
            </div>
            <Button className="mt-8 h-11 rounded-lg bg-primary px-8 text-[15px] text-primary-foreground hover:bg-primary-glow">
              Enquire Now
            </Button>
          </div>
          <div className="w-full">
            <img src="hero_img1.webp" alt="" className="h-auto w-full object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}
