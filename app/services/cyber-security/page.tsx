import type { Metadata } from "next";
import ServicePageLayout from "../_shared/ServicePageLayout";

export const metadata: Metadata = {
  title: "Cyber Security",
  description: "Enterprise-grade cyber security for small businesses. Security audits, vulnerability assessments, and ongoing protection.",
};

export default function CyberSecurityPage() {
  return (
    <ServicePageLayout
      badge="Cyber Security"
      title="Protect What"
      titleAccent="You've Built"
      subtitle="Cyber attacks are no longer just a large-business problem. We give SMBs enterprise-grade security protection at accessible prices — before something goes wrong."
      features={[
        "Full security audits",
        "Website security hardening",
        "Vulnerability assessments",
        "Penetration testing",
        "Staff awareness training",
        "Incident response planning",
        "GDPR compliance review",
        "Ongoing security monitoring",
      ]}
      steps={[
        { num: "01", title: "Initial Risk Assessment", desc: "We map your entire digital footprint and identify every potential attack surface and vulnerability." },
        { num: "02", title: "Vulnerability Testing", desc: "Ethical hacking techniques used to find weaknesses before malicious actors do." },
        { num: "03", title: "Remediation Plan", desc: "A prioritised action plan to address critical, high, and medium severity findings." },
        { num: "04", title: "Ongoing Monitoring", desc: "Continuous monitoring, regular security health checks, and rapid incident response if needed." },
      ]}
      ctaText="Book a Security Audit"
    />
  );
}
