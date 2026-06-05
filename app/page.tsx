import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import HowItWorks from "@/components/sections/HowItWorks";
import ServicesSection from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import StatsBar from "@/components/sections/Stats";
import CTASection from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "ScaleSphere Digital | Scale Beyond Limits",
  description:
    "ScaleSphere Digital helps small businesses grow online with professional websites, SEO, social media management, cybersecurity, and IT support — all under one roof.",
};

const benefits = [
  "Professional Online Presence",
  "More Leads & Customers",
  "Better Business Efficiency",
  "Improved Cyber Security",
  "One Trusted Agency for Everything",
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="bg-navy-light py-5 section-line overflow-hidden">
        <Marquee items={benefits} />
      </div>
      <HowItWorks />
      <ServicesSection />
      <StatsBar />
      <Testimonials />
      <CTASection />
    </>
  );
}
