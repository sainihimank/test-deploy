import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background px-4 pb-6 pt-8">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <img src="logo.webp" alt="accredian" className="h-5 w-auto" />
            <div className="mt-3 flex items-center gap-2 text-foreground/75">
              <Facebook size={12} />
              <Linkedin size={12} />
              <Twitter size={12} />
              <Instagram size={12} />
              <Youtube size={12} />
            </div>
          </div>
          <div className="md:text-right">
            <Button className="h-8 rounded-md bg-primary px-4 text-xs text-primary-foreground hover:bg-primary-glow">
              Enquire Now
            </Button>
            <p className="mt-2 text-[10px] text-foreground/90">Speak with our Advisor</p>
          </div>
        </div>
        <div className="mt-6 border-t border-border py-6">
          <div className="grid gap-6 text-xs md:grid-cols-2">
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Accredian</h4>
              <ul className="space-y-1 text-foreground/90">
                <li><a href="#" className="hover:text-primary">About</a></li>
                <li><a href="#" className="hover:text-primary">Blog</a></li>
                <li><a href="#" className="hover:text-primary">Why Accredian</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Contact Us</h4>
              <p className="text-foreground/90">
                Email us: <a href="mailto:enterprise@accredian.com" className="text-primary hover:underline">enterprise@accredian.com</a>
              </p>
              <p className="mt-2 leading-relaxed text-foreground/90">
                Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-4 text-center text-[10px] text-foreground/90">
          © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
        </div>
      </div>
    </footer>
  );
}
