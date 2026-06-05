"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import GridBackground from "@/components/decorative/GridBackground";
import GlobeAnimation from "@/components/decorative/GlobeAnimation";
import { staggerContainer, fadeUp, slideInRight } from "@/lib/variants";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-navy" />
      <GridBackground className="opacity-60" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 70% 50%, rgba(30,207,196,0.1) 0%, transparent 60%)",
        }}
        aria-hidden
      />

      {/* Large faint logo bg */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-center opacity-5 pointer-events-none" aria-hidden>
        <Image
          src="/images/ScaleSphere_logo_T.png"
          alt=""
          width={700}
          height={700}
          className="object-contain"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-20">
        {/* Left: Text */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 text-blue-grey text-xs font-semibold tracking-[0.25em] uppercase">
              <span className="w-8 h-px bg-teal" />
              Digital Agency · London
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-white font-black uppercase leading-[1.05] text-balance"
            style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)" }}
          >
            Scale Beyond{" "}
            <span className="text-gradient-teal">Limits</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-blue-grey text-lg leading-relaxed max-w-lg">
            Websites, SEO, social media management, cybersecurity, and business support —
            all under one roof.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <Link href="/contact">
              <Button variant="primary" size="lg" className="group">
                Get a Free Consultation
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="secondary" size="lg">
                View Our Services
              </Button>
            </Link>
          </motion.div>

          {/* Trust bar */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-6 pt-4">
            {[
              { value: "50+", label: "Clients" },
              { value: "200+", label: "Projects" },
              { value: "98%", label: "Retention" },
              { value: "5★", label: "Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-teal font-black text-xl">{stat.value}</div>
                <div className="text-blue-grey text-xs">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Globe */}
        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate="visible"
          className="relative h-[400px] lg:h-[520px] hidden lg:flex items-center justify-center"
        >
          <GlobeAnimation />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-blue-grey text-xs tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-teal to-transparent"
        />
      </motion.div>
    </section>
  );
}
