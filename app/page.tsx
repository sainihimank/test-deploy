"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Stats from "@/components/site/Stats";
import Clients from "@/components/site/Clients";
import Edge from "@/components/site/Edge";
import Domains from "@/components/site/Domains";
import Courses from "@/components/site/Courses";
import WhoShouldJoin from "@/components/site/WhoShouldJoin";
import CAT from "@/components/site/CAT";
import HowItWorks from "@/components/site/HowItWorks";
import FAQs from "@/components/site/FAQs";
import Testimonials from "@/components/site/Testimonials";
import ContactCTA from "@/components/site/ContactCTA";
import Footer from "@/components/site/Footer";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function HomePage() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <div className="min-h-screen bg-background">
          <Navbar />
          <main className="scroll-smooth">
            <Hero />
            <Stats />
            <Clients />
            <Edge />
            <Domains />
            <Courses />
            <WhoShouldJoin />
            <CAT />
            <HowItWorks />
            <FAQs />
            <Testimonials />
            <ContactCTA />
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
