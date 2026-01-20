import { Navbar } from "@/components/sections/navbar";
import { HeroSection } from "@/components/sections/hero-section";
import { StoriesSection } from "@/components/sections/stories-section";
import { FeaturedWorkSection } from "@/components/sections/featured-work-section";
import { WhatWeDoSection } from "@/components/sections/what-we-do-section";
import { PromoGridSection } from "@/components/sections/promo-grid-section";
import { QASection } from "@/components/sections/qa-section";
import { ClientsSection } from "@/components/sections/clients-section";
import { TeamSection } from "@/components/sections/team-section";

import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <StoriesSection />
        <FeaturedWorkSection />
        <WhatWeDoSection />
        <PromoGridSection />
        <QASection />
        {/* <ClientsSection /> */}
        {/* <TeamSection /> */}

        <Footer />
      </main>
    </div>
  );
}
