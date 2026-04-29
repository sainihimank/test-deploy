import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", id: "home" },
  { label: "Stats", id: "stats" },
  { label: "Clients", id: "clients" },
  { label: "Accredian Edge", id: "edge" },
  { label: "CAT", id: "cat" },
  { label: "How It Works", id: "how" },
  { label: "FAQs", id: "faqs" },
  { label: "Testimonials", id: "testimonials" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = "home";

      for (const link of links) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        if (scrollY >= el.offsetTop) current = link.id;
      }

      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-[74px] max-w-6xl items-center justify-between px-4">
        <a href="#home" className="shrink-0">
          <img src="logo.webp" alt="accredian" className="h-7 w-auto object-contain" />
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`text-[13px] transition-colors ${
                activeId === l.id ? "font-semibold text-primary" : "font-medium text-foreground/80 hover:text-primary"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="flex flex-col p-4 gap-3">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`text-sm ${
                  activeId === l.id ? "text-foreground font-bold" : "text-foreground/80 font-medium hover:text-primary"
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
