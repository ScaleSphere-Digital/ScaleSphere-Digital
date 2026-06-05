"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CalendarCheck, BarChart3, Lightbulb, Headphones } from "lucide-react";
import Section from "@/components/layout/Section";
import { staggerContainer, fadeUp } from "@/lib/variants";

const steps = [
  {
    num: "01",
    icon: CalendarCheck,
    title: "Book a Consultation",
    desc: "A free, no-pressure call to understand your business, goals, and challenges.",
  },
  {
    num: "02",
    icon: BarChart3,
    title: "Business Assessment",
    desc: "We audit your digital presence, identify gaps, and benchmark against competitors.",
  },
  {
    num: "03",
    icon: Lightbulb,
    title: "Customised Growth Plan",
    desc: "You receive a tailored strategy with clear priorities, timelines, and KPIs.",
  },
  {
    num: "04",
    icon: Headphones,
    title: "Ongoing Support",
    desc: "We execute, monitor, and optimise — with regular reporting and direct access.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <Section className="bg-navy-light">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">
            The Process
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-white font-bold text-3xl md:text-5xl mt-3">
            How We Work
          </motion.h2>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Connecting line (desktop) */}
          <div className="absolute top-10 left-[12.5%] right-[12.5%] h-px border-t border-dashed border-teal/20 hidden lg:block" aria-hidden />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative mb-6 z-10">
                  <div className="w-20 h-20 rounded-2xl bg-navy-mid border border-teal/20 flex items-center justify-center group hover:border-teal/50 transition-colors">
                    <Icon size={28} className="text-teal" />
                  </div>
                  <span className="absolute -top-3 -right-3 text-teal/25 font-black text-xs leading-none" aria-hidden>
                    {step.num}
                  </span>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-blue-grey text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
