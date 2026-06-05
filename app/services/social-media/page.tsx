import type { Metadata } from "next";
import ServicePageLayout from "../_shared/ServicePageLayout";

export const metadata: Metadata = {
  title: "Social Media Management",
  description: "Professional social media management that builds your brand, grows your community, and generates real business results.",
};

export default function SocialMediaPage() {
  return (
    <ServicePageLayout
      badge="Social Media Management"
      title="Build a Brand"
      titleAccent="People Follow"
      subtitle="Consistent, strategic social media content that positions your business as a trusted authority and keeps you top-of-mind with your audience."
      features={[
        "Platform strategy & setup",
        "Branded content creation",
        "Post scheduling & publishing",
        "Community management",
        "Comment & DM responses",
        "Hashtag & reach strategy",
        "Monthly performance reports",
        "Competitor benchmarking",
      ]}
      steps={[
        { num: "01", title: "Brand & Audience Audit", desc: "We analyse your current social presence, target audience, and competitors to build the right strategy." },
        { num: "02", title: "Content Plan", desc: "A monthly content calendar with post copy, visuals, and scheduling — approved by you before publishing." },
        { num: "03", title: "Publish & Engage", desc: "Consistent publishing at optimal times, with active community management to grow your following." },
        { num: "04", title: "Report & Optimise", desc: "Monthly analytics report with insights, recommendations, and strategy adjustments." },
      ]}
    />
  );
}
