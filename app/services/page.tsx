"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Search, Share2, ShieldCheck, Monitor, Palette, ArrowRight } from "lucide-react";
import Section from "@/components/layout/Section";
import GridBackground from "@/components/decorative/GridBackground";
import CTASection from "@/components/sections/CTA";
import { fadeUp, staggerContainer, scaleIn } from "@/lib/variants";

const services = [
  {
    icon: Globe,
    title: "Web Design & Development",
    tagline: "Beautiful, high-converting websites built for growth.",
    bullets: ["Business websites", "E-commerce solutions", "Landing pages", "Ongoing maintenance"],
    href: "/services/web-design",
    color: "teal",
  },
  {
    icon: Search,
    title: "Search Engine Optimisation",
    tagline: "Get found by customers actively searching for you.",
    bullets: ["Local SEO", "Technical SEO", "Keyword research", "Content optimisation"],
    href: "/services/seo",
    color: "teal",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    tagline: "Build a community that converts followers to customers.",
    bullets: ["Content creation", "Scheduling & publishing", "Community engagement", "Performance reporting"],
    href: "/services/social-media",
    color: "teal",
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security",
    tagline: "Protect what you've built from modern digital threats.",
    bullets: ["Security audits", "Website hardening", "Vulnerability assessments", "Staff training"],
    href: "/services/cyber-security",
    color: "coral",
  },
  {
    icon: Monitor,
    title: "IT Support",
    tagline: "Smart technology decisions that keep your business ahead.",
    bullets: ["Technology advice", "Cloud migration", "System optimisation", "Ongoing support"],
    href: "/services/it-support",
    color: "teal",
  },
  {
    icon: Palette,
    title: "Branding",
    tagline: "A brand that commands attention and builds lasting trust.",
    bullets: ["Logo design", "Brand guidelines", "Marketing materials", "Visual identity"],
    href: "/services/branding",
    color: "teal",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center pt-24 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-50" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(30,207,196,0.1) 0%, transparent 65%)" }} aria-hidden />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-5xl mx-auto text-center"
        >
          <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">Our Expertise</motion.span>
          <motion.h1 variants={fadeUp} className="text-white font-black uppercase mt-3 leading-tight" style={{ fontSize: "clamp(2.4rem, 5vw, 4.5rem)" }}>
            Digital Services Built{" "}
            <span className="text-gradient-teal">for Growth</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-blue-grey text-lg max-w-2xl mx-auto mt-6">
            Six core disciplines, one integrated strategy. Everything your small business needs to compete, grow, and stay secure online.
          </motion.p>
        </motion.div>
      </section>

      {/* Services grid */}
      <Section className="bg-navy">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.href}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={svc.href} className="group block h-full">
                  <div className="glass rounded-2xl p-8 h-full flex flex-col border border-transparent transition-all duration-300 group-hover:border-teal/30 group-hover:-translate-y-1 group-hover:shadow-[0_0_40px_rgba(30,207,196,0.1)]">
                    <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center mb-5 group-hover:bg-teal/20 transition-colors">
                      <Icon size={28} className={svc.color === "coral" ? "text-coral" : "text-teal"} />
                    </div>
                    <h2 className="text-white font-bold text-xl mb-2">{svc.title}</h2>
                    <p className="text-blue-grey text-sm mb-5">{svc.tagline}</p>
                    <ul className="space-y-2 flex-1">
                      {svc.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-sm text-blue-grey">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center gap-2 text-teal text-sm font-semibold">
                      Explore service
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
