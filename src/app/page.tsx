import { AboutPreview } from "@/components/sections/AboutPreview";
import { ApproachTccSection } from "@/components/sections/ApproachTccSection";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { OnlineProcessSection } from "@/components/sections/OnlineProcessSection";
import { PlansSection } from "@/components/sections/PlansSection";
import { ThemesSection } from "@/components/sections/ThemesSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd()} />
      <HeroSection />
      <AboutPreview />
      <ApproachTccSection />
      <ThemesSection />
      <OnlineProcessSection />
      <PlansSection />
      <BlogPreview />
      <FaqSection />
    </>
  );
}
