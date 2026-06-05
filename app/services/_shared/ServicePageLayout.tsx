"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Section from "@/components/layout/Section";
import GridBackground from "@/components/decorative/GridBackground";
import CTASection from "@/components/sections/CTA";
import { fadeUp, staggerContainer } from "@/lib/variants";

interface ServiceStep {
  num: string;
  title: string;
  desc: string;
}

interface ServicePageProps {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  features: string[];
  steps: ServiceStep[];
  ctaText?: string;
}

export default function ServicePageLayout({
  badge,
  title,
  titleAccent,
  subtitle,
  features,
  steps,
  ctaText = "Get Started Today",
}: ServicePageProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center pt-24 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-50" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 30% 50%, rgba(30,207,196,0.1) 0%, transparent 60%)" }} aria-hidden />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-5xl mx-auto"
        >
          <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">
            {badge}
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="text-white font-black uppercase mt-3 leading-tight"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)" }}
          >
            {title}{" "}
            <span className="text-gradient-teal">{titleAccent}</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-blue-grey text-lg max-w-2xl mt-6 leading-relaxed">
            {subtitle}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact">
              <Button variant="primary" size="lg" className="group">
                {ctaText}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/free-audit">
              <Button variant="secondary" size="lg">Free Audit</Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <Section className="bg-navy-light">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-white font-bold text-2xl md:text-3xl mb-8">What's Included</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={18} className="text-teal mt-0.5 flex-shrink-0" />
                  <span className="text-blue-grey text-sm">{f}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="glass rounded-2xl p-8">
            <p className="text-blue-grey text-sm leading-relaxed mb-6">
              Ready to see what we can do for your business? Book a free, no-obligation consultation and we'll walk you through exactly how we'd approach your project.
            </p>
            <Link href="/contact" className="block">
              <Button variant="primary" className="w-full justify-center">
                Book Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section className="bg-navy">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-white font-bold text-2xl md:text-3xl mb-10 text-center">Our Process</h2>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-6 flex gap-6 items-start"
              >
                <span className="text-teal/30 font-black text-3xl leading-none flex-shrink-0 w-12">{step.num}</span>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">{step.title}</h3>
                  <p className="text-blue-grey text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
