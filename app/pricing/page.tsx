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

const retainerRows = [
  { service: "Website Management", starter: "✓", growth: "✓", pro: "✓" },
  { service: "SEO Monitoring", starter: "Basic", growth: "Full", pro: "Advanced" },
  { service: "Social Media", starter: "—", growth: "2 platforms", pro: "3 platforms" },
  { service: "Security Monitoring", starter: "—", growth: "—", pro: "✓" },
  { service: "Monthly Report", starter: "—", growth: "✓", pro: "✓" },
  { service: "Strategy Call", starter: "—", growth: "—", pro: "Monthly" },
  { service: "Support", starter: "Email", growth: "Priority Email", pro: "Phone & Email" },
];

const addOns = [
  { name: "Extra social platform", price: "£149/mo" },
  { name: "Blog article (800 words)", price: "£99 each" },
  { name: "Email newsletter", price: "£149/mo" },
  { name: "PPC management", price: "From £299/mo" },
  { name: "Security health check", price: "£349/quarter" },
  { name: "Staff cyber training", price: "£499 one-off" },
];

const faqItems = [
  { question: "Do you charge VAT?", answer: "All prices shown are exclusive of VAT. VAT at the standard rate will be added to invoices for UK businesses." },
  { question: "What payment methods do you accept?", answer: "We accept bank transfer and all major credit/debit cards. Monthly retainers are collected by Direct Debit." },
  { question: "Is there a minimum contract?", answer: "Our monthly packages require a 3-month minimum commitment. After that, they roll monthly with 30 days' notice to cancel." },
  { question: "Do you offer discounts for charities or non-profits?", answer: "Yes — registered charities and CICs receive a 15% discount on all packages. Please mention this when you enquire." },
  { question: "What happens if I need something outside my package?", answer: "We'll quote for any out-of-scope work before starting. Existing clients always receive our preferential retainer rate." },
  { question: "Can I pause my retainer?", answer: "You can pause your retainer once per 12 months for up to 2 months. This is useful for seasonal businesses." },
  { question: "Do you work with businesses outside the UK?", answer: "We primarily serve UK businesses but work with international clients in English-speaking markets. Contact us to discuss." },
  { question: "What's included in the onboarding process?", answer: "A kickoff call, brand questionnaire, access setup, and a 30-day action plan. We aim to show results within the first month." },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <section className="relative min-h-[45vh] flex items-center pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-40" />
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">Pricing</motion.span>
          <motion.h1 variants={fadeUp} className="text-white font-black uppercase mt-3" style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)" }}>
            Detailed <span className="text-gradient-teal">Pricing</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-blue-grey text-lg mt-4 max-w-xl mx-auto">
            Full pricing transparency — monthly retainers, add-ons, and every question answered.
          </motion.p>
        </motion.div>
      </section>

      {/* Comparison table */}
      <Section className="bg-navy-light">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <h2 className="text-white font-bold text-xl">Monthly Retainer Comparison</h2>
            <div className="flex items-center gap-3">
              <span className={`text-sm ${!annual ? "text-white" : "text-blue-grey"}`}>Monthly</span>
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
              <span className={`text-sm ${annual ? "text-white" : "text-blue-grey"}`}>Annual</span>
            </div>
          </div>

          <div className="glass rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4 bg-navy-mid p-4 text-sm font-semibold">
              <div className="text-blue-grey">Feature</div>
              <div className="text-center text-blue-grey">
                <AnimatePresence mode="wait">
                  <motion.span key={annual ? "a-s" : "m-s"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    Starter <br /><span className="text-white font-black">{annual ? "£399" : "£499"}</span>/mo
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="text-center text-teal">
                Growth <br /><span className="text-white font-black">{annual ? "£749" : "£899"}</span>/mo
              </div>
              <div className="text-center text-coral">
                Business Pro <br /><span className="text-white font-black">{annual ? "£1,249" : "£1,499"}</span>/mo
              </div>
            </div>
            {retainerRows.map((row, i) => (
              <div key={row.service} className={`grid grid-cols-4 p-4 text-sm ${i % 2 === 0 ? "" : "bg-white/2"}`}>
                <div className="text-blue-grey">{row.service}</div>
                <div className="text-center text-white">{row.starter}</div>
                <div className="text-center text-white">{row.growth}</div>
                <div className="text-center text-white">{row.pro}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Add-ons */}
      <Section className="bg-navy">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-white font-bold text-xl mb-8">Add-On Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addOns.map((addon, i) => (
              <motion.div key={addon.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="glass rounded-xl p-5 flex items-center justify-between">
                <span className="text-white text-sm font-medium">{addon.name}</span>
                <span className="text-teal font-bold text-sm">{addon.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-navy-mid">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-white font-bold text-2xl text-center mb-10">Pricing FAQs</h2>
          <Accordion items={faqItems} />
        </div>
      </Section>

      <CTASection />
    </>
  );
}
