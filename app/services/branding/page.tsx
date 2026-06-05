import type { Metadata } from "next";
import ServicePageLayout from "../_shared/ServicePageLayout";

export const metadata: Metadata = {
  title: "Branding",
  description: "Professional brand identity design for small businesses. Logos, brand guidelines, and marketing materials that command attention.",
};

export default function BrandingPage() {
  return (
    <ServicePageLayout
      badge="Brand Identity"
      title="A Brand That"
      titleAccent="Commands Attention"
      subtitle="Your brand is the first impression you make on every potential customer. We build identities that communicate professionalism, build trust, and stick in the mind."
      features={[
        "Logo design & refinement",
        "Colour palette & typography",
        "Brand guidelines document",
        "Business card design",
        "Email signature design",
        "Social media templates",
        "Marketing materials",
        "Brand voice guidelines",
      ]}
      steps={[
        { num: "01", title: "Brand Discovery", desc: "Deep-dive into your values, audience, competitors, and positioning to define what your brand should communicate." },
        { num: "02", title: "Creative Direction", desc: "Mood boards and creative concepts presented for your feedback before any design work begins." },
        { num: "03", title: "Design & Iteration", desc: "Logo concepts, colour palettes, and typography developed through structured rounds of feedback." },
        { num: "04", title: "Brand Handover", desc: "Complete brand guidelines document plus all file formats — ready to use across every channel." },
      ]}
    />
  );
}
