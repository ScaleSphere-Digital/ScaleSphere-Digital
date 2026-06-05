import type { Metadata } from "next";
import ServicePageLayout from "../_shared/ServicePageLayout";

export const metadata: Metadata = {
  title: "SEO Services",
  description: "Local and technical SEO services that get your business found by customers actively searching for you.",
};

export default function SEOPage() {
  return (
    <ServicePageLayout
      badge="Search Engine Optimisation"
      title="Rank Higher,"
      titleAccent="Convert More"
      subtitle="Strategic SEO that puts your business in front of the right people at the right moment — driving qualified traffic that actually converts."
      features={[
        "Local SEO & Google Business",
        "Technical SEO audits",
        "Keyword research & mapping",
        "On-page content optimisation",
        "Link building campaigns",
        "Competitor analysis",
        "Monthly ranking reports",
        "Core Web Vitals optimisation",
      ]}
      steps={[
        { num: "01", title: "SEO Audit", desc: "A thorough technical and content audit to understand your current position and identify quick wins." },
        { num: "02", title: "Keyword Strategy", desc: "Data-driven keyword research targeting the searches your ideal customers are making." },
        { num: "03", title: "On-Page & Technical Fixes", desc: "Implementing all optimisations — content, metadata, site structure, speed, and technical health." },
        { num: "04", title: "Build Authority", desc: "Off-page strategies including quality link building to strengthen your domain authority over time." },
      ]}
    />
  );
}
