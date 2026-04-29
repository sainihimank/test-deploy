import { Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactCTA() {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <div className="rounded-2xl bg-primary text-primary-foreground p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[var(--shadow-elevated)]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-white/15 flex items-center justify-center">
              <Headphones size={22} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Want to Learn More About Our Training Solutions?</h3>
              <p className="text-sm opacity-85">Get Expert Guidance for Your Team's Success!</p>
            </div>
          </div>
          <Button variant="secondary" className="bg-white text-primary hover:bg-white/90">
            Contact Us &gt;
          </Button>
        </div>
      </div>
    </section>
  );
}
