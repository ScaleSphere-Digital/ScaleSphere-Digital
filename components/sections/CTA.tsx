"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import GridBackground from "@/components/decorative/GridBackground";
import { staggerContainer, fadeUp } from "@/lib/variants";

export default function CTASection() {
  return (
    <section className="relative py-28 px-4 overflow-hidden section-line">
      <div className="absolute inset-0 bg-navy-mid" />
      <GridBackground className="opacity-40" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(30,207,196,0.12) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">
          Ready to Grow?
        </motion.span>
        <motion.h2
          variants={fadeUp}
          className="text-white font-black uppercase text-3xl md:text-5xl lg:text-6xl mt-4 leading-tight"
        >
          Ready to Scale Your Business?
        </motion.h2>
        <motion.p variants={fadeUp} className="text-blue-grey text-lg mt-6 leading-relaxed">
          Book your free strategy session today — no obligation, no hard sell.
          Just honest advice from people who want to see your business grow.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-10">
          <Link href="/contact">
            <Button variant="coral" size="lg" className="group text-base px-10 py-5 coral-glow">
              Book Free Strategy Session
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
