import type { Metadata } from "next";
import ServicePageLayout from "../_shared/ServicePageLayout";

export const metadata: Metadata = {
  title: "Web Design & Development",
  description: "Professional, high-converting websites built for small businesses. From business sites to e-commerce — we build for performance and results.",
};

export default function WebDesignPage() {
  return (
    <ServicePageLayout
      badge="Web Design & Development"
      title="Websites That Work"
      titleAccent="as Hard as You Do"
      subtitle="We build beautiful, fast, and conversion-optimised websites that represent your brand with authority and turn visitors into paying customers."
      features={[
        "Custom business websites",
        "E-commerce & online stores",
        "Landing pages & microsites",
        "Mobile-first responsive design",
        "Performance optimisation",
        "SEO-ready structure",
        "CMS integration",
        "Ongoing maintenance plans",
      ]}
      steps={[
        { num: "01", title: "Discovery & Strategy", desc: "We learn about your business, competitors, and target customers to define a clear website strategy and sitemap." },
        { num: "02", title: "Design & Prototyping", desc: "High-fidelity mockups in your brand style — reviewed and refined until you're completely satisfied." },
        { num: "03", title: "Development", desc: "Clean, fast, accessible code built on proven frameworks. Rigorously tested across all devices and browsers." },
        { num: "04", title: "Launch & Support", desc: "Smooth go-live with zero downtime. Ongoing maintenance and updates available on monthly retainer." },
      ]}
    />
  );
}
