"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, Star } from "lucide-react";
import Section from "@/components/layout/Section";
import GridBackground from "@/components/decorative/GridBackground";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTA";
import { fadeUp, staggerContainer, scaleIn } from "@/lib/variants";

const packages = [
  {
    name: "Starter",
    price: { monthly: 499, annual: 399 },
    accent: "blue-grey",
    desc: "Everything you need to establish a credible online presence.",
    features: ["5-page business website", "Basic on-page SEO", "Google Business setup", "Monthly website support", "SSL & security basics"],
    cta: "Get Started",
    href: "/contact",
    popular: false,
  },
  {
    name: "Growth",
    price: { monthly: 899, annual: 749 },
    accent: "teal",
    desc: "Grow your audience and generate consistent leads online.",
    features: ["10-page website", "Full SEO campaign", "Social media management (2 platforms)", "Monthly performance report", "Priority email support", "Content updates"],
    cta: "Start Growing",
    href: "/contact",
    popular: false,
  },
  {
    name: "Business Pro",
    price: { monthly: 1499, annual: 1249 },
    accent: "coral",
    desc: "The complete growth engine for serious businesses.",
    features: ["Custom website (unlimited pages)", "Advanced SEO", "Social media (3 platforms)", "Security monitoring", "Priority phone & email support", "Monthly strategy call", "Quarterly audit", "Competitor tracking"],
    cta: "Go Pro",
    href: "/contact",
    popular: true,
  },
  {
    name: "Enterprise",
    price: null,
    accent: "white",
    desc: "A fully custom solution built around your organisation's needs.",
    features: ["Everything in Business Pro", "Custom integrations", "Dedicated account manager", "SLA-backed support", "Bespoke reporting dashboard", "Staff training sessions"],
    cta: "Contact Us",
    href: "/contact",
    popular: false,
  },
];

const faqItems = [
  { question: "Can I switch packages later?", answer: "Absolutely. You can upgrade or downgrade at any time with 30 days' notice. We'll work with you to ensure a smooth transition." },
  { question: "Are there any setup fees?", answer: "No hidden setup fees. The price you see is the price you pay. All onboarding work is included in your first month." },
  { question: "How long are the contracts?", answer: "Our standard packages are on a rolling monthly contract. Annual plans come at a discounted rate and are billed upfront." },
  { question: "What does 'priority support' mean?", answer: "Priority clients get responses within 4 business hours and have access to a direct phone line for urgent issues." },
];

export default function PackagesPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-40" />
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">Packages</motion.span>
          <motion.h1 variants={fadeUp} className="text-white font-black uppercase mt-3" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
            Simple, Transparent <span className="text-gradient-teal">Pricing</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-blue-grey text-lg mt-4 max-w-xl mx-auto">
            No surprises. No lock-ins. Just the right package for where your business is right now.
          </motion.p>

          {/* Toggle */}
          <motion.div variants={fadeUp} className="mt-8 flex items-center justify-center gap-4">
            <span className={`text-sm font-medium transition-colors ${!annual ? "text-white" : "text-blue-grey"}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              role="switch"
              aria-checked={annual}
              style={{
                position: "relative",
                width: 48,
                height: 26,
                borderRadius: 999,
                backgroundColor: annual ? "#1ecfc4" : "rgba(255,255,255,0.1)",
                transition: "background-color 0.3s ease",
                cursor: "pointer",
                border: "none",
                outline: "none",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: 4,
                  left: 4,
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                  transform: annual ? "translateX(22px)" : "translateX(0px)",
                  transition: "transform 0.3s ease",
                  display: "block",
                }}
              />
            </button>
            <span className={`text-sm font-medium transition-colors ${annual ? "text-white" : "text-blue-grey"}`}>
              Annual <span className="text-teal text-xs font-bold">(Save ~17%)</span>
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* Pricing cards */}
      <Section className="bg-navy-light">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative glass rounded-2xl flex flex-col transition-all duration-300 ${
                pkg.popular
                  ? "border border-coral/40 shadow-[0_0_60px_rgba(232,69,90,0.15)] scale-[1.02]"
                  : "border border-transparent hover:border-teal/20"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-coral text-white text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
                    <Star size={10} className="fill-white" /> Most Popular
                  </span>
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <h2 className={`font-black text-xl mb-1 ${pkg.accent === "coral" ? "text-coral" : pkg.accent === "teal" ? "text-teal" : "text-white"}`}>
                  {pkg.name}
                </h2>
                <p className="text-blue-grey text-sm mb-5">{pkg.desc}</p>

                <div className="mb-6">
                  <AnimatePresence mode="wait">
                    {pkg.price ? (
                      <motion.div key={annual ? "annual" : "monthly"} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}>
                        <span className="text-white font-black text-3xl">
                          £{annual ? pkg.price.annual : pkg.price.monthly}
                        </span>
                        <span className="text-blue-grey text-sm">/mo</span>
                      </motion.div>
                    ) : (
                      <motion.div key="custom" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <span className="text-white font-black text-2xl">Custom</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <ul className="space-y-2 flex-1 mb-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-blue-grey">
                      <CheckCircle2 size={14} className="text-teal mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href={pkg.href}>
                  <Button
                    variant={pkg.popular ? "coral" : pkg.accent === "teal" ? "primary" : "secondary"}
                    className="w-full justify-center"
                  >
                    {pkg.cta}
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-navy">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-white font-bold text-2xl md:text-3xl text-center mb-10">Frequently Asked Questions</h2>
          <Accordion items={faqItems} />
        </div>
      </Section>

      <CTASection />
    </>
  );
}
