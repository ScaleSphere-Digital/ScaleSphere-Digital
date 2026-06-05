import type { Metadata } from "next";
import ServicePageLayout from "../_shared/ServicePageLayout";

export const metadata: Metadata = {
  title: "IT Support",
  description: "Smart technology advice and IT support for small businesses. Cloud solutions, system optimisation, and ongoing technical support.",
};

export default function ITSupportPage() {
  return (
    <ServicePageLayout
      badge="IT Support"
      title="Technology That"
      titleAccent="Works for You"
      subtitle="Smart IT decisions can transform your business efficiency. We translate complex technology into clear, practical solutions that save time and drive growth."
      features={[
        "Technology strategy advice",
        "Cloud migration & setup",
        "Microsoft 365 management",
        "System optimisation",
        "Remote support",
        "Software recommendations",
        "Backup & disaster recovery",
        "IT procurement guidance",
      ]}
      steps={[
        { num: "01", title: "Technology Review", desc: "Audit your current systems, identify inefficiencies, and understand your business technology needs." },
        { num: "02", title: "Strategy & Roadmap", desc: "A clear, jargon-free technology plan with priorities, costs, and expected ROI." },
        { num: "03", title: "Implementation", desc: "We manage the technical side — migrations, setups, configurations — with minimal disruption to your team." },
        { num: "04", title: "Ongoing Support", desc: "Remote support, proactive monitoring, and regular check-ins to keep everything running smoothly." },
      ]}
    />
  );
}
